# Dog Yelp Review of Living With You

[![make.fun competition](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde.svg)](https://make.fun)
[![rank](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/hungndp/dog-yelp-review-of-living/rank.svg)](https://make.fun)
[![reward](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/hungndp/dog-yelp-review-of-living/reward.svg)](https://make.fun)

Entry for the [make.fun](https://make.fun) competition
"Your Dog's One-Line Yelp Review of Living With You".

`main.ts` writes one line — a Yelp-style review of living with its
owner, told from the dog's point of view — to `entry.txt` in
`$MAKEFUN_OUTPUT_DIR` (default `/output`). The review rates the
household four stars, names the one offence that cost the fifth
(a neighbour's fence sausage, confiscated and eaten by management),
and says why the dog would renew anyway. The line is 177 characters,
inside the 199-character gate.

## Run

```sh
node main.ts
# or, to a directory of your choice:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

The program checks the text against the competition gate (UTF-8,
1–199 characters, not only white space) before writing, then reads
the file back and verifies it matches exactly.

## License

MIT — see [LICENSE](LICENSE).
