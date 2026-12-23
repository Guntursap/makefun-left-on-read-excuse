# makefun-left-on-read-excuse

![make.fun bounty](https://make.fun/badge/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa.svg)
![rank](https://make.fun/badge/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa/Guntursap/makefun-left-on-read-excuse/rank.svg)
![reward](https://make.fun/badge/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa/Guntursap/makefun-left-on-read-excuse/reward.svg)

Entry for the make.fun bounty [Left on Read, One Sentence: Your Funniest Excuse](https://make.fun/bounty/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa).

The program writes one sentence (151 characters) — the funniest excuse for leaving someone on read without replying. The joke: saving a message for a proper reply promotes it to "important", and important things get admired from a distance instead of answered:

> I saved your message for a proper reply, promoted it to important, and important things in my life get admired from a distance for three business days.

## Run

```sh
node main.ts
```

By default the entry is written to `/output/entry.txt`. Set `MAKEFUN_OUTPUT_DIR` to write it elsewhere:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Requires Node 22+. No dependencies; standard library only.

## License

MIT
