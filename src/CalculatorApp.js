import React, { useState } from "react";
import "./CalculatorApp.css";

const CalculatorApp = () => {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

  const handleButtonClick = (value) => {
    setExpression(expression + value);
  };

  const handleClear = () => {
    setExpression("");
    setResult("");
  };

  const handleEqual = () => {
    if (expression.trim() === "") {
      setResult("Error");
      return;
    }

    const last = expression[expression.length - 1];
    if (["+", "-", "*", "/"].includes(last)) {
      setResult("Error");
      return;
    }

    try {
      const evalResult = Function("return " + expression)();
      if (evalResult === Infinity) setResult("Infinity");
      else if (Number.isNaN(evalResult)) setResult("NaN");
      else setResult(evalResult.toString());
    } catch {
      setResult("Error");
    }
  };

  return (
    <div className="calculatorcenter">
      <h1>React Calculator</h1>

      {/* input box shows the typed expression */}
  <input type="text" value={expression} readOnly />


      {/* result shows below input */}
      <div className="result">{result}</div>

      {/* 16 buttons */}
      <button onClick={() => handleButtonClick("7")}>7</button>
      <button onClick={() => handleButtonClick("8")}>8</button>
      <button onClick={() => handleButtonClick("9")}>9</button>
      <button onClick={() => handleButtonClick("+")}>+</button>

      <button onClick={() => handleButtonClick("4")}>4</button>
      <button onClick={() => handleButtonClick("5")}>5</button>
      <button onClick={() => handleButtonClick("6")}>6</button>
      <button onClick={() => handleButtonClick("-")}>-</button>

      <button onClick={() => handleButtonClick("1")}>1</button>
      <button onClick={() => handleButtonClick("2")}>2</button>
      <button onClick={() => handleButtonClick("3")}>3</button>
      <button onClick={() => handleButtonClick("*")}>*</button>

      <button onClick={handleClear}>C</button>
      <button onClick={() => handleButtonClick("0")}>0</button>
      <button onClick={handleEqual}>=</button>
      <button onClick={() => handleButtonClick("/")}>/</button>
    </div>
  );
};

export default CalculatorApp;
