import React, { useState } from "react";

const Funccomp1 = () => {
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to My Page</h1>

      <div style={styles.card}>
        <h2>John Doe</h2>
        <p>Frontend Developer</p>

        <button
          style={styles.button}
          onClick={() => setIsFollowing(!isFollowing)}
        >
          {isFollowing ? "Following ✅" : "Follow"}
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "20px",
    textAlign: "center",
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    width: "250px",
    margin: "auto",
  },
  button: {
    marginTop: "10px",
    padding: "10px",
    cursor: "pointer",
  },
};

export default Funccomp1;