import { useState } from "react";
import "../../styles/signup.css";
import { loginUser } from "../../services/auth.service";
type Props = {
  onClose: () => void;
};

const LoginModal = ({ onClose }: Props) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please fill email and password");
      return;
    }

    try {
      await loginUser(email, password);

      alert("Login successful!");
      onClose();
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div className="auth-overlay">
      <button className="auth-close" onClick={onClose}>
        ✕
      </button>

      <div className="container">
        <div className="form_area">
          <p className="title">LOGIN</p>

          <div className="form_group">
            <label className="sub_title">Email</label>
            <input
              className="form_style"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form_group">
            <label className="sub_title">Password</label>
            <input
              className="form_style"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="btn" onClick={handleLogin}>
            Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
