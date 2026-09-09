import React, { Component } from "react";

class PA extends Component {
  constructor() {
    super();

    this.state = {
      count: 0,
    };
  }

  increment = () => {
    this.setState({
      count: this.state.count + 1,
    });
  };

  decrement = () => {
    this.setState({
      count: this.state.count - 1,
    });
  };

  reset = () => {
    this.setState({
      count: 0,
    });
  };

  render() {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={styles.icon}>🔢</div>

          <h1 style={styles.title}>Counter App</h1>

          <p style={styles.subtitle}>
            A simple React class component
          </p>

          <div style={styles.counter}>
            {this.state.count}
          </div>

          <div style={styles.buttons}>
            <button style={styles.decrease} onClick={this.decrement}>
              −
            </button>

            <button style={styles.reset} onClick={this.reset}>
              Reset
            </button>

            <button style={styles.increase} onClick={this.increment}>
              +
            </button>
          </div>

          <p style={styles.footer}>
            Built using React ⚛️
          </p>
        </div>
      </div>
    );
  }
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    fontFamily: "Arial, sans-serif",
  },

  card: {
    width: "350px",
    padding: "40px",
    textAlign: "center",
    backgroundColor: "white",
    borderRadius: "20px",
    boxShadow: "0 15px 40px rgba(0,0,0,0.25)",
  },

  icon: {
    fontSize: "50px",
    marginBottom: "10px",
  },

  title: {
    margin: "5px 0",
    color: "#222",
  },

  subtitle: {
    color: "#777",
    marginBottom: "25px",
  },

  counter: {
    fontSize: "70px",
    fontWeight: "bold",
    color: "#667eea",
    margin: "20px",
  },

  buttons: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px",
  },

  decrease: {
    width: "55px",
    height: "45px",
    border: "none",
    borderRadius: "10px",
    backgroundColor: "#ff5c5c",
    color: "white",
    fontSize: "25px",
    cursor: "pointer",
  },

  increase: {
    width: "55px",
    height: "45px",
    border: "none",
    borderRadius: "10px",
    backgroundColor: "#4caf50",
    color: "white",
    fontSize: "25px",
    cursor: "pointer",
  },

  reset: {
    padding: "12px 20px",
    border: "none",
    borderRadius: "10px",
    backgroundColor: "#333",
    color: "white",
    cursor: "pointer",
  },

  footer: {
    marginTop: "30px",
    color: "#999",
    fontSize: "14px",
  },
};

export default PA;
