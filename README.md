<img src="docs/images/icon.png" width="96" alt="Tapedrift icon">

# Tapedrift

An iPhone music player for the music you own. Point it at a folder in the Files app, or at Dropbox, and it builds a tidy library from your MP3, FLAC, M4A, WAV and AIFF files, without copying them.

Designed and built by Robert Houst with Swift, SwiftUI, AVAudioEngine, SQLite (GRDB) and StoreKit 2. No accounts, no tracking, no server.

**Status:** version 1.0 is being prepared for the App Store.

<p>
<img src="docs/images/01-speed.png" width="200" alt="Player with the tape speed control">
<img src="docs/images/02-library.png" width="200" alt="Library">
<img src="docs/images/03-equalizer.png" width="200" alt="Equalizer with vertical faders">
<img src="docs/images/04-reverb.png" width="200" alt="Tape deck screen with speed, pitch and reverb">
</p>

<sub>Screenshots use made-up artists and drawn covers.</sub>

> The app's source code is private because it's a commercial product. This page explains how it's built and shares a few [code samples](samples/). Reviewing my work for a job? I'm happy to walk you through the full code.

## What it does

- **Your files, where they are:** folders from On My iPhone, iCloud Drive or a connected drive, with access kept through security-scoped bookmarks.
- **A library that tidies itself:** missing artists, albums, years, track numbers and covers are filled in from file tags, folder names, MusicBrainz and the Cover Art Archive, in the background.
- **Speed, pitch, reverb and a 5-band equalizer**, applied live to local and streamed songs.
- **Dropbox streaming:** songs start in about a second, and albums, folders or playlists can be saved for offline.
- **Gapless playback:** the next song is scheduled on the same player before the current one ends.
- **Playlists, search, sorting**, lock screen controls, interruption and headphone handling.
- **Tapedrift Pro:** a one-time purchase, no subscription.

## How it's built

| Area | Approach |
| --- | --- |
| Import | Walks the folder, reads tags with the async AVFoundation APIs four files at a time, and shows songs right away. Online lookups follow at one per second (MusicBrainz's limit) and update songs in place. |
| Storage | SQLite with versioned migrations. Songs store a folder key plus a relative path, so a moved app container doesn't force a rescan. Cover art is stored once per image, keyed by its SHA-256. |
| Playback | One `AVAudioEngine` graph: player → 5-band EQ → speed and pitch → reverb → limiter → output. Streamed songs run through a second player with the same settings. |
| Dropbox | OAuth 2 with PKCE and no SDK; tokens in the Keychain. Tags are read with HTTP range requests (the ID3 header, or the MP4 `moov` box) instead of downloading whole files. |
| Purchases | StoreKit 2 with transaction verification. |
| Design | One color system for dark and light, VoiceOver labels and adjustable controls, Reduce Motion support. |

```
local file:   AVAudioPlayerNode → EQ → Varispeed → TimePitch → Reverb → limiter → mixer → output
Dropbox:      streaming player  → its own copy of the same chain → output
```

## Problems worth telling about

- **Fast start with big libraries.** Loading moved from one large JSON file to SQLite, with artwork stored separately and thumbnails downsized off the main thread. A generated 1,000-song library was ready 0.55 to 1.0 seconds after a cold launch in the simulator.
- **Never lose a library.** A damaged database is set aside, never deleted, and rebuilt from the user's folders. Playlists can't be saved until the stored ones have loaded, so a failed read can't overwrite them.
- **Files move.** Songs that were renamed or moved are recognized during a rescan and keep their place in playlists.
- **Tests that cover the risky parts.** 45 unit tests (import, migrations, damaged database, Dropbox with a mocked network, purchases against a local StoreKit configuration) and a UI test of the first launch, run on GitHub Actions for every pull request.

## Code samples

| File | Shows |
| --- | --- |
| [TapeControl.swift](samples/TapeControl.swift) | A custom SwiftUI control: reels that turn with playback, with full VoiceOver and Reduce Motion support |
| [EQFader.swift](samples/EQFader.swift) | A vertical fader with a drag gesture, half-step snapping and an adjustable accessibility action |
| [DropboxAuth.swift](samples/DropboxAuth.swift) | OAuth 2 with PKCE and a token store built as an actor, so concurrent requests share one refresh |
| [ArtworkThumbnails.swift](samples/ArtworkThumbnails.swift) | Downsizing covers with ImageIO, with memory and disk caches and shared in-flight work |

They're copied from the app and depend on other parts of it, so they don't build on their own.

## Links

[Support](https://tapedrift.app/support/) · [Privacy policy](https://tapedrift.app/privacy/)

## License

Copyright © 2026 Robert Houst. All rights reserved. Published for viewing only; see [LICENSE](LICENSE).
