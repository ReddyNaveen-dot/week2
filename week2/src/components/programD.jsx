import React, { useState } from "react";

function PD() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <div style={styles.icon}>
          {loggedIn ? "🔓" : "🔒"}
        </div>

        <h1 style={styles.title}>Student Portal</h1>

        <p style={styles.subtitle}>
          Conditional Rendering Example
        </p>

        {loggedIn ? (
          <div style={styles.successBox}>
            <div style={styles.status}>● ONLINE</div>
            <h2>Welcome, Student! 👋</h2>
            <p>You are successfully logged in.</p>
          </div>
        ) : (
          <div style={styles.loginBox}>
            <div style={styles.statusOffline}>● OFFLINE</div>
            <h2>Please Login</h2>
            <p>You need to login to access your portal.</p>
          </div>
        )}

        <button
          style={loggedIn ? styles.logoutButton : styles.loginButton}
          onClick={() => setLoggedIn(!loggedIn)}
        >
          {loggedIn ? "Logout" : "Login"}
        </button>

        <p style={styles.footer}>
          React useState + Conditional Rendering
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
    background: "linear-gradient(135deg, #4facfe, #00f2fe)",
    fontFamily: "Arial, sans-serif",
  },

  card: {
    width: "380px",
    padding: "40px",
    textAlign: "center",
    backgroundColor: "#ffffff",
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

  successBox: {
    backgroundColor: "#e8fff1",
    padding: "20px",
    borderRadius: "15px",
    color: "#159447",
    marginBottom: "25px",
  },

  loginBox: {
    backgroundColor: "#fff4e5",
    padding: "20px",
    borderRadius: "15px",
    color: "#d97706",
    marginBottom: "25px",
  },

  status: {
    color: "#16a34a",
    fontSize: "12px",
    fontWeight: "bold",
    marginBottom: "10px",
  },

  statusOffline: {
    color: "#f97316",
    fontSize: "12px",
    fontWeight: "bold",
    marginBottom: "10px",
  },

  loginButton: {
    width: "100%",
    padding: "14px",
    border: "none",
    borderRadius: "30px",
    backgroundColor: "#2563eb",
    color: "white",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  logoutButton: {
    width: "100%",
    padding: "14px",
    border: "none",
    borderRadius: "30px",
    backgroundColor: "#ef4444",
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

export default PD;
