# Privacy

A short overview of how the Android app handles data. The binding texts are the [Privacy Policy](https://stepandemianenko.dev/focustrace/privacy) and the [Terms of Use](https://stepandemianenko.dev/focustrace/terms). If this page and the policy differ, the policy applies.

FocusTrace is local-first. It has no account, no cloud sync, no ads and no analytics, makes no network connections of its own and sends nothing to the developer. Data leaves your phone only if you export it, if Android backs it up or moves it to a new phone, or if you write to us.

## What is stored on your phone

- Usage per app: when, for how long and how often, plus older totals Android still keeps.
- Your preferred times, restrictions, schedules, routines, reminders and other settings.
- Blocked attempts: which app, Reels or Shorts was blocked, when and why.
- Daily check-ins with their notes, weekly reflections, breaks and Journey milestones.
- If you turn on the short video counter: the number of videos per hour and the times counting was off.
- Setup answers, until you finish setup or delete them.

## What FocusTrace asks for

| Permission | Why |
|---|---|
| Usage access | To see which apps you used and for how long, and to apply your limits |
| Display over other apps | To show the block and break screens, the screen edge and the awareness card |
| Notifications | For limit warnings, optional reminders and the ongoing notification Android requires |
| Run at startup | To keep your limits active after a reboot or an update |
| Accessibility service (optional) | To block Instagram Reels and YouTube Shorts, and to count short videos |

The app also declares Android's internet permission for a possible future feature. The current version does not use it.

## Accessibility service

It is off unless you agree in FocusTrace and then turn it on in Android's settings. It works only in Instagram, YouTube and TikTok, where it checks **which screen is open and how far you scroll**. TikTok is only counted, not blocked this way.

It saves the number of short videos per hour, the times counting was off and the times Reels or Shorts were blocked. It does not save captions, names, messages or anything you type. You can turn it off at any time in Android's settings.

Outside those three apps, FocusTrace does not look at what is on the screen. It does not take screenshots or read your location, the clipboard or notifications from other apps.

## Backups

- **Files you export.** A JSON file with your usage history, blocked attempts, check-ins with notes, reflections, Journey data, limits and settings. It is not encrypted, so keep it private. It leaves out short video counts, setup answers and the older totals Android kept.
- **Android's own backup.** If Google backup is on, or you copy your apps to a new phone, Android may include FocusTrace's data, such as check-in notes and blocked attempts. Short video counts are left out. You can turn Google backup off in Android's settings.

The developer has no access to either.

## Deleting your data

- **Delete local data** in Settings deletes your history, blocked attempts, check-ins, counts, setup answers, limits and settings. A few preferences stay, such as language and theme. It also removes active restrictions, including Hard ones.
- **Android's own usage record** is not deleted. While usage access is on, FocusTrace reads it again.
- **Uninstalling** deletes the data too, unless you choose to keep it when Android asks.
- Exported files and Android's backups are yours to delete.

## Future features

If an optional feature that sends data off the device is ever offered, such as sync between devices, it will be off by default, explained before it is turned on, and never required for tracking, nudges or blocking. The Privacy Policy will be updated first.
