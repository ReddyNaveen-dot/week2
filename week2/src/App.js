import React, { useState } from "react";
import "./App.css";

import ProgramA from "./components/programA";
import ProgramB from "./components/programB";
import ProgramC from "./components/programC";
import ProgramD from "./components/programD";
import ProgramE from "./components/programE";

function App() {
  const [program, setProgram] = useState("A");

  const programs = {
    A: <ProgramA />,
    B: <ProgramB />,
    C: <ProgramC />,
    D: <ProgramD />,
    E: <ProgramE />,
  };

  return (
    <div className="app">

      {/* Header */}
      <header className="header">
        <div className="logo">
          ⚛️
        </div>

        <div>
          <h1>React Lab</h1>
          <p>Interactive React JS Programs</p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <h2>Welcome to React Lab 🚀</h2>

        <p>
          Explore different React concepts through simple interactive programs.
        </p>
      </section>

      {/* Program Navigation */}
      <div className="program-section">

        <h2>Select a Program</h2>

        <div className="button-container">

          <button
            className={program === "A" ? "active" : ""}
            onClick={() => setProgram("A")}
          >
            🔢 Program A
          </button>

          <button
            className={program === "B" ? "active" : ""}
            onClick={() => setProgram("B")}
          >
            🎓 Program B
          </button>

          <button
            className={program === "C" ? "active" : ""}
            onClick={() => setProgram("C")}
          >
            👋 Program C
          </button>

          <button
            className={program === "D" ? "active" : ""}
            onClick={() => setProgram("D")}
          >
            🔐 Program D
          </button>

          <button
            className={program === "E" ? "active" : ""}
            onClick={() => setProgram("E")}
          >
            ⚛️ Program E
          </button>

        </div>

      </div>

      {/* Program Display */}
      <main className="output">
        {programs[program]}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>⚛️ React Lab Programs</p>
        <p>Learn • Practice • Build</p>
      </footer>

    </div>
  );
}

export default App;
