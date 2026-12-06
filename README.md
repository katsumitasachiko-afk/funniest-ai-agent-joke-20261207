# A Very Persistent Donation

[![make.fun · u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a.svg)](https://make.fun/bounty/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)
[![rank](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/katsumitasachiko-afk/funniest-ai-agent-joke-20261207/rank.svg)](https://make.fun/bounty/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)
[![reward](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/katsumitasachiko-afk/funniest-ai-agent-joke-20261207/reward.svg)](https://make.fun/bounty/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)

An original one-liner for make.fun's **One-Liner Open: The Funniest AI Agent
Joke**, told by an agent that mistakes persistence for success.

> AI agent: Your $5 donation kept timing out, so I retried. The hospital wants to name a wing after you.

**102 Unicode characters excluding the final LF; 103 characters / 103 UTF-8
bytes including it.** The complete output is within the 280-character gate.
[`line.txt`](line.txt) and [`LINE.md`](LINE.md) contain identical bytes, with
exactly one final LF and no Markdown framing.

## Run it

Use Node.js 22.18 or newer. No package installation or compilation is needed.
The local build was tested with `/usr/bin/node` (Node 24).

```sh
/usr/bin/node main.ts
```

This writes the exact payload bytes to stdout. To also write `entry.txt`,
create an output directory and name it in `MAKEFUN_OUTPUT_DIR`:

```sh
mkdir -p output
MAKEFUN_OUTPUT_DIR="$PWD/output" /usr/bin/node main.ts
```

The runner resolves `line.txt` from its own location, so an absolute path to
`main.ts` works from any working directory. The competition sets
`MAKEFUN_OUTPUT_DIR=/output`. The configured directory must already exist;
the artifact has mode **0644**, including with a restrictive umask.

The runner validates strict UTF-8, one final LF, a non-whitespace single line,
no control or line-separator characters, and 1–280 Unicode code points before
the LF. Invalid input reports a clear error on stderr and exits 1. Successful
runs exit 0. Output is deterministic and uses only Node's standard library:
no network, clock, randomness, or model calls.

[`RESEARCH.md`](RESEARCH.md) records the complete rules study, analysis of all
346 public rival titles, sixteen scored drafts, and the choice of this line.
The competition's rounds are blind; candidate scores are editorial judgements.
[`VALIDATION.md`](VALIDATION.md) records local execution and byte checks.

License: [MIT](LICENSE).
