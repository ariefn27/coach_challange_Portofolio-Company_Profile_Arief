import { Link } from "react-router-dom";
import "../../styles/navbar.css";
import logo from "../../assets/logo/logo.png";
import { useState } from "react";

import LoginModal from "../../features/auth/LoginModal";
import SignupModal from "../../features/auth/SignupModal";

import { isLoggedIn, logoutUser } from "../../services/auth.service";
const Navbar = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  const handleLogout = async () => {
    await logoutUser();
    window.location.reload();
  };

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="navbar-brand">
          <img src={logo} alt="logo" className="navbar-logo-img" />
          <span className="navbar-logo-text">PT. INDO PRIMA BAITYA</span>
        </Link>

        <ul className="navbar-links">
          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/about">About</Link>
          </li>

          <li>
            <Link to="/products">Products</Link>
          </li>

          <li>
            <Link to="/teams">Teams</Link>
          </li>

          <li>
            <Link to="/blog">Blog</Link>
          </li>
        </ul>

        <div className="navbar-auth">
          {isLoggedIn() ? (
            <button className="navbar-login" onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <>
              <button
                className="navbar-login"
                onClick={() => setShowLogin(true)}
              >
                Login
              </button>

              <button
                className="navbar-signup"
                onClick={() => setShowSignup(true)}
              >
                Sign Up
              </button>
            </>
          )}
        </div>
      </nav>

      {/* LOGIN MODAL */}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}

      {/* SIGNUP MODAL */}
      {showSignup && (
        <SignupModal
          onClose={() => setShowSignup(false)}
          openLogin={() => {
            setShowSignup(false);
            setShowLogin(true);
          }}
        />
      )}
    </>
  );
};

export default Navbar;
