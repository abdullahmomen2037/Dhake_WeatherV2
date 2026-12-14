# Plan

Every line is a step of this build. `[x]` marks one that is built and whose build is green.

## Branding and shell
- [x] Brand the shell and page frame (name, tokens, fonts, theme switch) (no skill)
- [x] Confine the app to English and the `app-0ca8b49c` words module (`blocks-localization-configuration`)
- [x] Route Home and About to the ported screens, visitor pages only (no skill)

## Records and roles
- [x] Create the Editor role (`blocks-iam-access-control`)

## T01 The site's pages and top bar
- [x] Wire Home with real words, the shared header and footer (no skill)
- [x] Build the About page from its feature (no skill)
- [x] Show the Home weather-unavailable state (no skill)
- [x] Push the app's English words (`blocks-localization-configuration`)
- [x] Check and build app

## T02 Today's weather on Home
- [ ] Create the weather proxy with the owner's key as a secret (`blocks-proxy`, `blocks-secrets`) (blocked: owner key needed)
- [x] Read today's weather on Home through the proxy (no skill)
- [x] Show the weather-unavailable message when the reading fails (no skill)
- [x] Check and build app

## T03 The next five days
- [x] Build the five-day forecast read through the proxy (no skill, proxy blocked on owner key)
- [x] Show the forecast error message when the reading fails (no skill)
- [x] Push the app's English words (`blocks-localization-configuration`)
- [x] Check and build app

## T04 Announcements on Home and the editors' area
- [x] Create and secure the Announcement schema (`blocks-data-gateway-configuration`)
- [x] Read running announcements on Home (`blocks-data-gateway-crud`)
- [x] Build the /editor shell behind sign-in and the Editor role (`blocks-iam-access-control`)
- [x] List, add, edit, hide and remove announcements (`blocks-data-gateway-crud`)
- [x] Guard /editor path and sign-in return (`blocks-iam-access-control`)
- [x] Show the not-allowed page for people without the role (`blocks-iam-access-control`)
- [x] Show the Messages tab empty state (`blocks-data-gateway-crud`)
- [x] Push the app's English words (`blocks-localization-configuration`)
- [x] Check and build app

## T05 Contact form and the messages the team reads
- [x] Create and secure the ContactMessage schema (`blocks-data-gateway-configuration`)
- [ ] Build the Contact page with its form (no skill)
- [ ] Send a visitor message through the proxy-free SDK call (no skill)
- [ ] Read and remove messages in the editors' area (`blocks-data-gateway-crud`)
- [ ] Push the app's English words (`blocks-localization-configuration`)
- [ ] Check and build app
