# Spec: Unix Time Converter

- **Page:** `timestamp.html`
- **Behavior:** `timestamp.js`
- **Eyebrow label:** `GNOC / 02`
- **Title:** `GNOC Suite — Unix Time`
- **Heading:** `Unix time`
- **Intro:** "Convert Unix timestamps and local date-time values in either direction."

## 1. Purpose

Convert between Unix epoch timestamps and human-readable local date and time, in
either direction.

## 2. Layout

- **Timestamp field** (`#timestamp-input`, text, `inputmode="decimal"`) with a
  **Now** button (`#now-button`) that fills in the current time in seconds.
- **Timestamp → Date time** button (`#to-date-button`).
- **Date and time field** (`#date-input`, `datetime-local`, `step="1"`, so seconds are editable).
- **Date time → Timestamp** button (`#to-timestamp-button`).
- **Result panel** (`#conversion-output`, `aria-live="polite"`) with:
  - a label `Result`,
  - a value (`#output-value`), initially `Ready to convert`,
  - a detail line (`#output-detail`), initially `Timestamp values support seconds and milliseconds.`
- Footer: "Local timezone" and a link to `index.html`.

## 3. Functional requirements

### 3.1 Timestamp → Date time

- Input is trimmed and parsed as a number. Empty or non-numeric input shows the
  error `Invalid timestamp` with the detail `Enter a number in seconds or milliseconds.`
- Unit detection: if the absolute value is **≥ 1e11** it is treated as
  milliseconds. Otherwise it is treated as seconds.
- The result value is the date and time formatted with the browser's
  `toLocaleString()` in the local timezone.
- The detail line shows the number of whole seconds since 1 January 1970.
- The date field is updated to the same moment, so the user can see and adjust it.
- Dates outside the range JavaScript can represent show `Invalid timestamp` with
  the detail `The value is outside the supported date range.`

### 3.2 Date time → Timestamp

- An empty date field shows the error `Select a date` with the detail
  `Choose a date and time to convert.`
- The value is interpreted in the local timezone and converted to whole seconds
  (rounded down, using `Math.floor`).
- The timestamp field is updated with the result, and the result value shows the
  timestamp in seconds.

### 3.3 Now

- Fills the timestamp field with the current time in whole seconds and runs the
  Timestamp → Date time conversion.

### 3.4 Keyboard

- `Enter` in the timestamp field runs Timestamp → Date time.
- `Enter` in the date field runs Date time → Timestamp.

## 4. Acceptance criteria

- `1722506400` converts to a readable local date and the detail `1722506400 seconds since 1 January 1970.`
- `1722506400000` (milliseconds) gives the same moment as `1722506400`.
- `abc` shows `Invalid timestamp` in the error style.
- Clearing the date field and pressing its button shows `Select a date`.
- Converting a date to a timestamp and back returns the same date, to the second.
- **Now** shows the current time.

## 5. Notes

- The unit rule (1e11 threshold) means timestamps before about 1973 in
  milliseconds, and very large second values, are interpreted as milliseconds.
  Document this for users if the threshold changes.
- Fractional timestamps are accepted for Timestamp → Date time. The detail line
  rounds them to whole seconds.
