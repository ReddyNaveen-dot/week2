import React from "react";

function PE() {
  const message = "Welcome to React JS";
  const course = "React Basics";
  const college = "SVPCET";

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <div style={styles.logo}>⚛️</div>

        <h1 style={styles.title}>React Learning Hub</h1>

        <p style={styles.subtitle}>
          String Literals in React
        </p>

        <div style={styles.welcome}>
          <h2>{message} 👋</h2>
        </div>

        <div style={styles.infoContainer}>

          <div style={styles.infoBox}>
            <span style={styles.icon}>📚</span>
            <div>
              <p style={styles.label}>COURSE</p>
              <h3 style={styles.value}>{course}</h3>
            </div>
          </div>

          <div style={styles.infoBox}>
            <span style={styles.icon}>🎓</span>
            <div>
              <p style={styles.label}>COLLEGE</p>
              <h3 style={styles.value}>{college}</h3>
            </div>
          </div>

        </div>

        <div style={styles.footer}>
          <span>⚛️</span>
          <span>Learn React • Build Projects • Grow</span>
        </div>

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
    background: "linear-gradient(135deg, #141e30, #243b55)",
    fontFamily: "Arial, sans-serif",
    padding: "20px",
  },

  card: {
    width: "420px",
    padding: "40px",
    backgroundColor: "#ffffff",
    borderRadius: "24px",
    textAlign: "center",
    boxShadow: "0 20px 50px rgba(0, 0, 0, 0.3)",
  },

  logo: {
    width: "75px",
    height: "75px",
    lineHeight: "75px",
    margin: "0 auto 15px",
    borderRadius: "50%",
    backgroundColor: "#61dafb",
    fontSize: "40px",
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

  welcome: {
    backgroundColor: "#eefaff",
    padding: "18px",
    borderRadius: "15px",
    marginBottom: "20px",
    color: "#087ea4",
  },

  infoContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  infoBox: {
    display: "flex",
    alignItems: "center",
    textAlign: "left",
    padding: "15px",
    backgroundColor: "#f7f7f7",
    borderRadius: "12px",
  },

  icon: {
    fontSize: "30px",
    marginRight: "15px",
  },

  label: {
    margin: "0",
    fontSize: "11px",
    color: "#999",
    letterSpacing: "1px",
  },

  value: {
    margin: "4px 0 0",
    color: "#333",
  },

  footer: {
    display: "flex",
    justifyContent: "center",
    gap: "8px",
    marginTop: "25px",
    color: "#999",
    fontSize: "12px",
  },
};

export default PE;
