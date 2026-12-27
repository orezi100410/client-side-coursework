import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Classes from './pages/Classes';
import Bookings from './pages/Bookings';
import './App.css';

function App() {
  return (
    <>
      <Navbar />

      <Routes>
  <Route path="/" element={
    <main>
      <h1>FitBook</h1>
      <p>Find and book your favourite fitness classes.</p>
    </main>
  } />

  <Route path="/classes" element={<Classes />} />
  <Route path="/bookings" element={<Bookings />} />
</Routes>
    </>
  );
}

export default App;