import React, { useState } from "react";
import axios from "axios";

export default function Register({ setPage }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registerNow = () => {
    axios.post("http://localhost:5000/register", { name, email, password })
      .then(res => {
        if (res.data.status === "success") {
          alert("Registered successfully!");
          setPage("login");
        }
      });
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Register</h2>
      <input placeholder="Name" onChange={e => setName(e.target.value)} /><br/>
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} /><br/>
      <input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} /><br/>
      <button onClick={registerNow}>Register</button>
      <p onClick={() => setPage("login")}>Already have an account?</p>
    </div>
  );
}
