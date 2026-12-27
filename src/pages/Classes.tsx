import { useEffect, useState } from 'react';
import { getClasses } from '../services/classesService';
import type { FitnessClass } from '../types';
import useBookingStore from '../store/bookingStore';

function Classes() {
  const [classes, setClasses] = useState<FitnessClass[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
const addBooking = useBookingStore((state) => state.addBooking);
const bookings = useBookingStore((state) => state.bookings);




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
    <main>
      <h1>Available Fitness Classes</h1>

      <div className="class-grid">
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
  onClick={() => addBooking(fitnessClass)}
  disabled={bookings.some(
    (booking) => booking.id === fitnessClass.id
  )}
>
  {bookings.some(
    (booking) => booking.id === fitnessClass.id
  )
    ? 'Already Booked'
    : 'Book Class'}
</button>



          </article>
        ))}
      </div>
    </main>
  );
}

export default Classes;