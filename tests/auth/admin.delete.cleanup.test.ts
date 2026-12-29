// @vitest-environment node
import 'reflect-metadata';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Logger } from '@nestjs/common';
import { AdminTeamsService } from '../../libraries/nestjs-libraries/src/database/prisma/admin-teams/admin-teams.service';

const admin = { id: 'admin', isSuperAdmin: true } as any;

function setup() {
  const calls: string[] = [];
  const track =
    (name: string, value?: unknown) =>
    (...args: unknown[]) => {
      calls.push(`${name}:${args[0]}`);
      return Promise.resolve(value);
    };

  const organizationRepository = {
    getOrgByIdWithSubscription: vi
      .fn()
      .mockResolvedValue({ id: 'team', deletedAt: null }),
    deleteOrganization: vi.fn(track('deleteOrganization')),
  };
  const usersService = {
    getUserById: vi
      .fn()
      .mockResolvedValue({ id: 'member', isSuperAdmin: false }),
    getOrgsToDeleteForAccount: vi
      .fn()
      .mockResolvedValue([{ id: 'owned-team' }]),
    deleteAccount: vi.fn(
      track('deleteAccount', { deletedOrgs: [{ id: 'owned-team' }] })
    ),
  };
  const integrationRepository = {
    deleteIntegrationsForAccount: vi.fn(track('deleteIntegrations')),
  };
  const paymentService = {
    cancelAllSubscriptions: vi.fn(track('cancelBilling')),
  };
  const mediaService = {
    startDeleteOrganizationMedia: vi.fn(track('deleteMedia')),
  };

  const service = new AdminTeamsService(
    organizationRepository as any,
    {} as any,
    usersService as any,
    integrationRepository as any,
    paymentService as any,
    mediaService as any
  );

  return { service, calls, paymentService, mediaService, usersService };
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('super admin deletion cleanup', () => {
  it('cancels billing first and removes the media of a deleted team', async () => {
    const { service, calls } = setup();

    await expect(service.deleteTeam(admin, 'team', 'other')).resolves.toEqual({
      ok: true,
    });
    expect(calls).toEqual([
      'cancelBilling:team',
      'deleteIntegrations:team',
      'deleteOrganization:team',
      'deleteMedia:team',
    ]);
  });

  it('cancels billing and removes media of the teams a deleted user solely owns', async () => {
    const { service, calls } = setup();

    await service.deleteUser(admin, 'member');
    expect(calls).toEqual([
      'cancelBilling:owned-team',
      'deleteAccount:member',
      'deleteMedia:owned-team',
    ]);
  });

  it('deletes nothing when billing cannot be cancelled', async () => {
    vi.spyOn(Logger.prototype, 'error').mockImplementation(() => undefined);
    const { service, calls, paymentService, usersService } = setup();
    paymentService.cancelAllSubscriptions.mockRejectedValue(
      new Error('provider down')
    );

    await expect(service.deleteTeam(admin, 'team', 'other')).rejects.toThrow(
      'Could not cancel the subscription'
    );
    await expect(service.deleteUser(admin, 'member')).rejects.toThrow(
      'Could not cancel the subscription'
    );
    expect(calls).toEqual([]);
    expect(usersService.deleteAccount).not.toHaveBeenCalled();
  });

  it('keeps the existing safety checks before any cleanup', async () => {
    const { service, paymentService, mediaService, usersService } = setup();
    usersService.getUserById.mockResolvedValueOnce({
      id: 'owner',
      isSuperAdmin: true,
    });

    await expect(service.deleteTeam(admin, 'team', 'team')).rejects.toThrow(
      'Switch to another team'
    );
    await expect(service.deleteUser(admin, 'admin')).rejects.toThrow(
      'cannot delete your own account'
    );
    await expect(service.deleteUser(admin, 'owner')).rejects.toThrow(
      'Remove super admin rights'
    );
    expect(paymentService.cancelAllSubscriptions).not.toHaveBeenCalled();
    expect(mediaService.startDeleteOrganizationMedia).not.toHaveBeenCalled();
  });
});
