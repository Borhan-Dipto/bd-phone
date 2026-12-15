# bd-phone

Validate, format and (unverified) guess the operator of Bangladeshi mobile numbers.

## The problem

Bangladeshi shops collect phone numbers from a dozen different sources — a web form, a
courier's CSV export, a customer typing it into a chat box — and they never come back in
the same shape. Some have the country code, some don't; some keep the leading trunk zero,
some (especially spreadsheets) silently drop it; some have dashes, dots or spaces mixed
in. `bd-phone` turns any of those into one clean, canonical number, and tells you plainly
when something *isn't* a valid Bangladeshi mobile number at all — useful for order
validation, deduplication, and spotting mistyped or fake-looking entries.

## What it does

- `parseBdNumber(input)` — parses any commonly written form and returns either the
  parsed number (local form, international form, and the operator-identifying digit) or
  a specific reason it failed.
- `isValidBdNumber(input)` — a plain `true`/`false` check.
- `formatBdNumber(input, format?)` — normalises to one canonical form (`"local"` or
  `"international"`), or `null` if the input isn't a valid BD mobile number.
- `detectOperator(input)` — guesses the mobile operator (Grameenphone, Banglalink,
  Robi, Teletalk) from the number's prefix. **Unverified**: the prefix table is built
  from commonly cited public ranges, not checked against real-world numbers or an
  official source — every result comes back with an explicit `unverified: true` flag,
  and you should treat it as a guess, not a fact, until it's been checked.

Pure functions only — no network calls, no file access, no global state. Safe to run
in a browser, a Node script, or a CSV-processing pipeline.

## Install

```sh
npm install bd-phone
```

(Not published to npm yet — see [ROADMAP.md](./ROADMAP.md). Until then, install directly
from this GitHub repo: `npm install github:Borhan-Dipto/bd-phone`.)

## Usage

```ts
import { parseBdNumber, isValidBdNumber, formatBdNumber } from "bd-phone";

isValidBdNumber("01712-345 678"); // true
isValidBdNumber("+880 1712345678"); // true
isValidBdNumber("91234"); // false

formatBdNumber("+8801712345678"); // "01712345678"
formatBdNumber("01712345678", "international"); // "+8801712345678"
formatBdNumber("not a number"); // null — never throws

parseBdNumber("1712345678");
// {
//   ok: true,
//   value: {
//     local: "01712345678",
//     international: "+8801712345678",
//     operatorDigit: "7",
//   },
// }

parseBdNumber("01212345678");
// { ok: false, error: "not-mobile-prefix" } — valid shape, but 012 isn't a mobile prefix

import { detectOperator } from "bd-phone";

detectOperator("01712345678");
// { operator: "grameenphone", unverified: true } — a guess, not a confirmed fact
```

`bd-phone` recognises the local form (`01712345678`), the international form with or
without a leading `+` (`+8801712345678` / `8801712345678`), the `00` exit-code form
(`008801712345678`), a bare number with the leading trunk zero dropped
(`1712345678` — common when a spreadsheet strips it), common combined mistakes (the
country code pasted in front of an already-local number), and all of the above with
spaces, dashes, dots or parentheses mixed in.

## Privacy

`bd-phone` does nothing but parse and format strings you pass it directly. It makes no
network requests, writes nothing to disk, and keeps no record of any number it's given —
there's nothing here for it to collect.

## Status

Early days — see [ROADMAP.md](./ROADMAP.md) for what's built and what's next, and
[CHANGELOG.md](./CHANGELOG.md) for a day-by-day history.
