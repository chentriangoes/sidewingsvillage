import React, { useState } from "react";
import "./TokenAuth.css";

const TokenAuth = () => {
  const [inputToken, setInputToken] = useState("");
  const [accessGranted, setAccessGranted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Replace this with the actual token stored in your environment/config
  const validToken = process.env.REACT_APP_AUTH_TOKEN || "sample-secure-token";

  const handleTokenSubmit = (e) => {
    e.preventDefault();
    if (inputToken === validToken) {
      setAccessGranted(true);
      setErrorMessage("");
    } else {
      setErrorMessage("Invalid token. Please try again.");
    }
  };

  if (accessGranted) {
    return (
      <div className="auth-success">
        <h1>Welcome to the protected page!</h1>
        <p>You have successfully authenticated.</p>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <h1>Enter Token</h1>
      <form onSubmit={handleTokenSubmit} className="auth-form">
        <input
          type="text"
          placeholder="Enter your token"
          value={inputToken}
          onChange={(e) => setInputToken(e.target.value)}
          className="token-input"
        />
        <button type="submit" className="submit-btn">
          Submit
        </button>
      </form>
      {errorMessage && <p className="error-message">{errorMessage}</p>}
    </div>
  );
};

export default TokenAuth;
