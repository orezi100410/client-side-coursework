
import { useEffect, useState } from 'react';
import { getClasses } from './services/classesService';
import type { FitnessClass } from './types';
import './App.css';
import Navbar from './components/Navbar';

function App() {
  const [classes, setClasses] = useState<FitnessClass[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadClasses() {
      try {
        const data = await getClasses();
        setClasses(data);
      } catch {
        setError('Unable to load fitness classes.');
      } finally {
        setLoading(false);
      }
    }

    loadClasses();
  }, []);

  if (loading) {
    return <p>Loading fitness classes...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
  <>
    <Navbar />

    <main>
      <h1>FitBook</h1>
      <p>Find and book your favourite fitness classes.</p>

      <h2 id="classes">Available Fitness Classes</h2>

      {classes.map((fitnessClass) => (
        <article className="class-card" key={fitnessClass.id}>
          <h3>{fitnessClass.name}</h3>
          <p>{fitnessClass.description}</p>
          <p>Trainer: {fitnessClass.trainer}</p>
          <p>Duration: {fitnessClass.duration} minutes</p>
          <p>Difficulty: {fitnessClass.difficulty}</p>
          <p>
            Available spaces:{' '}
            {fitnessClass.capacity - fitnessClass.bookedCount}
          </p>
          <button
  className="book-button"
  disabled={fitnessClass.capacity - fitnessClass.bookedCount <= 0}
>
  {fitnessClass.capacity - fitnessClass.bookedCount <= 0
    ? 'Fully Booked'
    : 'Book This Class'}
</button>
        </article>
      ))}
        </main>
  </>
);
}

export default App;
