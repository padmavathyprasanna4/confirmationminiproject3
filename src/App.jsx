import React, { useState } from "react";
import Confirmation from "./components/Confirmation";

function App() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("No action yet.");

  const handleDeleteClick = () => {
    setOpen(true);
  };

  const handleConfirm = () => {
    setStatus("✅ Action confirmed! (Example: item deleted)");
    setOpen(false);
  };

  const handleCancel = () => {
    setStatus("❌ Action cancelled.");
    setOpen(false);
  };

  return (
    <div style={{ padding: "60px", textAlign: "center" }}>
      <h1>Mini Project 3: Confirmation Dialog</h1>

      <button onClick={handleDeleteClick}>
        Delete Item
      </button>

      <p style={{ marginTop: "20px" }}>{status}</p>

      <Confirmation
        isOpen={open}
        title="Confirm Action"
        message="Are you sure you want to proceed?"
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </div>
  );
}

export default App;
