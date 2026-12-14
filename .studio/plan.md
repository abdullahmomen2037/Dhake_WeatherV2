# Plan 1 · First version

A small site that tells a visitor what Dhaka's weather is right now, what the next five days look like, and any warning the team wants to post. The team posts those notes and reads visitor messages in an editors' area at /editor.

**The plan as its people wrote it**: build what it says, as it says it.

## What changes

- **Home**: the headline, Dhaka's weather right now, any announcements running today, and the next five days.
- **About**: two short paragraphs on who runs the site and where the weather comes from.
- **Contact**: a form a visitor fills to send the team a message.
- **Editor area at /editor**: where the team posts announcements and reads the messages, never linked from the visitor pages.

## How it works

### A visitor

1. Opens the site and lands on **Home**, with "Dhaka weather, right now" at the top.
2. Reads the big temperature in °C, with **Feels like**, **Humidity** and **Wind** beside it and the line "Updated", in Dhaka time, underneath.
3. Reads any announcement running today, like "Heat advisory", then scrolls to **Next 5 days** for tomorrow and the four days after.
4. Taps **About** to read who runs the site and where the numbers come from.
5. Taps **Contact**, fills **Your name**, **Email** and **Message**, taps **Send**, and sees "Thanks, your message is with the team."

### An editor

1. Opens /editor and signs in on the hosted sign-in page with the email the invitation went to.
2. Lands on **Announcements** and taps **New announcement**.
3. Fills **Title**, **Message**, **Starts on** and **Ends on**, then taps **Save**.
4. Sees the note on **Home** between those two dates, and turns **Published** off to take it down early.
5. Opens **Messages** to read what visitors sent, with each name, email and the time it arrived.

## What Studio assumed

- Temperatures are in Celsius and wind in kilometres per hour.
- The forecast shows five days, starting tomorrow.
- Every time on the site is Dhaka time.
- The weather comes from a weather service: you supply an account and an API key before that part is built.
- A contact message is kept for the team to read in /editor, and the visitor sees a confirmation. No email goes back to the visitor.
- Announcements show from the start date to the end date, both included, at most three at a time, newest first.
- Inviting an editor sends an email, which needs the project's email set up once.
- The site is in English.

**What it must do**: each is checked when it is built.
- WX-01 AC1: When a visitor opens **Home**, they see the temperature in °C as the biggest number on the page, the sky word under it, and a line starting "Updated" and ending "Dhaka time".
- WX-01 AC2: When the weather service does not answer as a visitor opens **Home**, they see "Dhaka's weather isn't available right now. Please look again in a few minutes."
- WX-02 AC1: When a visitor opens **Home**, they see the heading **Next 5 days** and five rows, the first one named tomorrow's day.
- WX-02 AC2: When the forecast does not answer as a visitor opens **Home**, they see "The forecast isn't available right now."
- WX-03 AC1: When an editor saves an announcement titled "Heat advisory" with today between **Starts on** and **Ends on**, a visitor opening **Home** sees "Heat advisory" above **Next 5 days**.
- WX-03 AC2: When an editor opens **Announcements** with none saved, they see "No announcements yet. Add the first one."
- WX-03 AC3: When an editor turns **Published** off on a running announcement and saves, a visitor opening **Home** no longer sees it.
- ST-01 AC1: When a visitor opens the site's address, they land on **Home** and see the headline "Dhaka weather, right now".
- ST-01 AC2: When a visitor taps **About** in the top bar, the About page opens.
- ST-02 AC1: When a visitor taps **About**, they see the heading **About** and the line "Dhaka weather, in plain words, updated all day."
- ST-03 AC1: When a visitor fills **Your name** with "Rahim", **Email** with "rahim@example.com" and **Message** with "Is the site free?", then taps **Send** on **Contact**, they see "Thanks, your message is with the team."
- ST-03 AC2: When a visitor taps **Send** on **Contact** with **Message** empty, they see "Please fill in your name, email and message."
- ST-03 AC3: When an editor opens **Messages** at /editor after a visitor sent "Is the site free?", they see that message with the name "Rahim" and the email "rahim@example.com".
- ED-01 AC1: When an invited editor signs in at /editor, they land on **Announcements** with a **New announcement** button.
- ED-01 AC2: When someone who was not invited signs in at /editor, they see "This area is for the site's editors."
- ED-01 AC3: When an editor taps **Sign out** in /editor, they return to the sign-in page and /editor no longer opens.

**What this plan does**
- Adds WX-01 Today's weather in Dhaka
- Adds WX-02 Five-day forecast
- Adds WX-03 Announcements on Home
- Adds ST-01 Home page
- Adds ST-02 About page
- Adds ST-03 Contact page and form
- Adds ED-01 Edit the site's content

**Built with (Blocks)**: what the plan says each feature uses and why. `.studio/blocks-usage.md` starts from these lines: keep each, and add what a feature needs that they miss.
- WX-01 Today's weather in Dhaka
  - proxies: Fetches Dhaka's weather right now from the weather service. Needs from the owner: Your account and API key for the weather service.
  - secrets: Keeps your weather service key out of the site. Needs from the owner: The API key for the weather service.
- WX-02 Five-day forecast
  - proxies: Fetches Dhaka's five-day forecast from the weather service. Needs from the owner: Your account and API key for the weather service.
  - secrets: Keeps your weather service key out of the site. Needs from the owner: The API key for the weather service.
- WX-03 Announcements on Home
  - public records: Visitors read the announcements that are running today.
  - records: Keeps each announcement and its dates for the team.
- ST-03 Contact page and form
  - records: Keeps each message the visitor sends for the team to read.
- ED-01 Edit the site's content
  - sign-in: Editors sign in on the hosted sign-in page before the area opens.
  - roles: Only the Editor role opens /editor and its lists.
  - invitations: The team is invited by email and sets their own password.
  - email: Sends the invitation email to each editor. Needs from the owner: The project's email set up once, so invitations reach your editors.
  - records: Holds the announcements and the messages the team works with here.

**Only the owner can supply**: build the rest, and name what is still missing in your summary.
- WX-01 (proxies): Your account and API key for the weather service.
- WX-01 (secrets): The API key for the weather service.
- WX-02 (proxies): Your account and API key for the weather service.
- WX-02 (secrets): The API key for the weather service.
- ED-01 (email): The project's email set up once, so invitations reach your editors.

**Build steps**
- [ ] **T01 The site's pages and top bar** — Covers ST-01 (Home page), ST-02 (About page). Done when ST-01 AC1–AC2 and ST-02 AC1 hold
- [ ] **T02 Today's weather on Home** — Covers WX-01 (Today's weather in Dhaka). Done when WX-01 AC1–AC2 hold
- [ ] **T03 The next five days** — Covers WX-02 (Five-day forecast). Done when WX-02 AC1–AC2 hold
- [ ] **T04 Announcements on Home and the editors' area** — Covers WX-03 (Announcements on Home), ED-01 (Edit the site's content). Done when WX-03 AC1–AC3 and ED-01 AC1–AC3 hold
- [ ] **T05 Contact form and the messages the team reads** — Covers ST-03 (Contact page and form). Done when ST-03 AC1–AC3 hold

This run builds T01, T02, T03, T04, T05, one step at a time: Studio gives you each step when the one before it is done.
