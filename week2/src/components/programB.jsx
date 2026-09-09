import React, { useState } from "react";

function PB() {
  const [marks, setMarks] = useState(0);

  const addMarks = () => {
    setMarks(marks + 10);
  };

  const removeMarks = () => {
    if (marks > 0) {
      setMarks(marks - 10);
    }
  };

  const resetMarks = () => {
    setMarks(0);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <div style={styles.icon}>🎓</div>

        <h1 style={styles.title}>Student Score Tracker</h1>

        <p style={styles.subtitle}>
          Functional Component using useState
        </p>

        <div style={styles.scoreBox}>
          <p style={styles.label}>CURRENT SCORE</p>
          <h2 style={styles.score}>{marks}</h2>
          <p style={styles.marks}>Marks</p>
        </div>

        <div style={styles.buttons}>
          <button style={styles.add} onClick={addMarks}>
            +10 Marks
          </button>

          <button style={styles.remove} onClick={removeMarks}>
            -10 Marks
          </button>
        </div>

        <button style={styles.reset} onClick={resetMarks}>
          Reset Score
        </button>

        <p style={styles.footer}>
          ⚛️ React Functional Component
        </p>

      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #11998e, #38ef7d)",
    fontFamily: "Arial, sans-serif",
  },

  card: {
    width: "380px",
    padding: "35px",
    textAlign: "center",
    backgroundColor: "#ffffff",
    borderRadius: "22px",
    boxShadow: "0 15px 40px rgba(0, 0, 0, 0.2)",
  },

  icon: {
    fontSize: "50px",
  },

  title: {
    color: "#222",
    marginBottom: "8px",
  },

  subtitle: {
    color: "#777",
    fontSize: "14px",
    marginBottom: "25px",
  },

  scoreBox: {
    backgroundColor: "#f1fdf8",
    padding: "20px",
    borderRadius: "15px",
    marginBottom: "20px",
  },

  label: {
    color: "#777",
    fontSize: "12px",
    letterSpacing: "2px",
    margin: "0",
  },

  score: {
    fontSize: "60px",
    color: "#11998e",
    margin: "10px 0 0",
  },

  marks: {
    color: "#777",
    margin: "0",
  },

  buttons: {
    display: "flex",
    gap: "10px",
    justifyContent: "center",
    marginBottom: "15px",
  },

  add: {
    padding: "12px 18px",
    border: "none",
    borderRadius: "10px",
    backgroundColor: "#11998e",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },

  remove: {
    padding: "12px 18px",
    border: "none",
    borderRadius: "10px",
    backgroundColor: "#ff6b6b",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },

  reset: {
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    backgroundColor: "#222",
    color: "white",
    cursor: "pointer",
  },

  footer: {
    marginTop: "25px",
    color: "#999",
    fontSize: "13px",
  },
};

export default PB;
