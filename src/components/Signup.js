import { useState } from "react";
import { Link } from "react-router-dom";
import "./Auth.css";


function Signup() {
  const [form, setForm] = useState({});
  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.firstName || !form.email || !form.password) {
      setMsg("Please fill all fields");
    } else {
      setMsg("Signup successful (demo UI)");
    }
  };

  
  return (
    <div className="signup-bg">
      <div className="card">
        <h2>Sign Up</h2>
        <input name="firstName" placeholder="First Name" onChange={handleChange} />
        <input name="lastName" placeholder="Last Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} />
        <button onClick={handleSubmit}>Register</button>
        <p>{msg}</p>
        <p>Already have account? <Link to="/">Login</Link></p>
      </div>
    </div>
  );
}

export default Signup;