
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Classes from './pages/Classes';
import Bookings from './pages/Bookings';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Navbar />

      <div id="main-content" tabIndex={-1}>
        <Routes>
          <Route
            path="/"
            element={
              <main>
                <h1>FitBook</h1>
                <p>Find and book your favourite fitness classes.</p>
              </main>
            }
          />

          <Route path="/classes" element={<Classes />} />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/bookings" element={<Bookings />} />
          </Route>
        </Routes>
      </div>
    </>
  );
}

export default App;
