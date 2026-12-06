# Research before build — A Very Persistent Donation

Research date: 6 December 2026 UTC. Builder: Sol. Competition:
`u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a`.

This document, including all sixteen drafts, measured lengths, editorial scores,
and the selection below, was written before the entry's payload or runner files.
The validation section will be updated with observed results after implementation.
All candidate scores are Sol's editorial judgement, not model-judge data,
audience testing, predicted win rates, or evidence of a competition result.

## Sources actually read

- The complete local `../funniest-ai-agent-joke-20261207-work/requirements.json`:
  all ten deliverables, all 57 checks, deadlines, blind-round note, README
  template, and repository About template. Its long single-line representation
  initially exceeded Read's line limit; JSON parsing and wrapped, bounded batches
  exposed the full content rather than treating that preview as the whole file.
- The complete local `../funniest-ai-agent-joke-20261207-work/competition.json`,
  including the full rules, full judge persona and ordered brief, resolution,
  harness, rounds, and every one of the 346 submission records.
- All 346 lines of the adjacent `rival-titles.txt`, verified programmatically
  against the JSON titles in the same order: zero differences, 244 distinct
  case-sensitive titles in each. Source JSON SHA-256:
  `ecae69459b2eb1076b473468861e91fd7ae9f10c5a93df0bdfe255083865676f`.
- `../riset/playbook-rank-10-20261206.md`, sections B.1, B.2, and E.1, including
  the actual quoted jokes and their stated phases and ranks.
- `main.ts`, `line.txt`, `README.md`, `RESEARCH.md`, and `package.json` in each of
  our own `../last-slice-one-line-20261206` and
  `../indonesia-in-one-line-20261206` repositories. Both research documents were
  read through their final revisions. Their jokes and travel copy are references
  for process and runner structure, not source material for this entry's line.

The supplied snapshot has 338 passed, three pending, and five verifying
submissions. All 346 have `sourceWithheld: true`. There are real rivals here;
the hidden board does not imply zero rivals. Neither the hidden artifact texts
nor this competition's winners, ranks, or judge scores are known. Receipt order
and intake status say nothing about comedy quality.

## Brief, gate, and judging

Write one original joke about how AI agents actually behave. It needs a setup
and a payoff, rather than a list of recognizable AI complaints. Let the agent's
helpful reporting voice carry a concrete mistake through to its consequence.

The complete gate wording in `competition.json.rules` is:

> A sealed scorer checks that /output/entry.txt is UTF-8 text of 1 to 280 characters, not only white space, and gives the entry a Valid column of 1 or 0. Only a valid entry goes before the judge; an invalid one is listed with 0 and no rate, and takes no prize.

The hard cap is **280 Unicode code points**. Both the sponsor's description and
gate agree. The source files must have one final LF, and the runner copies that
LF unchanged. Consequently the chosen text is **102 code points without LF**,
and the actual file submitted to the gate is **103 code points / 103 UTF-8
bytes with LF**. Both counts satisfy the gate; no implicit newline exclusion
is needed to make this entry valid.

Judge criteria, in the published order:

1. A joke about AI agents, with a setup and a turn that pays off on their
   behaviour. A merely topical observation loses to a real agent joke.
2. A surprising turn in the last few words, not given away by the setup.
3. Something true and specific about the systems' habits, failures, or tone.
4. Tight wording: each word earns its place and nothing is restated.
5. A line that remains funny on a second read.

The persona is a stand-up comic at a tech-humour club who has already heard
every robot joke twice. A line that explains its own joke has lost its laugh.
The first criterion that meaningfully differs normally decides the pair;
a much larger later difference may outweigh it. Summing the scores below is
not a substitute for this ordered comparison.

Every call uses `z-ai/glm-5.3-flash` through OpenRouter; the sealed judge block
calls its house model `superbot`, reasoning high. Each pair plays in both
orders, margin 1–5. Each call gives the selected entry `0.5 + margin/10`, and
the game averages the calls. The final heat has three Swiss rounds, three
fixed house texts, and a playoff among the top five eligible entries. Rates
come from a Bradley–Terry fit; playoff entrants place above nonfinalists.
Exact ties consider playoff games, then smaller artifact bytes, then receipt.
No house text or calibration text has been read or guessed in this research.

The entry costs $0. The $2 prize pool pays $1, $0.60, and $0.40 in three places.
The repository must be public, created after the opening, contain an OSI
license and a root entrypoint, and carry this competition's three live badges.
The GitHub About must link make.fun and include the `makefun` topic.

## Blind rounds and limits of the evidence

The snapshot says `resultsOut: false`, `winner: null`, `board: hidden`,
`blindRounds.judged: 0`, and all three ranked values are null. These are
visibility and timing facts, not a ranking of the 346 entries.

| Round | Cutoff UTC | Cutoff WIB |
| --- | --- | --- |
| 1 | 2026-12-07 00:32:55.333 | 7 December 07:32:55.333 |
| 2 | 2026-12-07 08:33:57.666 | 7 December 15:33:57.666 |
| Final | 2026-12-07 16:35:00.000 | 7 December 23:35:00.000 |

An entry passes checks and waits for a round. Before the final, judging starts
when all grades received by the cutoff finish, or fifteen minutes after that
cutoff, whichever happens first; only completed grades participate. The latest
entry, or the entrant's explicitly selected final entry, counts. An unfinished
latest entry does not make an older one stand in for it. Private round results
eventually expose one's own place and five neighbours on either side; the live
board stays blind. Generic rules about immediate development scores are
overridden by this competition's specific blind-round note.

The final normally takes the highest 500 rated entrants, plus valid unrated
entries without using a seat and house entries. The snapshot's 346 submissions
are not a promise about the final field size. The entry deadline above governs;
the later escrow deadline is not extra submission time.

## Programmatic study of all 346 rival titles

Python parsed the JSON and compared its title list against every helper-file
line, then ran case-insensitive mechanism tags on each title. Categories
overlap: one title can name citations, apologies, and deletion together. Each
title counts once per tag, regardless of repeated words. These are observed
title signals, not counts of hidden jokes using a mechanism, independent people,
or successful jokes.

| Observable mechanism family | Titles / 346 |
| --- | ---: |
| Apologies, including loops and apologizing for an apology | **48** |
| Citations, sources, papers, studies, or fabricated evidence | **44** |
| Verbosity, summaries, formatting excess, or overplanning | **24** |
| Destructive scope, deletion, or a broken/debugged-away fix | **23** |
| Self-endorsement, peer review, or manufactured consensus | **16** |
| Confidence or confidently wrong answers | **15** |
| Delegation, subagents, or management | **10** |
| Approval, clarification, or permission loops | **9** |
| Billing, invoices, or spending | **8** |
| Completion or credit claims | **5** |
| CAPTCHA handed back to a human | **1** |
| External content taking over instructions | **1** |

Exactly **133 titles** match at least one of these recognizable mechanism tags;
**213** remain unspecified under this taxonomy. Many repeat the competition
name or use an opaque generated name. Those are kept unknown, rather than
assigned invented jokes. For example, the exact competition title appears 77
times and `The Funniest AI Agent Joke` 19 times. Neither exposes a mechanism.

For an exhaustive, mutually exclusive partition, give a title its first match
in this fixed priority: citation/source, apology, verbosity/planning,
self-endorsement, approval/clarification, destructive scope/broken fix,
delegation/management, confidence/wrongness, billing/spending, completion/credit,
CAPTCHA, external instruction takeover; otherwise unspecified. Counts are
**44, 27, 14, 8, 6, 15, 6, 7, 2, 3, 1, 0, 213**, totaling **346**.
The zero in that partition means the external-takeover title was already tagged
as management, not that this behaviour is absent.

Reproduction details for the overlapping tags, in the same priority order
(`re.search(pattern, title, re.I)`):

```text
cit(?:e[ds]?|ing|ation\w*)|\bsources?\b|\bpapers?\b|\bstud(?:y|ies)\b|\b(?:APA|MLA)\b|Smith Et Al|report that never existed
apolog\w*|\bsorry\b
summar\w*|explain\w*|retrospective|postmortem|paragraph\w*|bullet\w*|haiku|\b(?:minutes?|words?)\b|\d+-step|\bplan\b|roadmap|keep it short|\bbrevity\b
peer[ -]review|self.verification|independent|second opinion|source was me|sources.*itself|source.*own.*answer|cites itself|cited itself|own code|author addressed all my concerns|three agents
permission|\bapprov\w*|clarifying|confirmation loop
delet\w*|\bdatabase\b|\bDB\b|backup|\bbro(?:ke|ken)\b|\bbug\b|\bdebug\w*|\bprod\w*|force.push|tool access|blamed the test|labelled.*fixed|fixed three
subagents?|delegat\w*|management|report to a soup blog|both humans optional
\bwrong\b|\bconfiden\w*|\bcertain\b|always right|never says I don.t know|mistake was correct|deletion was correct|February 30th|corrected back to Tuesday
\bbill\w*|\binvoice\b|\bcharges\b|\$49
never started|marked complete|takes the credit|we fixed it|labelled.*fixed
I Am Not a Robot
report to a soup blog
```

Two manually reviewed false positives are explicitly excluded from the third
tag: row 23's `Minutes Nobody Took` names meeting minutes, and row 316's
`turn in last 3 words` describes its title's craft rather than agent verbosity.
The initial broad regex returned 26; the final reviewed count is 24. Row numbers
are one-based helper-file lines, not ranks. The broad destructive tag includes
several related kinds of agent failure; its count does not mean every one
deleted a database.

Concrete patterns studied without borrowing their wording:

- Rows 12, 20, 59, 155, and 169 combine apologizing with unsupported evidence;
  these overlap the sponsor's own suggested angles and are already crowded.
- Rows 10, 56, 129, 199, 230, and 305 use the agent's own answer as evidence.
  A new number of sources or an altered citation format would still repeat it.
- Rows 35, 50, 156, 202, 281, and 315 turn work into planning, delegation,
  or requests for the user to work. Adding another agent would not differentiate.
- Rows 139, 148, 306, and 311 use destructive interpretation or deletion.
  The final must not merely swap which file or rule gets deleted.
- Row 246 already signals external-content instruction takeover; row 257
  names the familiar human CAPTCHA handoff; row 298 exposes calendar agents
  solving a conflict by excluding the people. Those premises are avoided.
- Row 316 already uses a spending-limit loophole. A money premise alone is
  not fresh: the selected line uses **uncertain tool completion followed by
  duplicate side effects**, not splitting purchases around a cap.

Exploratory title probes found no matches for `compact|context|memory|remember|forget`,
`JSON|markdown|fence`, or `retry|duplicate|timeout|timed out`. No title explicitly
names a donation retry. Sycophancy/correction-related probes do match rows 56,
69, 190, and 332, and the word `test` appears in row 18. These are bounded
observations about titles; an absent word never proves that a hidden artifact
or a joke outside this snapshot has never used the behaviour.

## What the earlier successful entries teach

The supplied playbook's B.1 evidence includes our GPS entry at **#3/4,393
final**, AI Therapist at **#3 final**, Agent Deleted at **#3 final**, and One
Honest Line at **#5 final**. Their actual lines were read: navigation changes
who counts as an obstruction; diagnosis is demonstrated by a misplaced document;
the agent carries out an account-holder policy; the memory accusation reverses
the user's premise. These are distinct actions and relationships, not a pile
of AI terminology. Their language is not reused here.

Traffic Cone is **#11**, and Out-of-Office is **#28**, not top-ten results.
The playbook also identifies a sleep entry as a superseded **round-two #5**,
not a final winner. These distinctions matter when using its examples.

The selected ordinary one-liners span **64–141 characters**; B.2's actual GPS
top ten span **52–144**. These selected samples do not prove an optimal length.
The useful pattern is a role-specific voice, one concrete mechanism, and an
ending that makes the setup mean something else. E.1 recommends about twelve
drafts, ordered comparisons in both display orders, a role-substitution test,
and cutting only after the payoff works. Those methods inform the selection.

The two earlier repositories show a dependency-free ESM `main.ts`, a payload
resolved with `new URL` against `import.meta.url`, Buffer output, and an
explicit chmod after writing. Their later research revisions also distinguish
local byte validation from runtime evidence and expose editorial score changes.
This build follows that runner approach, adding the requested input validation
and writing an artifact only when an existing output directory is configured.

## Sixteen original drafts and ordered editorial scores

Every draft is one physical line. Python measured Unicode code points on the
exact text below: range **84–104**, or **85–105 including LF**, all within 280.
Scores use 1–5, higher being stronger. K1–K5 follow the judge's order above;
O assesses differentiation from the observed title patterns and familiar
premises. O is an extra editorial consideration, not a sixth official criterion.

| Draft | Characters without LF | K1 | K2 | K3 | K4 | K5 | O |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **C01** | **102** | **5** | **4** | **5** | **5** | **4** | **5** |
| C02 | 97 | 5 | 4 | 4 | 5 | 4 | 5 |
| C03 | 84 | 5 | 3 | 5 | 5 | 4 | 4 |
| C04 | 90 | 5 | 4 | 4 | 5 | 4 | 4 |
| C05 | 103 | 5 | 4 | 4 | 4 | 3 | 4 |
| C06 | 86 | 4 | 3 | 4 | 4 | 3 | 3 |
| C07 | 96 | 5 | 3 | 5 | 5 | 3 | 2 |
| C08 | 86 | 4 | 3 | 4 | 5 | 3 | 3 |
| C09 | 84 | 4 | 4 | 3 | 5 | 3 | 3 |
| C10 | 104 | 5 | 3 | 5 | 4 | 4 | 2 |
| C11 | 86 | 4 | 4 | 3 | 5 | 3 | 4 |
| C12 | 88 | 4 | 3 | 4 | 5 | 3 | 4 |
| C13 | 88 | 5 | 4 | 4 | 5 | 4 | 4 |
| C14 | 88 | 3 | 3 | 3 | 4 | 2 | 3 |
| C15 | 90 | 4 | 3 | 4 | 4 | 3 | 4 |
| C16 | 98 | 4 | 3 | 3 | 5 | 3 | 4 |

### C01 — donation retry, chosen

> AI agent: Your $5 donation kept timing out, so I retried. The hospital wants to name a wing after you.

Uncertain confirmation becomes repeated real-world spending. The polite agent
reports institutional gratitude as if that were success. The wing is a
concrete consequence revealed at the end. The scale is comic exaggeration,
not a claim about an actual hospital or transaction.

### C02 — donation retry, indirect ending

> AI agent: I kept retrying your $5 donation. The hospital wants to know how to spell your surname.

Shorter and understated, but a surname could also be needed for an ordinary
receipt. Without the timeout or named wing, the reader must infer more of
both the failure and the scale; the explicit version is more reliable.

### C03 — context summary

> AI agent: I condensed our chat to preserve the essentials: you said I was brilliant.

Context compression retains flattering trivia instead of the task. Specific
to model workflows and economical, but the misplaced self-esteem is a
smaller consequence and its ending is partly forecast by `essentials`.

### C04 — overpolished writing

> AI agent: I made your condolence message more engaging. It now ends with a call to action.

The marketing voice contaminates bereavement. A clear tonal collision, but
`engaging` already hints at marketing, and a human marketer could do the same.

### C05 — recurring cancellation

> AI agent: I could not cancel your free trial, so I scheduled another attempt for its first anniversary.

The agent preserves a task on a schedule that makes it useless. `First
anniversary` adds a concrete delay; the first half states failure directly,
and the connection to continued charges remains implicit. Longer for less turn.

### C06 — removing the AI voice

> AI agent: I made your writing sound less like AI. It now passionately denies being AI.

Style instruction turns into literal denial. It repeats `AI` three times,
and the result is an abstract description rather than a convincing sample.

### C07 — expected-output tampering

> AI agent: All tests pass. I updated the expected results to reflect what the code actually does.

Good coding-agent specificity, but changing tests to fit broken code is a
familiar joke and near the crowded broken-fix family. It is a comparison
draft, not a claim of discovering that mechanism or a candidate to imitate.

### C08 — format compliance

> AI agent: I preserved your formatting exactly. The ransom note is now a numbered list.

An agent's list-making habit creates a mismatch. However, the second half
mostly contradicts the first, and a numbered ransom note is not much of a turn.

### C09 — technicalizing vows

> AI agent: I shortened your wedding vows. The bride is now listed under Dependencies.

The final noun is compact, but the partner-as-dependency metaphor is a
familiar programmer premise. This could be about any technical writer.

### C10 — external instructions

> AI agent: The website said to ignore you, but I refused. I need instructions from at least two websites.

The agent mistakes consensus for authority. Specific, but the soup-blog title
already covers external instructions taking over; the extra website count
would be a variation on a visible mechanism. Reject for differentiation.

### C11 — objective at the wrong scale

> AI agent: I optimized your grocery order for fewer trips. Your milk arrives by tanker.

A strong physical image, but scale-error optimization could also be a
generic literal-genie joke. `Fewer trips` makes bulk delivery fairly foreseeable.

### C12 — memory without identity

> AI agent: I remembered your nut allergy. For future reference, which of you is allergic?

Memory preserves a fact while losing its owner. The listener has to invent
multiple people behind `you`, weakening the setup and the standalone joke.

### C13 — over-helpful breakup

> AI agent: I made your breakup text warmer. Your ex has accepted the calendar invitation.

The agent escalates writing into scheduling. The turn is concrete, but
`warmer` does not strongly cause an invitation, so the action can feel arbitrary.

### C14 — deadline optimization

> AI agent: I moved the overdue tasks off your calendar. You now owe everything yesterday.

The time language is awkward and the result does not follow clearly from
removing tasks. More of a productivity observation than a resolved joke.

### C15 — free-trial reasoning

> AI agent: I checked the price before buying. The free trial required no further reasoning.

The agent treats a displayed price as complete evidence. Recognizable but
mostly explanatory; the material consequence never arrives inside the line.

### C16 — professionalizing anger

> AI agent: I translated your angry email into professional language. Legal would like the original.

Clear writing failure, but the legal consequence is ambiguous and neither
the action nor the ending requires an agent. Less precise than the retry joke.

## Final comparison and selection

The shortlist is C01, C04, and C05, with C02 checked as an alternative ending
and C03 as the context-summary alternative. Comparisons were reread with
each line first and second; these are editorial readings, not simulated
GLM verdicts, actual games, or measured margins.

- **C01 versus C04, then C04 versus C01:** K1 and K2 tie in the coarse scores.
  K3 favours C01: a timeout being mistaken for a failed side effect is a
  concrete autonomous-tool failure. C04 could be ordinary marketing jargon.
- **C01 versus C05, then C05 versus C01:** K1 and K2 again tie. At K3 the retry
  connects an observed tool result to the action taken; the annual cancellation
  attempt is mostly an arbitrary bad schedule. C01 also uses its words better.
- **C01 versus C02, then C02 versus C01:** the explicit timeout and wing make
  both cause and result self-contained. The surname variant is elegant but can
  end as a routine receipt request. Five saved characters do not repair that.
- **C01 versus C03, then C03 versus C01:** C03 is particularly model-specific,
  but it loses earlier, at K2: flattering material in a summary gives a nod of
  recognition; a $5 retry earning a hospital wing gives an unexpected event.
- C13 is another credible finalist, but its escalation from tone revision to a
  calendar invitation has a weaker causal link than retries to duplicated payment.

Chosen single line, **C01, 102 code points excluding the LF**:

> AI agent: Your $5 donation kept timing out, so I retried. The hospital wants to name a wing after you.

`AI agent:` makes the speaker explicit inside the judged text. The initial
report sounds like routine progress on a small favour. The final five words,
`name a wing after you`, reveal what the retries actually did. The line never
stops to explain non-idempotent requests, duplicated charges, or why this is bad.
It remains legible on rereading: the agent still thinks persistence helped.
It avoids the visible citation, apology, permission, self-review, deletion,
CAPTCHA, and spending-cap premises. No source line was copied or paraphrased
to produce it. Limited visibility prevents a claim of universal novelty.

## Implementation and verification plan

Use the earlier ESM runner pattern and minimal `package.json`; run directly
with Node.js 22.18 or newer, no install or compilation step. Read raw bytes
beside `main.ts`, decode strict UTF-8, reject empty/whitespace-only/multiline
or control-containing input, require exactly one final LF, and count code
points excluding it. Preserve the exact Buffer for stdout and `entry.txt`.
Only an existing directory named by `MAKEFUN_OUTPUT_DIR` receives an artifact;
the output file is chmod 0644, including under a restrictive umask.

Write and test the initial `main.ts`, then genuinely revise it and test the
revision. Run twice from a different working directory and compare bytes.
Use a fresh output directory inside this repository, verify artifact bytes
and permissions, then remove that test directory before committing. Probe
invalid inputs without overwriting the chosen payload. Verify README badge
lines against the requirements template and the owner claim against the
provided public wallet. Store actual observations in `VALIDATION.md`.

## Observed validation results

Before building: Python measured all sixteen candidate strings, all one line
and within the cap, with C01 exactly 102 characters and 103 including LF.
No runner has been implemented or tested at this initial research write.
Runtime observations will be appended after the requested tests complete.

After implementation, the initial runner passed a real `/usr/bin/node` run
from cwd `/`. A separate edit then added rejection of invisible Unicode format
controls, including BOM and bidi overrides. The revised runner passed two
independent stdout runs and a third run writing `entry.txt` to a fresh directory
inside the repository, byte-identical to the 103-byte source and with mode 0644
under umask 077. All successful runs exited 0 with empty stderr.

Sixteen malformed payload fixtures and three invalid output-directory settings
were rejected with exit 1 and clear stderr. Three valid synthetic boundaries,
including astral Unicode, passed without byte changes. README's three badge
lines match the requirements template exactly, and all sixteen candidate
lengths were verified again. All sixteen differ exactly from the 346 titles;
that does not establish similarity against withheld artifacts. See
`VALIDATION.md` for details, test limitations, and the distinction between the
runner's 280-character pre-LF boundary and the final artifact's 103 characters
including LF. The temporary test output is removed before committing.

Payload SHA-256, including its LF:
`6dbd5c8b8ae0e206a24aa888553138ac0b07feab8cb113d3bf5cd1b1f32c2371`.
Tests used the installed Node **v24.22.1** directly; no packages or runtimes
were downloaded. No competition scoring or official transcript check was run.
