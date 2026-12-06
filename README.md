# Hanzi Path

A Chinese course for iPhone that you install from Safari. It covers the HSK 1 basics: 5 units, about 60 words, with short lessons, spaced review, tone drills and a handwriting pad. It works offline once installed.

## Put it online (GitHub Pages)

1. Repo **Settings → General → Danger Zone → Change visibility → Public**. Free GitHub Pages needs a public repo, or GitHub Pro for a private one.
2. **Settings → Pages**. Under *Build and deployment*, pick **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
3. After a minute the app is at **https://kennethhuang2812-stack.github.io/hanzi-path/**

## Install on your iPhone

1. Open that link in **Safari**. Other browsers can't install it.
2. Tap **Share**, then **Add to Home Screen**, then **Add**.
3. Open **Hanzi Path** from your home screen. It runs full screen with its own icon.

Audio uses the iPhone's built-in Chinese voice. For a better one: **Settings → Accessibility → Spoken Content → Voices → Chinese (China mainland)**, then download an *Enhanced* or *Premium* voice.

## How it works

| Feature | Idea it borrows |
|---|---|
| A path of short lessons that unlock in order, with XP, a streak and a daily goal | Duolingo |
| New-word cards, meaning and character quizzes, listening, pinyin typing, matching pairs, sentence building | Duolingo, HelloChinese |
| Missed questions come back at the end of the lesson | Duolingo |
| Spaced repetition: words come back after 1, 2, 4, 7, 15 and 30 days | Anki, SuperMemo |
| Tone drills | HelloChinese, Pleco |
| Tracing characters in a practice grid | Skritter |

Type pinyin with tone numbers, for example `ni3hao3`. Use `v` for ü.

## Files

- `index.html`: the whole app (HTML, CSS, JS and course content)
- `manifest.webmanifest`, `icons/`: home-screen name and icon
- `sw.js`: offline cache. **Change `VERSION` in it whenever you edit `index.html`**, so installed phones pick up the update.

Progress is stored on the device (localStorage). Deleting the home-screen app erases it.
