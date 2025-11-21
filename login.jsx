import React, { useState } from "react";
import axios from "axios";

export default function Login({ setPage, setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginNow = () => {
    axios.post("http://localhost:5000/login", { email, password })
      .then(res => {
        if (res.data.status === "success") {
          setUser(res.data.user);
          setPage("dashboard");
        } else {
          alert(res.data.message);
        }
      });
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Login</h2>
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} /><br/>
      <input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} /><br/>
      <button onClick={loginNow}>Login</button>
      <p onClick={() => setPage("register")} style={{ cursor: "pointer" }}>Create Account</p>
    </div>
  );
}
