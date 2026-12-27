import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="navbar-logo">
        FitBook<span>.</span>
      </Link>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/classes">Classes</Link>
        <Link to="/bookings">My Bookings</Link>
      </nav>

      <Link to="/classes" className="nav-button">
        Get Started
      </Link>
    </header>
  );
}

export default Navbar;