# Product brief

What it's made of:
**A website, with a content editor.**
- A website only, for visitors: the visitor pages have no sign-in, no accounts, no route guard, no sign-in or sign-out button and no person menu. The starter's hosted sign-in (its login and callback routes and guard) stays for the editors' area only: guard `/editor` and everything under it with it; take the sign-in button and person menu off the visitor pages and never link `/editor` from them.
- Content editor: every kind of content the team updates is a Blocks Data schema and its images and files are in Blocks Storage. Read is Public (visitors read what is published); write, edit and delete are Custom for the Editor role, never User (every account in the project). Pages read the content at runtime.
- **The site never opens empty.** Each kind of content starts with the designs' own words: the records `.studio/designs/samples.json` lists for it, and the words the design shows in that place for the rest. Keep them in the app (a file per kind under `src/content/`, every word a translation key so each language has it) and show them while that kind has no records; the build never writes records itself. Visitors never see "not written yet", "no plans yet" or another empty note for content the designs show. People, quotes, figures about the business and contact details are not starting content: a section made only of those is left off the page while it has no records. In the editors' area a kind with no records offers its starting content as the first entries (one button saves them), so editors change the site's words instead of typing them again.
- The editors' area at `/editor` (the "Edit the site's content" feature): behind the hosted sign-in and the Editor role (`blocks-iam-access-control`: reuse the project's Editor role by name, create it only when there is none); a list per kind of content with a form to add, change or remove an entry, and what forms sent. Anyone signed in without the role sees a plain "This area is for the site's editors" page. Editors are invited (`blocks-iam-users`), never sign up: their emailed link needs the project's mail set up; when it isn't, build the area and say so in your summary.
  Uses: sign-in, records, roles, invitations

**What it's for**
A small, plain website that tells a visitor what Dhaka's weather is right now and for the next five days. The team behind it posts short announcements, like a heat advisory, and reads the messages visitors send.

**Who uses it**
- Visitor: Reads today's weather, the five-day forecast, the announcements and the About page, and sends a message through Contact.
- Editor: A person on the team behind the site, invited by email. Signs in at /editor to post and remove announcements and to read the messages visitors sent.

**In this version**
Home with Dhaka's weather right now and the next five days, About, Contact with a form kept for the team, announcements the team posts, and the editors' area at /editor. English only, temperatures in Celsius, every reading in Dhaka time.

**Not in this version**
No visitor accounts or visitor sign-in, no saved places or personal forecast, no hourly graph or rain radar map, no weather alerts sent out by email or message, no language other than English.

**Words that matter**
- Announcement: A short note the team posts, with a title, a message, and a start and end date. It shows on Home only while it is running.
- Editor: Someone on the team behind the site, invited by email, who may post announcements and read the messages visitors send.
- Today's weather: Dhaka's temperature, what it feels like, the sky, humidity and wind at the moment the visitor opens Home.

**Decisions so far**
- Temperatures are shown in Celsius and wind in kilometres per hour.
- The forecast shows tomorrow plus four more days, five in all.
- The site is in English and every reading is in Dhaka time.
- The site reads Dhaka's weather from a weather service the owner has an account and key with.
- A contact message is kept for the team to read in the editors' area, and the visitor sees a confirmation, with no email sent to the visitor.

**Open questions (default taken)**
- Which weather service the site reads from, and its key Default: Written as the weather service, with the owner's account and key supplied before that part is built.
- Whether temperatures should also show in Fahrenheit Default: Celsius only.
