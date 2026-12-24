
import React from "react";
import { createRoot } from "react-dom/client";

function App() {
  return (
    <div style={{
      background: "#101020",
      color: "white",
      minHeight: "100vh",
      padding: "25px",
      fontFamily: "Arial"
    }}>
      <h1 style={{color:"#e6b84c"}}>
        BDTurk Drama Series
      </h1>

      <p>Welcome to BDTurk</p>

      <h2>Watch Movies & Dramas</h2>

      <div style={{
        background:"#24243b",
        padding:"20px",
        borderRadius:"12px"
      }}>
        <h3>Turkish Drama</h3>
        <p>Enjoy your favourite dramas.</p>
      </div>

      <div style={{
        background:"#24243b",
        padding:"20px",
        borderRadius:"12px",
        marginTop:"15px"
      }}>
        <h3>Monthly Subscription</h3>
        <h2>৳50 / 30 Days</h2>
        <button style={{
          background:"#e6b84c",
          padding:"12px 25px",
          border:0,
          borderRadius:"8px"
        }}>
          Subscribe Now
        </button>
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
