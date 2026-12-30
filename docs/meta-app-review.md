# Meta App Review Notes

App: **Planner Social** (Facebook app `928787219910079`), owned by the business
portfolio "Rahiel Studios" (`730827695022186`). Legal entity: **Rahiel Agency**,
sole proprietorship, Basel, UID `CHE-206.429.905`.

The app is in development mode, so only people with an app role can connect.
Until it is published, add an Instagram account under **App roles → Add People →
Instagram Tester** (max. 50). The account accepts in Instagram under
Settings → Apps and websites. `amorli.ch` is connected this way.

## Order

1. Business verification (blocks everything else).
2. Tidy the app: remove unused use cases, keep only what the planner calls.
3. App Review for the Instagram-login permissions below.
4. Publish.

## 1. Business verification

Meta rejected it ("Couldn't be verified"). Meta matches the business name,
address and phone on the documents against the portfolio and the website, and
checks a way to reach the business (domain, email or phone).

Portfolio details (Business settings → Business info), which must match the documents exactly:

- Legal name: `Rahiel Agency`
- Address: `Neuweilerstrasse 19, 4054 Basel, Switzerland`
- Phone: `+41767593103` (the Amorli business line; it is shown on the `amorli.ch` Impressum, which names Rahiel Agency with the same address and UID)
- Website: `https://rahielstudios.ch/` (the earlier `https://www.rahielstudios.ch/` does not resolve)
- Tax ID: `CHE-206.429.905`

Documents (upload two, each showing name **and** address):

- The official extract from the Basel-Stadt commercial register as PDF:
  `https://bs.chregister.ch/cr-portal/auszug/auszug.xhtml?uid=CHE-206.429.905`.
  It is preferred to a Zefix screenshot.
- A second document from the last 12 months with `Rahiel Agency` and the same
  address: a bank statement, a VAT/tax letter or a utility or phone bill.

Contact method: **domain verification**. `rahielstudios.ch` is **Verified** in
Business settings → Brand safety → Domains (30 Dec 2026), through this DNS TXT
record at Infomaniak:
`facebook-domain-verification=rwbr3q61479j0ablhhiuk0acnyvrei`. Keep that record.

Next: upload the two documents, then click **Resubmit** under Security Center →
Business verification.

Website check: `https://rahielstudios.ch/` shows Rahiel Agency, the address and
the UID, but no phone. `https://amorli.ch/impressum` shows Rahiel Agency, the
address, the UID and the phone `+41 76 759 31 03`. Optional: a `www` record
pointing at the website, so both hosts load.

## 2. App settings (App settings → Basic)

- Privacy Policy: `https://planner.rahielstudios.ch/privacy`
- Terms of Service: `https://planner.rahielstudios.ch/terms`
- Data deletion instructions: `https://planner.rahielstudios.ch/deletion`
- Category: Utility & productivity. App icon: set.

(Until 29 Dec 2026 these pointed to `legal.rahielstudios.ch`, which serves an
invalid certificate and 404.)

App Review draft (state 30 Dec 2026):

- `manage_fundraisers` and "Marketing API Access Tier" were removed from the
  draft (the use cases stay; Meta does not let you delete a use case whose
  permission is required). Only `public_profile` is left.
- `instagram_business_content_publish` and `instagram_business_manage_comments`
  were added to the "Manage messaging & content on Instagram" use case. All four
  Instagram-login permissions now show "Ready for testing".
- The Marketing API use cases stay: the Hub's system user "rahiel hub reader"
  is an admin on this app. The Hub documents its own app ("Rahiel Marketing
  Hub"), but check before removing them.

## 2b. Tech Provider (decision for Omar)

"Add to App Review" on any Instagram permission opens "become a Tech
Provider". Meta requires it for apps that access other businesses' data
(clients' Instagram accounts). It needs business verification plus App Review
and **cannot be reversed**. Click it only after business verification passes.

## 3. Permissions to request

Only the Instagram-login permissions the planner needs to publish
(`instagram.standalone.provider.ts`). The Facebook-login route and the optional
automation permissions (`instagram_business_manage_messages`) stay out of this
submission.

### App description (all permissions)

```text
Planner RS (planner.rahielstudios.ch) is a social media planner run by Rahiel Agency, a marketing agency in Basel, Switzerland. Businesses and the agency's clients each get their own workspace, connect their own Instagram professional account with Instagram Login and plan posts in a calendar. At the chosen time the planner publishes the post to that account and later shows how it performed. Only users of the workspace see its accounts and data. Access tokens stay on our own server, are never shared, and are deleted when the channel is removed or on request (planner.rahielstudios.ch/deletion).
```

### instagram_business_basic

```text
Used to show the connected Instagram professional account in the planner after the user logs in with Instagram: account ID, username and profile picture. The ID is needed for every publishing and insights call; the username and picture let the user confirm the right account is connected and pick it in the post editor.
```

Screencast: log in to the planner → Add Channel → Instagram → Instagram login
with the test account → the account appears with its name and picture in the
channel list and in the post editor.

### instagram_business_content_publish

```text
Used to publish the post the user created and scheduled in the planner: a photo, carousel, reel or story with its caption is uploaded to the connected account at the time the user chose. Nothing is posted without the user creating the post and choosing the account and time.
```

Screencast: Create post → pick the Instagram account → add an image and a
caption → choose a time two minutes ahead → Add to Calendar → wait → the post shows
"Published" with a link → open it on Instagram.

### instagram_business_manage_comments

```text
Used for the optional "first comment" a user writes in the post editor: after the post is published, the planner posts this comment under it (for example hashtags or a link). It is only posted when the user adds it.
```

Screencast: same post as above, with "Add comment / post" used to add a comment under the main post → after
publishing, the comment is under the post on Instagram.

### instagram_business_manage_insights

```text
Used for the analytics page in the planner: followers, reach, views, likes, comments, shares and saves for the connected account and for each published post, so the business can see how its planned posts perform. Shown only to users of that workspace.
```

Screencast: Analytics → pick the Instagram account → the account and post
numbers load.

### Reviewer test instructions

```text
1. Open https://planner.rahielstudios.ch and log in with the reviewer account below.
2. The Instagram test account is already connected under Channels. To see the login flow, click "Add Channel" → Instagram and log in with the Instagram test account below.
3. Create post: choose the Instagram account, add the sample image from the media library, write a caption, then "Add comment / post" for a first comment, choose a time 2 minutes ahead and click "Add to Calendar".
4. After it is published, open the post from the calendar to see the link and the first comment.
5. Open Analytics and select the Instagram account to see account and post insights.
```

Needs before submitting: a reviewer login for the planner in its own
workspace, and an Instagram test account (professional) with an app role, both
entered in the submission form, not in this file.

## Data handling answers

- Responsible entity: Rahiel Agency, Neuweilerstrasse 19, 4054 Basel, Switzerland.
- Data processors: hosting provider of the planner server and object storage for
  uploaded media. No data is sold or shared for ads.
- Public authority requests: none received; we would review each for legality and
  disclose only what the law requires.
