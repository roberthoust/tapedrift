<a href="https://tapedrift.app"><img src="docs/images/banner.png" alt="Tapedrift. Your music files, slowed like tape."></a>

An iPhone music player for the music you own. Point it at a folder in the Files app, or at Dropbox, and it builds a tidy library from your MP3, FLAC, M4A, WAV and AIFF files, without copying them. Then slow a song down, and the pitch falls with it, like tape.

**[Website](https://tapedrift.app)** · **[Try the tape in your browser](https://tapedrift.app/slow-down-a-song-online/)** · **[Support](https://tapedrift.app/support/)** · **[Privacy](https://tapedrift.app/privacy/)**

> **Coming soon to the App Store.** Version 1.0 is being prepared for release.

<img src="docs/images/screens.png" alt="Four Tapedrift screens: the player with a song slowed to 0.85×, the tape deck with Slowed + Reverb chosen, the library, and the equalizer">

<sub>Screenshots use made-up artists and drawn covers.</sub>

## What it does

| Feature | What you get |
| --- | --- |
| **Slowed + reverb** | One tap, or set speed, pitch and reverb yourself while the song plays. |
| **Your files, where they are** | Folders on your iPhone, in iCloud Drive or on a connected drive. Nothing is copied. |
| **A library that tidies itself** | Missing artists, albums, years and covers are filled in from tags, folder names, MusicBrainz and the Cover Art Archive. |
| **Gapless playback** | Mixes and live albums run on without a pause. |
| **Dropbox** | Songs start in about a second. Save albums, folders or playlists for offline. |
| **5-band equalizer** | Presets, or your own curve. |
| **No subscription** | Listening is free. Tapedrift Pro is a one-time purchase. No accounts, ads or tracking. |

## How it's built

Designed and built by Robert Houst with Swift, SwiftUI, AVAudioEngine, SQLite (GRDB) and StoreKit 2. There's no server.

```mermaid
flowchart LR
  F[Local file] --> P[Player node]
  D[Dropbox stream] --> P2[Streaming player]
  P --> E[EQ] --> V[Varispeed] --> T[Time and pitch] --> R[Reverb] --> L[Limiter] --> O[Output]
  P2 --> C[Its own copy of the same chain] --> O
```

| Area | Approach |
| --- | --- |
| Import | Reads tags with the async AVFoundation APIs four files at a time and shows songs right away. Online lookups follow at one per second, MusicBrainz's limit, and update songs in place. |
| Storage | SQLite with versioned migrations. Songs store a folder key plus a relative path, so a moved app container doesn't force a rescan. Cover art is stored once per image, keyed by its SHA-256. |
| Playback | Linked speed and pitch use varispeed, which works like real tape. The next song is scheduled on the same player before the current one ends, and the silence MP3 encoders add is skipped. |
| Dropbox | OAuth 2 with PKCE and no SDK, with tokens in the Keychain. Tags are read with HTTP range requests instead of downloading whole files. |
| Purchases | StoreKit 2 with transaction verification. |
| Design | One color system for dark and light, VoiceOver labels, adjustable controls, large text and Reduce Motion support. |

## Problems worth telling about

- **Fast start with big libraries.** Loading moved from one large JSON file to SQLite, with artwork stored separately and thumbnails downsized off the main thread. The library then fades in once, when its counts and first covers are ready.
- **Never lose a library.** A damaged database is set aside, never deleted, and rebuilt from the user's folders. Playlists can't be saved until the stored ones have loaded, so a failed read can't overwrite them.
- **Files move.** Songs that were renamed or moved are recognized during a rescan and keep their place in playlists.
- **Gaps you can measure.** Tests record the engine's output and measure the silence between two songs, at normal speed and slowed down.
- **Tests that cover the risky parts.** More than 100 unit tests cover import, migrations, a damaged database, playback, Dropbox with a mocked network, and purchases against a local StoreKit configuration. They run on GitHub Actions along with a UI test of the first launch.

## Code samples

The app's source is private because it's a commercial product. These files are copied from it. They depend on other parts of the app, so they don't build on their own.

| File | Shows |
| --- | --- |
| [TapeControl.swift](samples/TapeControl.swift) | A custom SwiftUI control: reels that turn with playback, with full VoiceOver and Reduce Motion support |
| [EQFader.swift](samples/EQFader.swift) | A vertical fader with a drag gesture, half-step snapping and an adjustable accessibility action |
| [DropboxAuth.swift](samples/DropboxAuth.swift) | OAuth 2 with PKCE and a token store built as an actor, so concurrent requests share one refresh |
| [ArtworkThumbnails.swift](samples/ArtworkThumbnails.swift) | Downsizing covers with ImageIO, with memory and disk caches and shared in-flight work |

Reviewing my work for a job? I'm happy to walk you through the full code.

## License

Copyright © 2026 Robert Houst. All rights reserved. Published for viewing only; see [LICENSE](LICENSE).
