
function Navbar() {
  return (
    <header className="navbar">
      <a href="/" className="navbar-logo">
        FitBook<span>.</span>
      </a>

      <nav className="nav-links">
        <a href="/">Home</a>
        <a href="#classes">Classes</a>
        <a href="#bookings">My Bookings</a>
      </nav>

      <a href="#login" className="nav-button">
        Get Started
      </a>
    </header>
  );
}

export default Navbar;
