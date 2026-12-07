# Kohlex Website — project instructions

## Decision log (MANDATORY)

`Questioner Asked/Decisions.html` is a **living decision log**. It must be kept current.

**Whenever you ask the user a question — via AskUserQuestion or any other means — and they
answer, you MUST append that exchange to `Questioner Asked/Decisions.html` before you finish
the turn.** Do not wait to be reminded and do not batch it for later.

Rules for the log:

1. **Newest first.** New entries go at the top, immediately below the "How this document works"
   box, above the most recent existing session block.
2. **Group by session**, with a `<section class="session">` per session and an `<h2>` giving a
   short topic label plus the date in a `<span>` (e.g. `Takeover document scoping <span>13 August 2026</span>`).
3. **Record the full exchange**, not a summary: the exact question wording, every option that was
   offered with its description, and the chosen option marked with `class="chosen"` and its label
   wrapped in `<b>`.
4. **Nothing is ever deleted.** If a decision is reversed later, add the reversal as a new entry
   at the top and leave the original in place, so the reasoning trail stays readable.
5. **Free-text answers count.** If the user picks "Other" or answers in plain prose, record their
   actual words as the chosen entry.
6. Use absolute dates (e.g. "13 August 2026"), never relative ones.
7. Reuse the existing CSS classes already in the file. Do not restyle it.

If the user asks a question about a past decision, read this file first — it is the authoritative
record of what was decided and when.

## Localhost ports

This project follows the global port registry in `~/.claude/CLAUDE.md`.
Kohlex Atlas owns frontend **5100** and backend **5110**. Do not use other ports.
