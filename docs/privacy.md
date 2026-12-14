# Privacy

FocusTrace is local-first. This page describes the first public release for Android.

## What stays on your phone

- Per-app usage totals, usage intervals and launch counts.
- Your preferred times, restrictions, schedules and routines.
- Daily check-ins, reflections and settings.

All of it is stored in a local database on the device. There is no account, and none of it is uploaded.

## What FocusTrace reads

| Permission | Why |
|---|---|
| Usage access | To see which apps you used and for how long |
| Display over other apps | To show nudges, the awareness card and the pause screen over apps you limit |
| Notifications | For optional reminders and the ongoing enforcement notification Android requires |
| Run at startup | To keep your limits active after a reboot or an update |

FocusTrace does **not** read screen content, messages, notifications from other apps, keystrokes, the clipboard, browser history or location. It does not take screenshots. It contains no analytics or advertising SDKs.

## Your control

- **Backup and restore.** Export your data to a JSON file you keep, and import it later. Treat it as private: it contains your usage history.
- **Clear local data.** Removes stored usage and settings from the device.
- **Uninstall.** Removes everything FocusTrace stored in its own storage. Backup files you saved elsewhere stay where you put them.

## Future features

If an optional feature that sends data off the device is ever offered, such as sync between devices, it will be off by default, explained before it is turned on, and never required for tracking, nudges or blocking.
