import React from "react";

function Navbar({ setPage, logout }) {

  return (
    <div className="navbar">

      <button onClick={() => setPage("notes")}>Notes</button>

      <button onClick={() => setPage("profile")}>Profile</button>

      <button onClick={logout}>Logout</button>

    </div>
  );
}

export default Navbar;