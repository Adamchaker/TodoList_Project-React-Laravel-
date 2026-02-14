import { useState, useEffect } from "react";
import axios from "axios";
import "../Styles/SignUp.css";

export const SignUp = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      alert("Veuillez remplir tous les champs !");
      return;
    }
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/register",
        form,
        { withCredentials: true } 
      );

      localStorage.setItem("token", res.data.token);
      
      alert("✅ Inscription réussie !");
      console.log(res.data);
    } catch (err) {
      console.error("Erreur d’inscription :", err.response || err.message);
      alert("❌ Erreur lors de l’inscription !");
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <form onSubmit={handleSubmit} method="POST">
        <label htmlFor="name">Name:</label><br /><br />
        <input
          id="name"
          placeholder="Name"
          type="text"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        /><br /><br />

        <label htmlFor="email">Email:</label><br /><br />
        <input
          id="email"
          placeholder="Email"
          type="email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        /><br /><br />

        <label htmlFor="password">Password:</label><br /><br />
        <input
          id="password"
          placeholder="Password"
          type="password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        /><br /><br />

        <div style={{ display: "flex", justifyContent: "center" }}>
          <button type="submit">Sign Up</button>
        </div>
      </form>
    </div>
  );
};
