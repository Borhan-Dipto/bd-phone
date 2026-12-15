# Roadmap

bd-phone is built in small, shippable steps — one item per working day. Each item must
leave the library building, linted and fully tested. Tick an item (`- [x]`) in the same
commit that completes it, and add a line to `CHANGELOG.md`.

Rules for every step:
- Real behaviour only: no filler commits, no placeholder features.
- Every function comes with tests.
- Operator-detection prefix ranges are marked **unverified** until checked against
  real-world data.
- "Done" means published to npm, with a real README and tests, and genuinely imported
  by order-guard or another of the three apps — not just feature-complete code sitting
  in this repo. See the owner's project doc `portfolio-strategy.md` for why.

## Phase 1 — Core validation & formatting
- [x] Core types (`ParsedBdNumber`, `BdNumberParseError`, `BdNumberParseResult`)
- [x] Input normalization: strip spaces, dashes, dots and parentheses; recognise
      `+880`, `0088`, `880` and bare `0` national prefixes, bare 10-digit numbers with
      the leading trunk zero dropped, and combined mistakes (country code pasted in
      front of an already-local number)
- [x] `isValidBdNumber()` — true only for a real BD mobile shape (national number
      starting `1`, operator digit `3`-`9`, 8 more digits)
- [x] `formatBdNumber()` — local (`01XXXXXXXXX`) and international (`+8801XXXXXXXXX`)
      output forms from any recognised input form

## Phase 2 — Operator detection (unverified)
- [x] Operator-prefix table (Grameenphone, Banglalink, Robi, Teletalk; Airtel noted as
      merged into Robi) — marked **unverified** in code, README and here until checked
      against real-world numbers
- [x] `detectOperator()` using the table, returning an explicit "unverified" flag
      alongside the guess so a consuming app can't mistake it for a confirmed fact

## Phase 3 — Launch
- [x] Full README with real, runnable usage examples for every exported function
- [x] CI green on a clean `npm ci` (lint, typecheck, test, build) — verified locally
      with a clean `npm ci` from scratch; `.github/workflows/ci.yml` runs the same
      steps on every push/PR
- [x] `package.json` ready for npm publish (name, version, exports, license, files)
- [ ] Publish `bd-phone` to npm — **blocked: needs the owner's npm account/token**,
      not something this automation can do unilaterally
- [ ] Genuinely imported and used by order-guard (or another of the three apps) —
      tracked and verified from that app's side, not just referenced here
