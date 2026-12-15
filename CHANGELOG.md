# Changelog

## 2026-12-15
- Core parsing, validation and formatting: `parseBdNumber()` normalises any commonly
  written form of a Bangladeshi mobile number — local, international with or without a
  leading `+`, the `00` exit-code form, a bare number with the leading trunk zero
  dropped (common once a spreadsheet strips it), and combined mistakes like a country
  code pasted in front of an already-local number — with spaces, dashes, dots or
  parentheses mixed in anywhere. `isValidBdNumber()` gives a plain yes/no, and
  `formatBdNumber()` normalises to one canonical local or international form. Every
  invalid input gets a specific reason (`empty`, `not-enough-digits`,
  `too-many-digits`, `wrong-country-code`, `not-mobile-prefix`) instead of a generic
  failure. 22 unit tests. Lint, typecheck, test and build all passed.
- `detectOperator()` guesses the mobile operator (Grameenphone, Banglalink, Robi,
  Teletalk) from a number's prefix digit, built from commonly cited public prefix
  ranges — explicitly marked **unverified** in the return value, the code and the
  README, since it hasn't been checked against real-world numbers or an official
  source. 4 new unit tests (26 total). Lint, typecheck, test and build all passed.
