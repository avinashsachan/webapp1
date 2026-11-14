# Spec: Prompt Calculator

- **Page:** `prompt-calculator.html`
- **Behavior:** `prompt-calculator.js`
- **Eyebrow label:** `GNOC / 05`
- **Title:** `GNOC Suite — Prompt Calculator`

## 1. Purpose

Calculate a typed arithmetic expression in one step, similar to entering an expression at a command-line calculator prompt.

## 2. Layout

- A labeled expression input with an example placeholder.
- A Calculate button; submitting with Enter performs the same action.
- A result panel with `aria-live="polite"` for the numeric answer or error.
- A Home link to `index.html`.

## 3. Functional requirements

- Accept decimal and scientific-notation numbers, whitespace, parentheses, unary `+` and `-`, and the operators `+`, `-`/`−`, `*`/`×`, `/`/`÷`, `%` (remainder), and `^` (exponentiation).
- Apply standard arithmetic precedence, with exponentiation right-associative.
- Evaluate using a dedicated parser; do not use `eval`, `Function`, or execute user-provided JavaScript.
- Show a useful error for empty or malformed expressions, unexpected characters, and division or remainder by zero.
- Reject non-finite results. Format valid results with thousands separators and up to 15 significant digits.
- Process expressions only in the browser; do not send input over the network.

## 4. Acceptance criteria

- `2 + 3` returns `5`.
- `2 + 3 * (4 - 1)` returns `11`.
- `2 ^ 3 ^ 2` returns `512`.
- `1 / 0`, malformed input, and empty input show an error in the result panel without an uncaught exception.
- An expression can be submitted with either Enter or the Calculate button.
