# Spec: JSON ↔ YAML Converter

- **Page:** `json-yaml.html`
- **Behavior:** `json-yaml.js`
- **Eyebrow label:** `GNOC / 01`
- **Title:** `GNOC Suite — JSON ↔ YAML`
- **Intro:** "Convert JSON and YAML locally in your browser. Your data never leaves this page."

## 1. Purpose

Convert JSON to YAML and YAML to JSON, with validation and clear error messages.

## 2. Layout

- **Input** textarea (`#json-input`, 9 rows, no spellcheck) with a **Sample JSON**
  button (`#sample-json-btn`). Placeholder: `{"name":"GNOC Suite","active":true}`.
- Action buttons:
  - **JSON → YAML** (`#convert-btn`)
  - **YAML → JSON** (`#yaml-to-json-btn`)
- **Output** textarea (`#yaml-output`, read-only, 11 rows) with a **Copy** button (`#copy-btn`).
- **Status panel** (`#conversion-output`, `aria-live="polite"`):
  - initial value `Ready to convert`,
  - initial detail `Accepts JSON and common YAML objects, arrays, strings, numbers, booleans, and null.`
- Footer: "Local conversion" and a link to `index.html`.

## 3. Functional requirements

### 3.1 JSON → YAML

- Input is trimmed and parsed with `JSON.parse`. On success, the output is YAML
  and the status is `Valid JSON` / `Converted successfully to YAML.`
- On a parse error, the output is cleared and the status is `Invalid JSON` with
  the parser's message.
- Empty input shows `Empty input` / `Enter JSON to convert into YAML.`
- Output format:
  - Mapping keys are unquoted when they match `[A-Za-z_][A-Za-z0-9_-]*`, otherwise
    they are JSON-quoted.
  - Strings are JSON-quoted. Numbers, booleans, and `null` are written as plain scalars.
  - Nested objects and arrays are indented by two spaces.
  - Empty objects are `{}` and empty arrays are `[]`.
  - Array items that are objects are written as `- key: value` blocks.

### 3.2 YAML → JSON

- Input is parsed by the built-in YAML subset parser (see 3.4). On success the
  output is formatted JSON with two-space indentation and the status is
  `Valid YAML` / `Converted successfully to formatted JSON.`
- On error, the output is cleared and the status is `Invalid YAML` with the message.
- Empty input shows `Empty input` / `Enter YAML to convert into JSON.`

### 3.3 Copy

- **Copy** copies the output to the clipboard and shows `Copied!` for 1.5 seconds.
- If the Clipboard API is unavailable, the page selects the output textarea and
  uses `document.execCommand("copy")`.
- Copy does nothing when the output is empty.

### 3.4 Supported YAML subset

- Block mappings and block sequences, nested by indentation (two spaces recommended).
- Scalars: double-quoted strings (JSON escapes), single-quoted strings (`''` escape),
  `null`/`~`, `true`/`false`, numbers, and plain strings.
- Inline `[...]` and `{...}` values, parsed as JSON.
- Comments starting with `#` at the start of a line or after whitespace, outside quotes.
- Tabs are rejected with an error that names the line.
- Anything outside this subset (anchors, aliases, multi-line scalars, flow
  collections that are not valid JSON, tags) is not supported and should produce
  an error or an unexpected result, not a crash.

### 3.5 Keyboard

- `Ctrl+Enter` or `Cmd+Enter` in the input runs JSON → YAML.

### 3.6 Sample

- **Sample JSON** fills the input with a formatted sample object and converts it.

## 4. Acceptance criteria

- `{"name":"GNOC Suite","active":true}` converts to `name: "GNOC Suite"` and `active: true`.
- An input with a trailing comma shows `Invalid JSON`.
- A YAML mapping converts to formatted JSON.
- Round trip: JSON → YAML → JSON produces an equivalent value for the supported subset.
- Input with tabs in YAML shows an error naming the line.
- Copy places the output on the clipboard.

## 5. Known limitations

- The YAML parser is a small subset implementation, not a full YAML 1.2 parser.
- Keys such as `yes`, `no`, and dates are read as strings, not as YAML 1.1 booleans or timestamps.
- Output quotes strings only when needed for JSON. Plain-string output is not
  reduced to YAML's minimal quoting rules.
