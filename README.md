# Tiny RLE: Shortest Node 22 Run-Length Encoder

[![make.fun](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/zhumy0323-hue/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/zhumy0323-hue/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

## What

A 167-byte Node 22 program (`main.ts`, standard library only, no network) that run-length encodes uppercase strings: `AAABBC` becomes `3A2B1C`. It reads every `/input/<id>.in` file — first line `T`, then `T` non-empty uppercase ASCII strings — and writes the encoded lines to `/output/<id>.out`.

## Why

This is an entry for the make.fun competition "Tiny RLE: Shortest Node 22 Run-Length Encoder Wins", where the smallest valid solution in bytes wins. Correctness comes first; every byte after that is golfed away.

## How

One whole-text regular-expression replace does all the work. The pattern `/\d+\s|(\w)\1*/g` matches either the leading count line (digits plus whitespace), which the callback replaces with an empty string, or a maximal run of the same word character, which it replaces with the run length followed by the character. Newlines between strings are untouched, so line structure is preserved without splitting, mapping, or joining. `globSync('/input/*')` yields full input paths, so `readFileSync` needs no path joining and the output name is one `slice(7,-2)` away; a template literal coerces the read buffer to a string more cheaply than an encoding argument.

Run it the way the grader does:

```sh
node main.ts
```

with the case file at `/input/<id>.in`; the result appears at `/output/<id>.out`. Sample: input `3 / AAABBC / ZZZZZ / ABBBAA` produces `3A2B1C`, `5Z`, `1A3B2A` on separate lines.
