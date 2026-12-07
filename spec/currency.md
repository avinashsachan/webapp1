# Spec: Currency Converter

- **Page:** `currency.html`
- **Behavior:** `currency.js`
- **Eyebrow label:** `GNOC / 07`
- **Title:** `GNOC Suite — Currency`
- **Intro:** Convert between Indian Rupees (INR), US Dollars (USD), Euros (EUR), British Pounds (GBP), and Japanese Yen (JPY) using a fixed exchange rate or user-supplied rate from Frankfurter API.

## 1. Purpose

Convert an amount between five major currencies: INR, USD, EUR, GBP, JPY.

## 2. Layout

- **Amount** input (`#amount-input`).
- Action buttons:
  - Choose source currency: **From** dropdown (`#from-currency`)
  - Choose target currency: **To** dropdown (`#to-currency`)
  - **Convert** button (`#convert-btn`)
  - Rate input (`#rate-input`) with a **Fixed** checkbox (`#live-rate-checkbox`)
    labelled "Rate (1 <span id="rate-base">XXX</span> = <span id="rate-quote">YYY</span>)".
  - Swap button (`#swap-btn`) next to the amount header.
  - **Result panel** (`#conversion-output`, `aria-live="polite"`) with a **Copy**
    button (`#copy-btn`), a value (`#output-value`), and a detail line (`#output-detail`).

## 3. Functional requirements

### 3.1 Fetching live rates
The rate is fetched from the Frankfurter API (`https://api.frankfurter.dev/v2/rate/<BASE>/<TO>`) on page load for the selected pair.  Falls back to predefined default rates when fetch fails:
- USD↔INR: 83.5 INR per 1 USD
- USD↔EUR: 0.92 EUR per 1 USD
- etc.  Updated values come from the API; missing/explicit fallbacks apply.

### 3.2 Custom rate
User can enter a custom rate in `#rate-input`.  The field must be > 0.

### 3.3 Formatting
Values use locale-specific formatting:
- USD: `$<value>` (en-US)
- INR: `₹<value>` (en-IN)
- EUR: `€<value>` (de-DE)
- GBP: `£<value>` (en-GB)
- JPY: `¥<value>` (ja-JP)

Whole numbers use no decimals; fractional amounts follow the target locale precision.

### 3.4 Copy & Swap
- **Copy** copies last successful result to clipboard ("Copied!"). Failed results are not copied.
- **Swap** toggles the direction of amounts/currencies for the next conversion.

## 4. Acceptance criteria
- Default USD→INR rate fetches fresh live rate via API; without any selection shows fallback 83.5.
- With default USD→INR, converting **1 USD** gives **₹83.50**.
- Selecting EUR as 'From' and JPY as 'To' converts units accordingly using the fetched rate.
- Empty amount → "Empty input", non-numeric/n-negative → "Invalid amount".
- Invalid (missing or ≤0) rate → "Invalid rate".
- Copy shows `Copied!`.
- Live rate refreshes when "Fresh from API" checkbox is checked.

## 5. Notes
- Supports all pairs listed by default: USD↔INR, INR↔USD, USD↔EUR, EUR↔USD, USD↔GBP, GBP↔USD, USD↔JPY, JPY↔USD, plus reciprocal directions.
- No build step or network at runtime aside from user-triggered API fetches only while rate checkbox enabled.
- Docker served files unchanged; new assets (`currency.html`, `currency.js`) added to COPY list.
