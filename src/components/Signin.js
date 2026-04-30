import { useState } from "react";
import { Link } from "react-router-dom";
import "./Auth.css";


function Signin() {
  const [form, setForm] = useState({});
  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.email || !form.password) {
      setMsg("Please fill all fields");
    } else {
      setMsg("Login successful (demo UI)");
    }
  };

  return (
    <div className="login-bg">
      <div className="card">
        <h2>Login</h2>
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} />
        <button onClick={handleSubmit}>Login</button>
        <p>{msg}</p>
        <p>Don't have account? <Link to="/signup">Signup</Link></p>
      </div>
    </div>
  );
}

export default Signin;