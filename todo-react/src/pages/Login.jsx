import { useState } from "react";
import { login } from "../services/authService";
import { setUser } from "../utils/auth";
import Button from "../components/Button";

export default Login = ({ history }) => {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleLogin = async () => {
    const res = await login(form);
    setUser(res.data);
    window.location.href = "/.dashboard";
  };

  const goToRegister = () => {
    window.location.href = "./register"
  }

  return (
    
    <div className="container mt-5 col-md-4">
      <Button text="Register if a new user" className="mb-5" onClick={goToRegister}></Button>
      <h3>Login</h3>
      <input
        className="form-control mb-2"
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        className="form-control mb-2"
        placeholder="password"
        type="password"
        onChange={(e) => setForm({ ...form, passowrd: e.target.value })}
      />
      <Button text="Login" onClick={handleLogin}></Button>
    </div>
  );
};
