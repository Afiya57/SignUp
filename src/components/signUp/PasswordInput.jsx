import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
function PasswordInput({ password, setPassword }) {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div>
      <label>Password:</label>
      <div className="password-wrapper">
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <span
          className="eye-icon"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <FaEyeSlash /> : <FaEye />}
        </span>
      </div>
    </div>
  );
}

export default PasswordInput;