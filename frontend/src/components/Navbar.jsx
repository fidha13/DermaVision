import "../styles/Navbar.css";
function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">DermaVision</div>

      <ul className="nav-links">
        <li>Home</li>
        <li>Diseases</li>
        <li>About</li>
        <li>Contact</li>
      </ul>

      <button className="login-btn">
        Get Started
      </button>
    </nav>
  );
}

export default Navbar;