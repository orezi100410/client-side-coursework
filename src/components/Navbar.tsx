
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

function Navbar() {
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <Link to="/" className="navbar-logo" aria-label="FitBook home">
        FitBook<span>.</span>
      </Link>

      <nav className="nav-links" aria-label="Main navigation">
        <Link to="/">Home</Link>
        <Link to="/classes">Classes</Link>
        <Link to="/bookings">My Bookings</Link>
      </nav>

      {token ? (
        <button
          className="nav-button"
          onClick={handleLogout}
          type="button"
        >
          Logout
        </button>
      ) : (
        <div className="nav-links">
          <Link to="/login">Login</Link>
          <Link to="/register" className="nav-button">
            Register
          </Link>
        </div>
      )}
    </header>
  );
}

export default Navbar;
