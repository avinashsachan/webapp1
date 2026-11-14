const form = document.querySelector("#calculator-form");
const expressionInput = document.querySelector("#expression-input");
const output = document.querySelector("#calculation-output");
const resultValue = document.querySelector("#result-value");
const resultDetail = document.querySelector("#result-detail");

function tokenize(source) {
  const tokens = [];
  let position = 0;

  while (position < source.length) {
    if (/\s/.test(source[position])) {
      position += 1;
      continue;
    }

    const remainder = source.slice(position);
    const number = remainder.match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/i);
    if (number) {
      tokens.push({ type: "number", value: Number(number[0]) });
      if (!Number.isFinite(tokens[tokens.length - 1].value)) {
        throw new Error("The number is outside the supported numeric range.");
      }
      position += number[0].length;
      continue;
    }

    const character = source[position];
    const operator = { "−": "-", "×": "*", "÷": "/" }[character] || character;
    if ("+-*/%^()".includes(operator)) {
      tokens.push({ type: operator, value: operator });
      position += 1;
      continue;
    }

    throw new Error(`Unexpected character “${character}”.`);
  }

  return tokens;
}

function evaluate(source) {
  const tokens = tokenize(source);
  let position = 0;
  const peek = () => tokens[position];

  function primary() {
    const token = peek();
    if (token?.type === "number") {
      position += 1;
      return token.value;
    }
    if (token?.type === "(") {
      position += 1;
      const value = additive();
      if (peek()?.type !== ")") throw new Error("Missing closing parenthesis.");
      position += 1;
      return value;
    }
    throw new Error("Expected a number or parenthesized expression.");
  }

  function power() {
    const base = primary();
    if (peek()?.type === "^") {
      position += 1;
      return checked(base ** unary());
    }
    return base;
  }

  function unary() {
    if (peek()?.type === "+") {
      position += 1;
      return unary();
    }
    if (peek()?.type === "-") {
      position += 1;
      return checked(-unary());
    }
    return power();
  }

  function multiplicative() {
    let value = unary();
    while (["*", "/", "%"].includes(peek()?.type)) {
      const operator = tokens[position++].type;
      const right = unary();
      if ((operator === "/" || operator === "%") && right === 0) {
        throw new Error(operator === "/" ? "Cannot divide by zero." : "Cannot take a remainder by zero.");
      }
      if (operator === "*") value *= right;
      else if (operator === "/") value /= right;
      else value %= right;
      value = checked(value);
    }
    return value;
  }

  function additive() {
    let value = multiplicative();
    while (["+", "-"].includes(peek()?.type)) {
      const operator = tokens[position++].type;
      const right = multiplicative();
      value = checked(operator === "+" ? value + right : value - right);
    }
    return value;
  }

  function checked(value) {
    if (!Number.isFinite(value)) throw new Error("The result is outside the supported numeric range.");
    return value;
  }

  if (tokens.length === 0) throw new Error("Enter an expression to calculate.");
  const result = checked(additive());
  if (position < tokens.length) throw new Error("Check the expression syntax.");
  return result;
}

function formatResult(value) {
  return new Intl.NumberFormat("en-US", { maximumSignificantDigits: 15 }).format(value);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  output.classList.remove("has-error");

  try {
    const result = evaluate(expressionInput.value);
    resultValue.textContent = formatResult(result);
    resultDetail.textContent = `${expressionInput.value.trim()} = ${formatResult(result)}`;
  } catch (error) {
    output.classList.add("has-error");
    resultValue.textContent = "Invalid expression";
    resultDetail.textContent = error.message;
  }
});
