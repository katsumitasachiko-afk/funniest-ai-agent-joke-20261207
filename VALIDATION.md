# Local validation — A Very Persistent Donation

The chosen joke is **102 Unicode code points without its final LF**.
`line.txt` and `LINE.md` each contain **103 code points / 103 UTF-8 bytes**,
including exactly one final LF. The complete artifact is within the gate's
1–280-character limit and is not only whitespace.

Payload SHA-256, including LF:

```text
6dbd5c8b8ae0e206a24aa888553138ac0b07feab8cb113d3bf5cd1b1f32c2371
```

## Initial implementation

The first full `main.ts` write was tested with `/usr/bin/node`, version
**v24.22.1**, from working directory `/`, with `MAKEFUN_OUTPUT_DIR` unset.
It exited 0, wrote no stderr, and produced stdout byte-identical to both
103-byte payload files. Strict UTF-8, the one final LF, and the character
counts above were confirmed by Python.

The runner was then genuinely revised in a separate edit: the forbidden
character check now also rejects Unicode format controls, including a BOM
and bidirectional overrides. The UTF-8 decoder preserves a BOM for validation;
it never silently strips or rewrites payload bytes.

## Final implementation

All checks below passed on the revised runner with **Node v24.22.1**, invoked
as `/usr/bin/node`. Each process ran from working directory `/`; the source
payloads were read beside the absolute script path. The test environment
removed inherited `MAKEFUN_OUTPUT_DIR` for stdout-only tests and removed
`NODE_USE_ENV_PROXY` to avoid an unrelated runtime warning. Shell calls used
the supplied certificate bundle in `SSL_CERT_FILE` and `NODE_EXTRA_CA_CERTS`.
No packages were installed or downloaded.

| Check | Observed result |
| --- | --- |
| First final run | Exit 0; stderr empty; stdout equals `line.txt` |
| Second independent final run | Exit 0; stderr empty; stdout equals the first run |
| Both source files | Byte-identical, 103 bytes each |
| Source encoding and shape | Strict UTF-8; one physical line; exactly one final LF; no leading/trailing spaces, CR, or BOM |
| Final text length | **102 Unicode code points excluding LF** |
| Complete stdout and artifact length | **103 Unicode code points / 103 bytes including LF**, within the 280-character gate |
| Output-directory run | Fresh `.validation-output/` inside the repository; exit 0; stderr empty |
| Artifact bytes | `entry.txt` equals stdout, both source files, and both earlier final runs |
| Artifact permissions | **0644** despite creation under **umask 077** |
| Output-directory contents | Exactly `entry.txt`, with no extra files |
| README badges | All three lines exactly match the requirements template after owner/repository substitution, including link query strings |
| Other metadata | Package name, MIT text, and exact wallet claim verified |
| Draft lengths | All sixteen match the research table and remain within 280 even with LF |
| Visible-title exact matches | Zero for each draft against all 346 titles; hidden artifact similarity is not established |

The local test driver is
`../funniest-ai-agent-joke-20261207-work/validate-entry.py`, outside the
delivered tree. Its required fresh output directory was created before the
driver ran. Output was compared as bytes in memory, without trimming or
normalizing newlines.

### Validation failure checks

The test driver substituted only the `line.txt` read in memory through Node's
built-in filesystem module, then executed the actual revised `main.ts`.
It did not alter either real payload file. These **16** inputs all exited
**1**, wrote **no stdout**, and emitted a clear `Entry failed:` stderr message:

- Empty file, LF only, and whitespace only.
- Missing final LF, two final LFs, embedded LF, and CRLF.
- A tab, NUL, and the C1 next-line control.
- Unicode line and paragraph separators.
- A UTF-8 BOM and a bidirectional override.
- Malformed UTF-8 and 281 code points before the LF.

Three valid synthetic inputs were also preserved byte-for-byte: one code
point before LF, 280 ASCII code points before LF, and 140 astral robot emoji
plus `ok` (142 code points but 282 UTF-16 code units before LF). The last case
demonstrates code-point counting rather than JavaScript string-length counting.
The 280-character synthetic case tests the requested runner boundary excluding
LF; its 281-character file would exceed the competition gate. The actual
chosen artifact is **103 characters including LF**, so it satisfies both limits.

Empty, missing, and file-valued `MAKEFUN_OUTPUT_DIR` settings were each
rejected with exit 1, empty stdout, and the explicit existing-directory error.
The output directory is validated before stdout is emitted.

The generated test artifact was removed after these checks. The empty test
directory is removed before staging and is excluded from the delivered tree.
The real source payloads and generated artifact still matched their original
SHA-256 after all synthetic cases.

These are local execution and metadata checks. No competition judge was called
and no rank, rate, audience result, or transcript-gate result is claimed.
