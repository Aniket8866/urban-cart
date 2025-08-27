import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser, signupUser } from "../actions"; // Import the actions
import "./LoginPage.css";

export default function LoginPage({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [isLogin, setIsLogin] = useState(true); // Toggle between Login and Signup
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Handle submit for login/signup
  const handleSubmit = (e) => {
    e.preventDefault();
    setError(""); // Reset error state on submit

    if (isLogin) {
      // LOGIN VALIDATION
      if (!email || !password) {
        setError("Email and Password are required.");
        return;
      }

      const users = JSON.parse(localStorage.getItem("users")) || [];
      const user = users.find(
        (user) => user.email === email && user.password === password
      );
      if (user) {
        dispatch(loginUser(user));
        setUser(user);
        navigate("/");
      } else {
        setError("Invalid email or password.");
      }
    } else {
      // SIGNUP VALIDATION
      if (
        !email ||
        !password ||
        !confirmPassword ||
        !firstName ||
        !lastName ||
        !mobileNumber
      ) {
        setError("All fields are required.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }

      const users = JSON.parse(localStorage.getItem("users")) || [];

      // ✅ Check if email already exists
      const existingUser = users.find((u) => u.email === email);
      if (existingUser) {
        setError("User with this email already exists.");
        return;
      }

      const newUser = {
        email,
        password,
        name: `${firstName} ${lastName}`,
        mobile: mobileNumber,
      };

      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));

      dispatch(signupUser(newUser));
      setUser(newUser);
      navigate("/");
    }
  };

  return (
    <div className="login-page">
      <div className="form-container">
        <div className="form-header">
          <button
            className={isLogin ? "active" : ""}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            className={!isLogin ? "active" : ""}
            onClick={() => setIsLogin(false)}
          >
            Signup
          </button>
        </div>

        <h2>{isLogin ? "Login" : "Signup"} Form</h2>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="form">
          {/* EMAIL + PASSWORD always shown */}

          {/* EXTRA FIELDS for signup */}

          {isLogin && (
            <>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </>
          )}

          {!isLogin && (
            <>
              <input
                type="text"
                placeholder="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Last Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Mobile Number"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </>
          )}

          <button type="submit">{isLogin ? "Login" : "Signup"}</button>
        </form>
      </div>
    </div>
  );
}
