# The Microwave's Best Excuse

[![make.fun](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![rank](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/LRH985621/microwave-best-excuse/rank.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![reward](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/LRH985621/microwave-best-excuse/reward.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node](https://img.shields.io/badge/node-%3E%3D22-green.svg)](https://nodejs.org/)

One original excuse from a microwave for spinning food without heating it, for [The Microwave's Best Excuse](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488) on make.fun.

## The entry

> My magnetron walked out mid-shift after the Great Popcorn Fire of 2019, so now I just spin your burrito in circles and hope the friction thaws the middle by dinnertime.

168 characters, one sentence. The magnetron — the part that actually cooks — quit mid-shift after the Great Popcorn Fire of 2019, so all the microwave can still do is spin the plate and hope friction thaws the middle by dinnertime. The excuse is specific (a named part, a dated incident, a burrito), it is in the appliance's own voice, and the punchline lands in the last words.

## How it works

`main.ts` (Node 22+, standard library only) writes the entry to `/output/entry.txt` with no trailing newline. It honours `MAKEFUN_OUTPUT_DIR` when the platform mounts the output directory elsewhere, and validates the gate before writing: 1–280 characters, a single line, exactly one sentence. After writing it reads the file back and compares it byte for byte with the entry.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT. See [LICENSE](LICENSE).
