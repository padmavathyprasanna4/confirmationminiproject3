import React from "react";

function Confirmation({ isOpen, title, message, onConfirm, onCancel }) {
  if (!isOpen) return null;

  return (
    <div
      style={styles.overlay}
      onClick={onCancel} // click outside closes
    >
      <div
        style={styles.dialog}
        onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
      >
        <h2 style={{ marginTop: 0 }}>{title}</h2>
        <p>{message}</p>

        <div style={styles.actions}>
          <button onClick={onCancel} style={styles.cancelBtn}>
            Cancel
          </button>
          <button onClick={onConfirm} style={styles.confirmBtn}>
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  dialog: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "8px",
    width: "320px",
    textAlign: "center",
  },
  actions: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "20px",
    gap: "10px",
  },
  cancelBtn: {
    flex: 1,
    padding: "10px",
    cursor: "pointer",
  },
  confirmBtn: {
    flex: 1,
    padding: "10px",
    cursor: "pointer",
  },
};

export default Confirmation;
