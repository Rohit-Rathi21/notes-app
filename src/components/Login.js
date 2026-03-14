import React, { useState } from "react";

function Login({ loginUser, setPage }) {

  const [email, setEmail] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    loginUser(email);
  };

  return (
    <div>

      <h2>Login</h2>

      <form onSubmit={handleLogin}>

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">Login</button>

      </form>

      <p onClick={() => setPage("signup")}>
        Don't have an account? Signup
      </p>

    </div>
  );
}

export default Login;