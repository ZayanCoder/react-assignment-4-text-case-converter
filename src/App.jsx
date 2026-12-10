
import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [textCase, setTextCase] = useState("");

  const handleChange = (event) => {
    const inputValue = event.target.value;
    setText(inputValue);
  };

  return (
    <div className="container">
      <h1>Text Case Converter</h1>

      <input
        type="text"
        placeholder="Enter your text here..."
        value={text}
        onChange={handleChange}
      />

      <div className="buttons">
        <button onClick={() => setTextCase("uppercase")}>
          UPPERCASE
        </button>

        <button onClick={() => setTextCase("lowercase")}>
          lowercase
        </button>
      </div>

      <h3>Result:</h3>

      <p className="result" style={{ textTransform: textCase }}>
        {text}
      </p>
    </div>
  );
}

export default App;
