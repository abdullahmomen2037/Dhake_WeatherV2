# Blocks work for this app

A public weather website for Dhaka with an editors' area. Visitors read; the team posts announcements and reads contact messages.

## ST-01 Home page

**Blocks work**
- Sign-in: the scaffold's hosted OIDC login and its routes stay for the editors' area only (`blocks-bootstrap`, `blocks-iam-sso-oidc-implementation` behaviour already wired). The visitor pages never show it.
- Languages: the app's words live in its own translation module `app-0ca8b49c`, English only, because the project's languages are English only (`blocks-localization-configuration`, `blocks-localization-implementation`).

**The plan left out**: nothing.

**Skills**: `blocks-localization-configuration`, `blocks-localization-implementation`.

## ST-02 About page

**Blocks work**
- Same shell and translation module as Home. No new platform capability: the page's words are translation keys.
- The later step (ED-01) lets the team change a kind of content; About's paragraphs are plain translation keys.

**The plan left out**: nothing.

**Skills**: `blocks-localization-implementation`.

## WX-01 Today's weather in Dhaka

**Blocks work**
- Proxies: one route to the weather service's current-weather endpoint, the owner's key injected as a header from a project secret (`blocks-proxy`).
- Secrets: the weather service API key is a project secret the owner sets (`blocks-secrets`).
- The app calls the proxy with the SDK's logic client and shows a failure state.

**The plan left out**: the owner's weather account and API key (a project secret named `WEATHER_API_KEY`), and which weather service (assumed OpenWeather). Nothing else.

**Skills**: `blocks-proxy`, `blocks-secrets`.

## WX-02 Five-day forecast

**Blocks work**
- Proxies: one route to the weather service's forecast endpoint, same secret header (`blocks-proxy`).
- Secrets: the same key as WX-01 (`blocks-secrets`).

**The plan left out**: same owner key as WX-01.

**Skills**: `blocks-proxy`, `blocks-secrets`.

## WX-03 Announcements on Home

**Blocks work**
- Records: an `Announcement` schema (title, message, start and end dates, published flag).
- Access: read Public (visitors read running announcements); write, edit, delete Custom for the Editor role, never User (`blocks-data-gateway-configuration`).
- The app reads it at runtime with the SDK (`blocks-data-gateway-crud`).

**The plan left out**: nothing.

**Skills**: `blocks-data-gateway-configuration`, `blocks-data-gateway-crud`.

## ST-03 Contact page and form

**Blocks work**
- Records: a `ContactMessage` schema (name, email, message).
- Access: write Public (a visitor may only create); read, edit, delete Custom for the Editor role, never User.
- The app creates a message with the SDK and shows the confirmation.

**The plan left out**: nothing.

**Skills**: `blocks-data-gateway-configuration`, `blocks-data-gateway-crud`.

## ED-01 Edit the site's content

**Blocks work**
- Sign-in: the hosted sign-in page, guarded `/editor` (scaffold).
- Roles: the project's `Editor` role (created, since there was none) opens `/editor`; screens read the person's roles (`blocks-iam-access-control`).
- Invitations: the team is added with the Editor role by an admin, activating from the emailed link (`blocks-iam-users`); `blocks-mail` shows whether the project's mail is set up (it is).
- Records: lists and forms over `Announcement` and `ContactMessage` through the SDK.

**The plan left out**: nothing; project mail is configured.

**Skills**: `blocks-iam-access-control`, `blocks-iam-users`, `blocks-data-gateway-crud`.
