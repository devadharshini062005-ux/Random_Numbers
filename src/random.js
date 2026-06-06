import { useState } from "react";

export default function RandomNumberGenerator() {
  const [number, setNumber] = useState(null);
  const [max, setMax] = useState(100);
  const [history, setHistory] = useState([]);

  const generate = () => {
    const n = Math.floor(Math.random() * max) + 1;
    setNumber(n);
    setHistory((prev) => [n, ...prev].slice(0, 5));
  };

  return (
    <div style={styles.wrapper}>
      <h2 style={styles.title}>Random Number Generator</h2>

      <div style={styles.card}>
        {number === null ? (
          <p style={styles.placeholder}>No number generated yet</p>
        ) : (
          <div style={styles.number}>{number}</div>
        )}
      </div>

      <div style={styles.rangeRow}>
        <label style={styles.rangeLabel}>Range: 1 – {max}</label>
        <input
          type="range"
          min="10"
          max="1000"
          step="10"
          value={max}
          onChange={(e) => setMax(Number(e.target.value))}
          style={styles.slider}
        />
      </div>

      <button style={styles.btn} onClick={generate}>
        🎲 Generate Random Number
      </button>

      {history.length > 1 && (
        <div style={styles.historyBox}>
          <p style={styles.historyLabel}>Previous:</p>
          <div style={styles.pills}>
            {history.slice(1).map((n, i) => (
              <span key={i} style={styles.pill}>
                {n}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "24px",
    backgroundColor: "#f5f5f5",
    fontFamily: "'Segoe UI', sans-serif",
  },
  title: {
    fontSize: "24px",
    fontWeight: "600",
    color: "#1a1a1a",
    margin: 0,
  },
  card: {
    width: "220px",
    height: "220px",
    borderRadius: "50%",
    backgroundColor: "#ffffff",
    border: "1px solid #e0e0e0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  number: {
    fontSize: "80px",
    fontWeight: "300",
    color: "#1a1a1a",
    lineHeight: 1,
  },
  placeholder: {
    fontSize: "14px",
    color: "#9e9e9e",
    textAlign: "center",
    maxWidth: "120px",
    lineHeight: "1.6",
    margin: 0,
  },
  rangeRow: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "8px",
  },
  rangeLabel: {
    fontSize: "13px",
    color: "#555",
  },
  slider: {
    width: "200px",
    accentColor: "#1a1a1a",
  },
  btn: {
    cursor: "pointer",
    fontSize: "15px",
    fontFamily: "'Segoe UI', sans-serif",
    fontWeight: "500",
    padding: "14px 36px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#1a1a1a",
    color: "#ffffff",
  },
  historyBox: {
    textAlign: "center",
  },
  historyLabel: {
    fontSize: "12px",
    color: "#9e9e9e",
    marginBottom: "8px",
  },
  pills: {
    display: "flex",
    gap: "8px",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  pill: {
    fontSize: "12px",
    padding: "4px 12px",
    borderRadius: "99px",
    backgroundColor: "#eeeeee",
    color: "#555",
    border: "1px solid #e0e0e0",
  },
};