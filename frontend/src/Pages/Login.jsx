import { useState, useEffect } from 'react';
import { api } from '../APi/api';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../Styles/SignUp.css';
export const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  useEffect(() => {
    axios.get("http://127.0.0.1:8000/sanctum/csrf-cookie", {
      withCredentials: true,
    });
  }, []);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      alert("Veuillez remplir tous les champs");
      return;
    }
    try {
      const res = await api.post("/login", form, {
        withCredentials: true, 
      });
      localStorage.setItem("token", res.data.token);
      navigate('/'); 

    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Erreur de connexion !");
    }
  };
  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <form onSubmit={handleSubmit} method='POST'>
        <label>Email:</label><br /><br />
        <input
          placeholder='Email'
          type="text"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        /><br /><br />

        <label>Password:</label><br /><br />
        <input
          placeholder='Password'
          type="password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        /><br /><br />

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <button type="submit">Connect</button>
        </div>
      </form>
    </div>
  );
};
