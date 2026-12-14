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
- ST-03 AC1: When a visitor fills **Your name** with "Rahim", **Email** with "rahim@example.com" and **Message** with "Is the site free?", then taps **Send** on **Contact**, they see "Thanks, your message is with the team."
- ST-03 AC2: When a visitor taps **Send** on **Contact** with **Message** empty, they see "Please fill in your name, email and message."
- ST-03 AC3: When an editor opens **Messages** at /editor after a visitor sent "Is the site free?", they see that message with the name "Rahim" and the email "rahim@example.com".

**What this plan does**
- Adds ST-03 Contact page and form

**Built with (Blocks)**: what the plan says each feature uses and why. `.studio/blocks-usage.md` starts from these lines: keep each, and add what a feature needs that they miss.
- ST-03 Contact page and form
  - records: Keeps each message the visitor sends for the team to read.

**Build steps**
- [x] **T01 The site's pages and top bar** — Covers ST-01 (Home page), ST-02 (About page). Done when ST-01 AC1–AC2 and ST-02 AC1 hold
- [x] **T02 Today's weather on Home** — Covers WX-01 (Today's weather in Dhaka). Done when WX-01 AC1–AC2 hold
- [x] **T03 The next five days** — Covers WX-02 (Five-day forecast). Done when WX-02 AC1–AC2 hold
- [x] **T04 Announcements on Home and the editors' area** — Covers WX-03 (Announcements on Home), ED-01 (Edit the site's content). Done when WX-03 AC1–AC3 and ED-01 AC1–AC3 hold
- [ ] **T05 Contact form and the messages the team reads** — Covers ST-03 (Contact page and form). Done when ST-03 AC1–AC3 hold

Build now: T05

## The project

This app is one of 1 in this project; they share sign-in, roles, record types (Data schemas), files and translations.

Reuse these record types; never create a second one under a similar name, and never change one another app keeps (push only the schemas this plan owns):
- Announcement (kept by this app): title, message, startsOn, endsOn, published
- ContactMessage (kept by this app): name, email, message, sentAt


Roles in the project: System User, Editor (used by Generate simple Dhaka weather). Reuse them by name; don't create a second Organiser or an Admin beside an Administrator.
