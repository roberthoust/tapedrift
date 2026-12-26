---
title: Privacy Policy
description: "What Tapedrift stores on your iPhone, what it looks up online, and what it never collects."
permalink: /privacy/
---

# Tapedrift Privacy Policy

**Effective {{ site.privacy_effective_date }}**

Tapedrift is a music player for music you already own. It's made by {{ site.developer }} ("we", "us"). This policy explains what happens to your information when you use the Tapedrift app.

## The short version

- **{% if site.signup_form != "" %}The app doesn't{% else %}We don't{% endif %} collect your personal data.** Tapedrift has no accounts, no sign-up, no analytics, no ads and no tracking, and we don't run a server that receives your data.
- **Your library stays on your device.** Song details, playlists and settings are stored on your iPhone.
- **To fill in missing song and album details, Tapedrift looks them up** in two free public music databases, MusicBrainz and the Cover Art Archive (details below).
{% if site.signup_form != "" %}- **The launch email list on our website is separate and optional.** If you join it, we keep your email address to tell you about Tapedrift (details below).
- **We never sell your information.**{% else %}- **We never sell or share your information**, because we don't have it.{% endif %}

## Information stored on your device

Tapedrift keeps the following only on your device, inside the app's own storage:

- Your music library: song titles, artists, albums, years, genres, track numbers, cover art, and where your music files are located.
- Playlists and the cover images you choose for them.
- Access to the folders you pick in the Files app, so Tapedrift can play their music.
- Your settings, such as equalizer presets, speed, pitch and reverb, and theme.
- Whether you've purchased Tapedrift Pro, and which songs used today's free speed, pitch and reverb trial (stored as random identifiers, not song names).

Tapedrift only reads the folders you choose. It doesn't change, move or upload your music files.

Deleting Tapedrift removes this information from your device. One exception: the free speed, pitch and reverb trial record is kept in your device's Keychain so the daily trial can't be reset by reinstalling. It contains only random identifiers and a date, and it never leaves your device.

## Online lookups (MusicBrainz and the Cover Art Archive)

When a song or album is missing information (such as the album name, year, genre, track number or cover), Tapedrift may search for it online:

- **MusicBrainz** (musicbrainz.org) receives the song title, artist, album name and duration it's searching for.
- **The Cover Art Archive** (coverartarchive.org) receives the identifier of the album whose cover is being downloaded.

Like any internet request, these services can see your device's IP address. Tapedrift also identifies itself to them as "Tapedrift" with its version and our support email, as MusicBrainz asks apps to do. Tapedrift sends no account, name, contacts, location or device identifiers, and nothing that identifies you personally.

These services are run by the non-profit MetaBrainz Foundation, with the Internet Archive for the Cover Art Archive. Their own policies apply: the [MetaBrainz Privacy Policy](https://metabrainz.org/privacy) and the [Internet Archive Terms of Use](https://archive.org/about/terms).

## Dropbox (optional, Tapedrift Pro)

If you choose to connect Dropbox, you sign in on Dropbox's own page. Tapedrift never sees your Dropbox password. Tapedrift gets **read-only** access: it can list your folders and stream or download the music you choose to play, and it can't change or delete anything in your Dropbox. The sign-in token is stored in your device's Keychain, and songs you play or save for offline are kept in the app's storage on your device. Nothing from your Dropbox is sent to us. Dropbox's [Privacy Policy](https://www.dropbox.com/privacy) applies to your Dropbox account. You can disconnect Dropbox at any time in Tapedrift's Settings.

## Purchases

Tapedrift Pro is purchased through Apple's App Store. Apple handles the payment; we never see your payment details or Apple Account. Apple's privacy policy applies to purchases.

{% if site.signup_form != "" %}## Launch email list (website only)

If you sign up on our website, we collect the email address you enter and use it only to send you news about Tapedrift, such as its release. The list is run for us by Kit (kit.com), which stores your address and shows us basic statistics such as whether an email was opened or a link was clicked. Kit's [Privacy Policy](https://kit.com/privacy) applies to how it handles data.

Every email has an unsubscribe link. To have your address deleted, email [{{ site.support_email }}](mailto:{{ site.support_email }}). The list isn't connected to the app: the app doesn't know whether you signed up.

{% endif %}## Children

Tapedrift isn't directed at children under 13, and it doesn't collect personal information from anyone, including children.

## Your choices and rights

{% if site.signup_form != "" %}Unless you joined the launch email list, we don't{% else %}Because we don't{% endif %} collect or hold personal data about you, {% if site.signup_form != "" %}so {% endif %}there's nothing for us to access, correct, export or delete on our side. You control everything Tapedrift stores: remove folders in Settings, or delete the app to remove its data from your device. We don't sell or share personal information, as defined by laws such as the California Consumer Privacy Act or the EU/UK GDPR.

## Changes to this policy

If Tapedrift starts handling information differently, we'll update this page and change the effective date above before the change takes effect.

## Contact

Questions about privacy? Email **[{{ site.support_email }}](mailto:{{ site.support_email }})**.
