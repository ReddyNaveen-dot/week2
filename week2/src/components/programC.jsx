import React, { useState } from "react";

function PC() {
  const [message, setMessage] = useState("Welcome, Student!");

  const handleClick = () => {
    setMessage("🎉 Great! You clicked the button!");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <div style={styles.icon}>👋</div>

        <h1 style={styles.title}>Welcome Message</h1>

        <p style={styles.subtitle}>
          React Button Event Example
        </p>

        <div style={styles.messageBox}>
          <h2>{message}</h2>
        </div>

        <button style={styles.button} onClick={handleClick}>
          Click Me 🚀
        </button>

        <p style={styles.footer}>
          Click the button to change the message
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
    background: "linear-gradient(135deg, #ff758c, #ff7eb3)",
    fontFamily: "Arial, sans-serif",
  },

  card: {
    width: "380px",
    padding: "40px",
    textAlign: "center",
    backgroundColor: "white",
    borderRadius: "22px",
    boxShadow: "0 15px 40px rgba(0, 0, 0, 0.2)",
  },

  icon: {
    fontSize: "55px",
    marginBottom: "10px",
  },

  title: {
    color: "#222",
    margin: "5px 0",
  },

  subtitle: {
    color: "#777",
    fontSize: "14px",
    marginBottom: "25px",
  },

  messageBox: {
    backgroundColor: "#fff0f3",
    padding: "20px",
    borderRadius: "15px",
    marginBottom: "25px",
    color: "#e83e6f",
  },

  button: {
    padding: "14px 30px",
    border: "none",
    borderRadius: "30px",
    backgroundColor: "#e83e6f",
    color: "white",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  footer: {
    marginTop: "25px",
    color: "#999",
    fontSize: "13px",
  },
};

export default PC;
