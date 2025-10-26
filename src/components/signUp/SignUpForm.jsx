import React, { useState } from "react";
import PasswordInput from "./PasswordInput";
function SignUpForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Username: ${username}\nPassword: ${password}`);
  };
  return (
    <form onSubmit={handleSubmit} className="signup-form">
      <label>Username:</label>
      <input
        type="text"
        placeholder="Enter your username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />
      <PasswordInput password={password} setPassword={setPassword} />
      <button type="submit">Create Account</button>
    </form>
  );
}

export default SignUpForm;