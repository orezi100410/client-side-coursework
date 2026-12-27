
import { useEffect, useState } from 'react';
import { getClasses } from '../services/classesService';
import type { FitnessClass } from '../types';
import useBookingStore from '../store/bookingStore';
import ClassCard from '../components/ClassCard';
import StatusMessage from '../components/StatusMessage';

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
  return (
    <StatusMessage
      message="Loading fitness classes..."
      type="loading"
    />
  );
}

if (error) {
  return <StatusMessage message={error} type="error" />;
}

  return (
    <main>
      <h1>Available Fitness Classes</h1>

      <div className="class-grid">
        {classes.map((fitnessClass) => {
          const alreadyBooked = bookings.some(
            (booking) => booking.id === fitnessClass.id
          );

          return (
            <ClassCard
              key={fitnessClass.id}
              fitnessClass={fitnessClass}
              actionLabel={alreadyBooked ? 'Already Booked' : 'Book Class'}
              onAction={() => addBooking(fitnessClass)}
              disabled={alreadyBooked}
            />
          );
        })}
      </div>
    </main>
  );
}

export default Classes;
