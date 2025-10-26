import React, { useState } from "react";
import "./PopUp.css";

function PopUp() {
  const [showPopup, setShowPopup] = useState(false);
  return (
    <div className="popup-container">
      <button className="open-btn" onClick={() => setShowPopup(true)}>
        Open Popup
      </button>
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h2>Hello! </h2>
            <p>This is a popup made using useState.</p>
            <button className="close-btn" onClick={() => setShowPopup(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default PopUp;