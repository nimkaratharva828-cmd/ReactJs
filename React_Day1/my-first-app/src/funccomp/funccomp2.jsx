import React from "react";

const Funccomp2 = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>About Me</h1>

      <div style={styles.box}>
        <p style={styles.text}>
          Hello! I'm a passionate React developer who enjoys creating dynamic
          and responsive web applications.
        </p>

        <ul style={styles.list}>
          <li>⚡ Skilled in React</li>
          <li>🎨 Love UI/UX Design</li>
          <li>🚀 Learning new technologies</li>
        </ul>

        <button style={styles.button}>Contact Me</button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f7fa",
  },
  heading: {
    marginBottom: "20px",
  },
  box: {
    background: "#fff",
    padding: "25px",
    borderRadius: "10px",
    width: "300px",
    textAlign: "center",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  },
  text: {
    marginBottom: "15px",
  },
  list: {
    listStyle: "none",
    padding: 0,
    marginBottom: "15px",
  },
  button: {
    padding: "10px 15px",
    border: "none",
    background: "#333",
    color: "#fff",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default Funccomp2;