# Spec: Calculator

- **Page:** `cal.html`
- **Behavior:** `script.js`
- **Eyebrow label:** `GNOC / 04`
- **Title:** `GNOC Suite — Calculator`

## 1. Purpose

A simple arithmetic calculator usable with the mouse, touch, or keyboard.

## 2. Layout

- **Display** (`.display`, `aria-live="polite"`):
  - `#expression` — the pending or completed expression, for example `12 + 3 =`.
    Shows a non-breaking space when empty.
  - `#result` — the current number, formatted with thousands separators.
- **Keypad** (`.keypad`), in this order:
  - Row 1: `AC`, `+/-`, `%`, `÷`
  - Row 2: `7 8 9 ×`
  - Row 3: `4 5 6 −`
  - Row 4: `1 2 3 +`
  - Row 5: `0` (wide), `.`, `=`
- Every key has an `aria-label` (for example `Divide`, `Toggle sign`, `Equals`).
- Footer links back to `index.html` ("All tools").

## 3. Functional requirements

### 3.1 Number entry

- Digits `0`–`9` append to the current number. A leading `0` is replaced by the
  first non-zero digit.
- Starting a new number after an operator or `=` replaces the displayed value.
- `.` adds one decimal point. A second `.` in the same number is ignored. If a
  new number is starting, `.` produces `0.`.
- Display formatting: the integer part uses `en-US` thousands separators. The
  decimal part is kept as typed.

### 3.2 Operators

- `+`, `−`, `×`, `÷` store the current value and set the pending operator.
- Pressing an operator again chains the calculation: the pending operation is
  evaluated and its result becomes the new stored value.
- Division by zero produces the result `Error`.
- The expression line shows the stored value and operator symbol, for example `12 +`.

### 3.3 Equals

- `=` evaluates the pending operation and shows the result.
- The expression line shows the full expression ending in `=`.
- Pressing `=` again with no pending operation does nothing.

### 3.4 Special actions

- `AC` clears the display, expression, and pending operation.
- `+/-` negates the current number. It has no effect on `0` or `Error`.
- `%` divides the current number by 100. It has no effect on `Error`.

### 3.5 Keyboard input

| Key | Action |
| --- | --- |
| `0`–`9`, `.` | Enter digit or decimal point |
| `+`, `-`, `*`, `/` | Operator |
| `Enter` or `=` | Equals |
| `Escape` or `Delete` | Clear (AC) |
| `%` | Percent |
| `Backspace` | Delete last digit (no effect while waiting for an operand or on `Error`); a single remaining digit becomes `0` |

- A matching on-screen key briefly shows a pressed state (about 120 ms) when a
  keyboard key is used.

### 3.6 Errors

- Any error must show `Error` on the display rather than throw an unhandled exception.
- After `Error`, any digit or decimal input starts a new number. Operators are
  ignored until the user presses `AC`.

## 4. Acceptance criteria

- `12 + 3 =` shows `15` with expression `12 + 3 =`.
- `5 ÷ 0 =` shows `Error`.
- `7 + 8 + ` shows `15 +` with the second operator applied to the first result.
- Keyboard input produces the same results as clicking the keys.
- `AC` and `Escape` both reset the calculator to `0`.
- The display text is announced by screen readers after each change.

## 5. Known limitations

- Floating-point arithmetic follows JavaScript number rules, so results such as
  `0.1 + 0.2` may show binary rounding artifacts.
- The expression line is not rebuilt after `+/-` or `%` on a stored operand.
