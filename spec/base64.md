# Spec: Base64 Converter

- **Page:** `base64.html`
- **Behavior:** `base64.js`
- **Eyebrow label:** `GNOC / 03`
- **Title:** `GNOC Suite — Base64`
- **Intro:** "Encode text to Base64 or decode Base64 strings back to UTF-8 text."

## 1. Purpose

Encode UTF-8 text to Base64 and decode Base64 back to text, in standard or
URL-safe form.

## 2. Layout

- **Plain text** textarea (`#text-input`) with a **Sample** button (`#sample-text-btn`).
- Action buttons:
  - **Text → Base64** (`#encode-btn`)
  - **Base64 → Text** (`#decode-btn`)
- **Base64** textarea (`#base64-input`) with a **URL-safe** checkbox (`#url-safe-checkbox`).
- **Result panel** (`#conversion-output`, `aria-live="polite"`) with a **Copy**
  button (`#copy-btn`), a value (`#output-value`), and a detail line (`#output-detail`).
  Initial detail: "Supports standard Base64, URL-safe variants, and full UTF-8 characters."
- Footer: "UTF-8 compliant" and a link to `index.html`.

## 3. Functional requirements

### 3.1 Encode (Text → Base64)

- Text is converted to UTF-8 bytes and then to Base64. Multi-byte characters,
  including emoji, must round-trip correctly.
- Standard output uses `+`, `/`, and `=` padding.
- With **URL-safe** checked, output replaces `+` with `-` and `/` with `_`, and
  removes `=` padding (RFC 4648 §5).
- The Base64 textarea is filled with the result.
- Detail: `Encoded <characters> characters (<bytes> bytes) in standard format` or
  `... in URL-safe format`.
- Empty text shows `Empty input` with the detail `Enter text to encode into Base64.`

### 3.2 Decode (Base64 → Text)

- Whitespace in the input is ignored.
- `-` and `_` are accepted and converted to `+` and `/`, so both URL-safe and
  standard input decode regardless of the checkbox.
- Missing `=` padding is added before decoding.
- Characters outside `A–Z a–z 0–9 + / =` are rejected.
- The bytes must be valid UTF-8. Invalid UTF-8 is rejected.
- On success the text textarea is filled with the decoded text, and the result
  shows the text. Detail: `Decoded successfully (<bytes> bytes, <characters> characters).`
- On failure the result shows `Invalid Base64` with the detail
  `The input is not a valid Base64 string or valid UTF-8 sequence.`
- Empty input shows `Empty input` with the detail `Enter a Base64 string to decode into text.`

### 3.3 URL-safe toggle

- Changing the checkbox re-encodes the text in the text field, if it is not empty.

### 3.4 Sample

- **Sample** fills the text field with `Hello, GNOC Suite! 🚀` and encodes it.

### 3.5 Copy

- **Copy** copies the last successful result to the clipboard. Failed results are
  not copied.
- The button label changes to `Copied!` for 1.5 seconds.
- If the Clipboard API is unavailable, the page falls back to a temporary textarea
  and `document.execCommand("copy")`.
- Clicking **Copy** with no result does nothing.

## 4. Acceptance criteria

- `Hello, GNOC Suite! 🚀` encodes and decodes back to the same string.
- With URL-safe off, output contains no `-` or `_`. With URL-safe on, it contains
  no `+`, `/`, or `=`.
- Decoding a URL-safe string with the checkbox off still succeeds.
- `!!!` in the Base64 field shows `Invalid Base64`.
- Copy shows `Copied!` and the clipboard holds the result.

## 5. Notes

- Decoding is validated for character set and UTF-8, not for length beyond padding.
  A length that is not a multiple of 4 after padding is treated as malformed by the browser's `atob`.
