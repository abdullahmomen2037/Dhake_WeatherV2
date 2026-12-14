# Plan 6 · Centered alignment on Home

On Home, the text sits in the middle of the page: the headline "Dhaka weather, right now", the line under it, the weather panel and the announcements are centered instead of lined up on the left edge.

**Build steps**
- [ ] **T10 Centered alignment on Home** — alignment should be in center Done when The app does what the owner asked: alignment should be in center

Build now: T10

## The project

This app is one of 1 in this project; they share sign-in, roles, record types (Data schemas), files and translations.

Reuse these record types; never create a second one under a similar name, and never change one another app keeps (push only the schemas this plan owns):
- Announcement (kept by this app): title, message, startsOn, endsOn, published
- ContactMessage (kept by this app): name, email, message, sentAt


Roles in the project: System User, Editor (used by Generate simple Dhaka weather). Reuse them by name; don't create a second Organiser or an Admin beside an Administrator.
