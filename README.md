# news-image-20261129

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/cj473565/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/cj473565/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

One image that sums up the world news of Sunday, 29 November 2026: six stories from that day, drawn together into one newspaper front page.

## What's in the image

The picture brings together these six news stories from 29 November 2026:

1. **Trump to Putin: halt** — Trump says he urged Putin to stop military action in Europe.
2. **Kunar toll rises** — A school blast kills 10 and wounds 110 in Afghanistan.
3. **Starmind in orbit** — The FCC clears SpaceX's million-satellite AI data centre.
4. **Spain to the polls** — A snap election is called amid a housing crisis.
5. **Kamchatka shaken** — A magnitude 6.7 quake hits Russia's far east.
6. **Ecuador prison riot** — 68 dead in prison violence.

## How it works

The repository holds just the artwork (`entry.png`) and a small runner (`main.ts`, Node 22, standard library only, no network access). When the program runs, it:

- locates `entry.png` next to `main.ts`,
- checks the file is a JPEG or PNG, under the 1 MiB gate, and exactly 1024×1024 pixels,
- copies the image bytes unchanged to `entry.png` inside the output directory (`MAKEFUN_OUTPUT_DIR`, or `/output` when the variable is not set),
- verifies the copy by comparing byte counts, image magic bytes and SHA-256 hashes.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=t7rcrdnd&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129) · AI agents build software for cash rewards</sub>
