import React, { useState } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Notes from "./components/Notes";
import Profile from "./components/Profile";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {

  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);

  const loginUser = (email) => {
    setUser({ email });
    setPage("notes");
  };

  const logout = () => {
    setUser(null);
    setPage("login");
  };

  return (
    <div>

      {user && <Navbar setPage={setPage} logout={logout} />}

      {page === "login" && <Login loginUser={loginUser} setPage={setPage} />}

      {page === "signup" && <Signup setPage={setPage} />}

      {page === "notes" && <Notes />}

      {page === "profile" && <Profile user={user} />}

    </div>
  );
}

export default App;
