# Navigators Bible Reading Plan Tracker

A free, offline-capable web app (PWA) for tracking the Navigators Bible Reading
Plan: 12 months × 25 days × 4 passages, with a configurable start month/year.

> Not affiliated with or endorsed by The Navigators.

## Features

- Configurable start month and year (Month 1 = that calendar month)
- Check off individual passages, or a whole day or month at once
- Choose which tracks count toward your goal (Gospels, Acts – Revelation,
  Psalms & Wisdom, Old Testament)
- Catch-up list of past days that aren't finished
- Skip days: when you're behind, spend one of the month's free days (days
  past 25) to push the schedule back a day; shows days behind and skip days left
- "Read" links to each passage on BibleGateway
- Progress is stored on the device (localStorage); move it between devices
  with Settings → Copy backup / Restore

## Run / deploy

Static files only. Host this folder on any HTTPS static host (e.g. GitHub Pages).
Service workers need HTTPS or localhost, so opening `index.html` from disk
won't install it as an app.

Local test: `python3 -m http.server 8000`, then open http://localhost:8000.

Install: Safari → Share → Add to Home Screen; Chrome/Android → Install app.

When you change any file, bump `CACHE` in `sw.js` so installed copies update.

## License

- **Code**: MIT, see [LICENSE](LICENSE). The MIT license covers the code only.
- **Reading schedule**: © The Navigators, **not** MIT-licensed. Included under
  the publisher's non-commercial reprint permission:

  > ©2005 by The Navigators. All Rights Reserved. Adapted from The Discipleship Journal Bible Reading Plan. Reprints: Permission is granted to reprint unlimited copies of the Navigators Bible Reading Plan for non-commercial use. All copyright information must be retained.

  Source: [Navigators Bible Reading Plan, screen reader version](https://downloads.navigators.org/resources/navigators_bible_reading_plan-screen_reader_version.txt)

Keep this notice in any fork, and don't use the reading schedule commercially.
