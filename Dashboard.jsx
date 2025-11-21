import React from "react";

export default function Dashboard({ setPage, user }) {
  return (
    <div style={{ padding: 20 }}>
      <h2>Welcome, {user.name}</h2>
      <button onClick={() => setPage("quiz")}>Start Quiz</button><br/><br/>
      <button onClick={() => setPage("login")}>Logout</button>
    </div>
  );
}
