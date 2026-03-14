import React, { useState } from "react";

function Signup({ setPage }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    const user = { email, password };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Signup Successful");

    setPage("login");
  };

  return (
    <div>

      <h2>Signup</h2>

      <form onSubmit={handleSignup}>

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Signup</button>

      </form>

    </div>
  );
}

export default Signup;