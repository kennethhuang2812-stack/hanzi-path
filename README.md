# Hanzi Path

Learn Chinese by scrolling. Hanzi Path opens on an endless feed of short animated clips in Chinese: tap any word for its meaning, save it, and it becomes a flashcard. It runs on iPhone and installs from Safari.

The **Course** tab covers the HSK 1 basics: 5 units, about 60 words, with short lessons, spaced review, tone drills and a handwriting pad. It works offline once installed.

## Put it online (GitHub Pages)

1. Repo **Settings → General → Danger Zone → Change visibility → Public**. Free GitHub Pages needs a public repo, or GitHub Pro for a private one.
2. **Settings → Pages**. Under *Build and deployment*, pick **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
3. After a minute the app is at **https://kennethhuang2812-stack.github.io/hanzi-path/**

## Install on your iPhone

1. Open that link in **Safari**. Other browsers can't install it.
2. Tap **Share**, then **Add to Home Screen**, then **Add**.
3. Open **Hanzi Path** from your home screen. It runs full screen with its own icon.

Audio uses the iPhone's built-in Chinese voice. For a better one: **Settings → Accessibility → Spoken Content → Voices → Chinese (China mainland)**, then download an *Enhanced* or *Premium* voice.

## Watch and Cards

- **Watch**: swipe up for the next clip. Tap the picture to pause. Tap a word for its meaning, characters and example sentences. The buttons on the right replay the line, change text size, pinyin and English, change speed, and bookmark the clip.
- Clips you haven't seen come first, starting with the easiest and those with the most words you know. After that the feed reshuffles and keeps going.
- **I know this** hides the pinyin for that word from then on. **Save** adds it to your flashcards.
- **Cards**: saved words, due reviews and bookmarked clips. Each card shows the scene and sentence where you found the word.
- Finishing a clip earns 2 XP, once a day per clip.

### Adding clips

Clips are scripts in `feed/clips.js`, acted out by the characters and sets in `feed/art.js` and spoken by the phone's Chinese voice. To add one, write its lines, add any new words to `feed/dict.js`, then run `node --test tests/content.test.mjs`, which names any word that is missing.

Filmed clips work too: the top of `feed/clips.js` shows how to point a clip at a video file with timed captions. Only use footage you have the rights to.

HSK levels follow the 2025 HSK 3.0 syllabus. The sources are listed in `feed/dict.js`.

## How the course works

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

- `index.html`: the app shell and the course
- `feed/`: the Watch feed, word cards and flashcards
- `manifest.webmanifest`, `icons/`: home-screen name and icon
- `sw.js`: offline cache. **Change `VERSION` in it whenever you edit `index.html` or anything in `feed/`**, so installed phones pick up the update.

Progress is stored on the device (localStorage). Deleting the home-screen app erases it.
