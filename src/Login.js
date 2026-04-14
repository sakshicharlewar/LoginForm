import React, { useState } from "react";
import { motion } from "framer-motion";
import "./Login.css";

function Login() {
  const [user, setUser] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      alert("Login Successful 🚀");
    }, 2000);
  };

  return (
    <div className="container">
      {/* 🔥 ADD THESE BLOBS (IMPORTANT) */}
      <div className="blob"></div>
      <div className="blob"></div>
      <div className="blob"></div>

      {/* LOGIN CARD */}
      <motion.div
        className="login-card"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h2>Welcome Back</h2>

        <form onSubmit={handleSubmit}>
          {/* EMAIL */}
          <div className="input-group">
            <input
              type="email"
              name="email"
              required
              onChange={handleChange}
            />
            <label>Email</label>
          </div>

          {/* PASSWORD */}
          <div className="input-group">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              required
              onChange={handleChange}
            />
            <label>Password</label>

            <span
              className="toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              👁️
            </span>
          </div>

          {/* BUTTON */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="btn"
          >
            {loading ? "Loading..." : "Login"}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}

export default Login;