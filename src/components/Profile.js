import React from "react";

function Profile({ user }) {

  return (
    <div>

      <h2>User Profile</h2>

      <p>Email: {user.email}</p>

      <p>Account Type: Standard</p>

    </div>
  );
}

export default Profile;