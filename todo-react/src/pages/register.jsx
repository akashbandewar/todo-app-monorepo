import React from "react";
import { useState } from "react";
import { register } from "../services/authService";
import Button from "../components/Button";

export default function register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const registerUser = () => {
    register(form)
      .then(() => {
        alert("User registered.");
        window.location.href = "/";
      })
      .catch((e) => {
        alert("failed to register the user");
      });
  };

  const redirectToLogin = () => {
    window.location.href('/');
  }

  return (
    <div className="container mt-5 col-md4">
      <Button text="Login if already registered" onClick={redirectToLogin}></Button>
      <h3>Register</h3>
      <input
        type="text"
        className="form-control mb-2"
        placeholder="Name"
        onChange={(e) => {
          setForm({ ...form, name: e.target.value });
        }}
      />
      <input
        type="text"
        className="form-control mb-2"
        placeholder="Email"
        onChange={(e) => {
          setForm({ ...form, name: e.target.value });
        }}
      />
      <input
        type="password"
        className="form-control mb-2"
        placeholder="Password"
        onChange={(e) => {
          setForm({ ...form, name: e.target.value });
        }}
      />
      <Button text="Register" onClick={registerUser}></Button>
    </div>
  );
}
