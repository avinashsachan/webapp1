const amountInput = document.querySelector("#amount-input");
const fromCurrency = document.querySelector("#from-currency");
const toCurrency = document.querySelector("#to-currency");
const convertBtn = document.querySelector("#convert-btn");
const rateInput = document.querySelector("#rate-input");
const liveRateCheckbox = document.querySelector("#live-rate-checkbox");
const rateBaseLabel = document.querySelector("#rate-base");
const rateQuoteLabel = document.querySelector("#rate-quote");
const output = document.querySelector("#conversion-output");
const outputValue = document.querySelector("#output-value");
const outputDetail = document.querySelector("#output-detail");
const copyBtn = document.querySelector("#copy-btn");
const swapBtn = document.querySelector("#swap-btn");

const DEFAULT_RATES = {
  "USD-INR": 83.5,
  "INR-USD": 0.012,
  "USD-EUR": 0.92,
  "EUR-USD": 1.09,
  "USD-GBP": 0.79,
  "GBP-USD": 1.27,
  "USD-JPY": 150.0,
  "JPY-USD": 0.0067,
  "EUR-INR": 90.7,
  "INR-EUR": 0.011,
  "GBP-INR": 105.6,
  "INR-GBP": 0.0095,
  "JPY-INR": 0.56,
  "INR-JPY": 1.79,
  "EUR-GBP": 0.86,
  "GBP-EUR": 1.16,
  "EUR-JPY": 163.0,
  "JPY-EUR": 0.0061,
  "GBP-JPY": 190.0,
  "JPY-GBP": 0.0053,
};
const API_BASE = "https://api.frankfurter.dev";

let liveRate = null;
let lastRateDate = null;
let lastResult = "";
let isFetchingRate = false;

const CURRENCY_SYMBOLS = {
  USD: "$",
  INR: "₹",
  EUR: "€",
  GBP: "£",
  JPY: "¥",
};

const CURRENCY_LOCALES = {
  USD: "en-US",
  INR: "en-IN",
  EUR: "de-DE",
  GBP: "en-GB",
  JPY: "ja-JP",
};

function showResult(value, detail, isError = false) {
  output.classList.toggle("has-error", isError);
  outputValue.textContent = value;
  outputDetail.textContent = detail;
  if (!isError) {
    lastResult = value;
  }
}

function parseAmount() {
  const raw = amountInput.value.trim();
  if (!raw) {
    showResult("Empty input", "Enter an amount to convert.", true);
    return null;
  }
  const amount = Number(raw);
  if (Number.isNaN(amount) || amount < 0) {
    showResult("Invalid amount", "Enter a valid non-negative number.", true);
    return null;
  }
  return amount;
}

function getRateKey(from, to) {
  return `${from}-${to}`;
}

function getDefaultRate(from, to) {
  const key = getRateKey(from, to);
  return DEFAULT_RATES[key] ?? 1;
}

async function fetchLiveRate(from, to) {
  if (isFetchingRate) return liveRate;
  isFetchingRate = true;
  rateInput.placeholder = "Fetching...";
  try {
    const res = await fetch(`${API_BASE}/v2/rate/${from.toLowerCase()}/${to.toLowerCase()}`);
    if (!res.ok) throw new Error("API error");
    const data = await res.json();
    liveRate = data.rate;
    lastRateDate = data.date;
    rateInput.placeholder = liveRate.toFixed(from === "JPY" || to === "JPY" ? 4 : 2);
    return liveRate;
  } catch (err) {
    showResult("Rate fetch failed", "Using fallback rate. " + err.message, true);
    return getDefaultRate(from, to);
  } finally {
    isFetchingRate = false;
  }
}

function getRate() {
  const raw = rateInput.value.trim();
  const from = fromCurrency.value;
  const to = toCurrency.value;

  if (liveRateCheckbox.checked) {
    if (liveRate === null) {
      fetchLiveRate(from, to);
    }
    return liveRate !== null ? liveRate : getDefaultRate(from, to);
  }
  const rate = Number(raw);
  if (!raw || Number.isNaN(rate) || rate <= 0) {
    showResult("Invalid rate", "Enter a valid rate greater than zero.", true);
    return null;
  }
  return rate;
}

function formatAmount(value, currency) {
  const locale = CURRENCY_LOCALES[currency] || "en-US";
  const isJPY = currency === "JPY";
  return Number.isInteger(value) || isJPY
    ? value.toLocaleString(locale, { maximumFractionDigits: isJPY ? 0 : 2 })
    : value.toLocaleString(locale, { maximumFractionDigits: 2 });
}

function getSymbol(currency) {
  return CURRENCY_SYMBOLS[currency] || currency;
}

function updateRateLabels() {
  rateBaseLabel.textContent = fromCurrency.value;
  rateQuoteLabel.textContent = toCurrency.value;
}

async function handleConvert() {
  const amount = parseAmount();
  if (amount === null) {
    return;
  }

  const from = fromCurrency.value;
  const to = toCurrency.value;
  const rate = getRate();
  if (rate === null) {
    return;
  }

  try {
    const result = amount * rate;
    const detail = `${getSymbol(from)}${formatAmount(amount, from)} = ${getSymbol(to)}${formatAmount(result, to)} at an exchange rate of 1 ${from} = ${formatAmount(rate, to)} ${to}${lastRateDate ? ` (${lastRateDate})` : ""}.`;
    showResult(`${getSymbol(to)}${formatAmount(result, to)}`, detail);
  } catch (err) {
    showResult("Conversion error", err.message || "Failed to convert.", true);
  }
}

async function handleCopy() {
  if (!lastResult) {
    return;
  }

  try {
    await navigator.clipboard.writeText(lastResult);
    const originalText = copyBtn.textContent;
    copyBtn.textContent = "Copied!";
    setTimeout(() => {
      copyBtn.textContent = originalText;
    }, 1500);
  } catch {
    const tempInput = document.createElement("textarea");
    tempInput.value = lastResult;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand("copy");
    document.body.removeChild(tempInput);
    const originalText = copyBtn.textContent;
    copyBtn.textContent = "Copied!";
    setTimeout(() => {
      copyBtn.textContent = originalText;
    }, 1500);
  }
}

function handleSwap() {
  const tempFrom = fromCurrency.value;
  const tempTo = toCurrency.value;
  fromCurrency.value = tempTo;
  toCurrency.value = tempFrom;
  liveRate = null;
  lastRateDate = null;
  updateRateLabels();
}

convertBtn.addEventListener("click", handleConvert);
swapBtn.addEventListener("click", handleSwap);

fromCurrency.addEventListener("change", () => {
  if (fromCurrency.value === toCurrency.value) {
    toCurrency.value = fromCurrency.value === "USD" ? "INR" : "USD";
  }
  liveRate = null;
  lastRateDate = null;
  updateRateLabels();
});

toCurrency.addEventListener("change", () => {
  if (toCurrency.value === fromCurrency.value) {
    fromCurrency.value = toCurrency.value === "USD" ? "INR" : "USD";
  }
  liveRate = null;
  lastRateDate = null;
  updateRateLabels();
});

liveRateCheckbox.addEventListener("change", async () => {
  rateInput.disabled = liveRateCheckbox.checked;
  if (liveRateCheckbox.checked && liveRate === null) {
    await fetchLiveRate(fromCurrency.value, toCurrency.value);
  }
});

copyBtn.addEventListener("click", handleCopy);

// Pre-fetch live rate on load for default USD/INR
fetchLiveRate("USD", "INR");
