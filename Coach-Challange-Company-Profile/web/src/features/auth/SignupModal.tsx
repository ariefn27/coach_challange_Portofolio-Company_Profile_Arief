import { useState } from "react";
import { registerUser } from "../../services/auth.service";
import "../../styles/signup.css";

type Props = {
  onClose: () => void;
  openLogin: () => void;
};

const SignupModal = ({ onClose, openLogin }: Props) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      await registerUser(email, password, name);

      alert("Signup successful!");

      onClose();
      openLogin();
    } catch (error) {
      alert("Signup failed");
    }
  };
  return (
    <div className="auth-overlay">
      <button className="auth-close" onClick={onClose}>
        ✕
      </button>

      <div className="container">
        <div className="form_area">
          <p className="title">SIGN UP</p>

          <div className="form_group">
            <label className="sub_title">Name</label>
            <input
              className="form_style"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form_group">
            <label className="sub_title">Email</label>
            <input
              className="form_style"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form_group">
            <label className="sub_title">Password</label>
            <input
              type="password"
              className="form_style"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="btn" onClick={handleSignup}>
            SIGN UP
          </button>

          <p>
            Have an account?{" "}
            <span className="link" onClick={openLogin}>
              Login Here!
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupModal;
