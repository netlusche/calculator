window.onload = function() {
  forclear();
};

function getOutputElement() {
  return document.getElementById("output");
}

function getStatusElement() {
  return document.getElementById("display-status");
}

function setDisplay(value, state) {
  const output = getOutputElement();
  output.textContent = value;
  output.classList.remove("is-error", "is-success");

  if (state) {
    output.classList.add(state);
  }
}

function setStatus(message) {
  const status = getStatusElement();

  if (status) {
    status.textContent = message;
  }
}

function getDisplayValue() {
  return getOutputElement().textContent.trim();
}

// Funktionsaufrufe über Tastatureingabe
document.onkeydown = function(event) {
  if (event.key === "Escape" || event.key === "c" || event.key === "C") {
    forclear();
  }

  if (event.key === "Backspace") {
    deleteLastCharacter();
    event.preventDefault();
  }

  if (event.key === "#") switchSign();
  if (event.key === "%") perc();
  if (event.key === "/") fordisplay("/");
  if (event.key === "*") fordisplay("*");
  if (event.key === "x") fordisplay("*");
  if (event.key === "+") fordisplay("+");
  if (event.key === "-") fordisplay("-");
  if (event.key === "=") solve();
  if (event.key === "Enter") {
    solve();
    event.preventDefault();
  }
  if (event.key === "1") fordisplay("1");
  if (event.key === "2") fordisplay("2");
  if (event.key === "3") fordisplay("3");
  if (event.key === "4") fordisplay("4");
  if (event.key === "5") fordisplay("5");
  if (event.key === "6") fordisplay("6");
  if (event.key === "7") fordisplay("7");
  if (event.key === "8") fordisplay("8");
  if (event.key === "9") fordisplay("9");
  if (event.key === "0") fordisplay("0");
  if (event.key === ".") fordisplay(".");
  if (event.key === ",") fordisplay(".");
  if (event.key === "(") fordisplay("(");
  if (event.key === ")") fordisplay(")");
};

// Taschenrechner und Display zurück auf 0 setzen
function forclear() {
  setDisplay("0");
  setStatus("Ready");
}

// Führende 0 im Display verschwinden lassen falls nötig
function removeZero() {
  let value = getDisplayValue();

  if (value === "0") {
    value = "";
    setDisplay(value);
  }
}

function resetIfSpecialDisplay() {
  const value = getDisplayValue();

  if (value === "Error") {
    setDisplay("0");
  }
}

function setResult(value, statusMessage) {
  if (!Number.isFinite(value)) {
    setDisplay("Error", "is-error");
    setStatus("Invalid result");
    return;
  }

  setDisplay(String(value), "is-success");
  setStatus(statusMessage);
}

// Prozentwert als Faktor ausgeben, z.B. 8% also 0.08
function perc() {
  const value = Number(getDisplayValue());
  setResult(value / 100, "Converted to percent");
}

// Bruch ausgeben für 1/x
function divx() {
  const value = Number(getDisplayValue());
  setResult(1 / value, "Reciprocal calculated");
}

// Quadratwurzel einer Zahl zurückgeben
function sqrt() {
  const value = Number(getDisplayValue());
  setResult(Math.sqrt(value), "Square root calculated");
}

// Exponentialfunktion für Zweierpotenz ausgeben, z.B. 5 * 5
function exp2() {
  const value = Number(getDisplayValue());
  setResult(value * value, "Squared");
}

// Exponentialfunktion für Dreierpotenz ausgeben, z.B. 5 * 5 * 5
function exp3() {
  const value = Number(getDisplayValue());
  setResult(value * value * value, "Cubed");
}

// Pi ausgeben
function pi() {
  setResult(Math.PI, "Constant inserted");
}

// Den Logarithmuswert zurückgeben
function log() {
  const value = Number(getDisplayValue());
  setResult(Math.log(value), "Natural logarithm calculated");
}

// Den Sinuswert zurückgeben
function sin() {
  const value = Number(getDisplayValue());
  setResult(Math.sin(value), "Sine calculated");
}

// Den Cosinuswert zurückgeben
function cos() {
  const value = Number(getDisplayValue());
  setResult(Math.cos(value), "Cosine calculated");
}

// Den Tangenswert zurückgeben
function tan() {
  const value = Number(getDisplayValue());
  setResult(Math.tan(value), "Tangent calculated");
}

// Einen per Button oder Tastatur übergebenen Wert oder Operator im Display des Taschenrechners anzeigen
function fordisplay(value) {
  resetIfSpecialDisplay();
  removeZero();
  const nextValue = getDisplayValue() + value;
  setDisplay(nextValue);
  setStatus("Building expression");
}

// Vorzeichen wechseln, damit sowohl mit positiven, als auch mit negativen Zahlen gerechnet werden kann.
function switchSign() {
  const value = getDisplayValue();

  if (value === "0" || value === "") {
    setDisplay("-0");
    setStatus("Negative sign applied");
    return;
  }

  if (value[0] === "-") {
    setDisplay(value.slice(1));
  } else {
    setDisplay("-" + value);
  }

  setStatus("Sign switched");
}

function deleteLastCharacter() {
  const value = getDisplayValue();

  if (!value || value === "0" || value === "Error") {
    forclear();
    return;
  }

  const nextValue = value.slice(0, -1);
  setDisplay(nextValue || "0");
  setStatus("Removed last character");
}

// Zurückliefern der im Display angezeigten Rechenoperation
function solve() {
  removeZero();
  const equation = getDisplayValue();

  try {
    const solved = eval(equation);

    if (!Number.isFinite(solved)) {
      throw new Error("Invalid result");
    }

    setDisplay(String(solved), "is-success");
    setStatus("Result calculated");
  } catch (error) {
    setDisplay("Error", "is-error");
    setStatus("Expression could not be evaluated");
  }
}
