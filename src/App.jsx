import React, { useEffect, useState } from "react";
import "./App.css";
import useLocalStorage from "./useLocalStorage";

function App() {
  // counter state (useState)
  const [count, setCount] = useState(0);

  // dark mode state saved in localStorage (custom hook)
  // store in localStorage under key "darkMode"
  const [darkMode, setDarkMode] = useLocalStorage("darkMode", false);

  // run side effects when theme changes
  useEffect(() => {
    // toggle dark mode
    document.body.classList.toggle("dark", !!darkMode);
    document.body.classList.toggle("light", !darkMode);
    console.log("Theme changed!", darkMode);
  }, [darkMode]);

  const toggleTheme = () => setDarkMode((v) => !v); // toggle dark mode
  const inc = () => setCount((n) => n + 1); // update count
  const dec = () => setCount((n) => n - 1);

  return (
    <div className="app">
      <header className="app-header">
        <h1>React Hooks Experiment</h1>
      </header>

      <div className="grid">
        {/* Counter box */}
        <div className="box">
          <h3 style={{ marginBottom: 10 }}>useState</h3>
          <p style={{ margin: "8px 0" }}>
            Counter: <strong>{count}</strong>
          </p>
          <div>
            <button onClick={inc}>Increment</button>
            <button onClick={dec}>Decrement</button>
          </div>
        </div>

        {/* Theme box */}
        <div className="box">
          <h3 style={{ marginBottom: 10 }}>useState + useEffect</h3>
          <p style={{ margin: "8px 0" }}>
            Theme: {darkMode ? "Dark" : "Light"}
          </p>
          <button onClick={toggleTheme}>Toggle Dark Mode</button>
          <small style={{ display: "block", marginTop: 8, color: "#999" }}>
            store in localStorage, logs "Theme changed!" on change
          </small>
        </div>
      </div>
    </div>
  );
}

export default App;
