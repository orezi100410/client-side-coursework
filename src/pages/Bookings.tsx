
import { useEffect, useState } from 'react';
import useBookingStore from '../store/bookingStore';
import { getClasses } from '../services/classesService';
import type { FitnessClass } from '../types';

function Bookings() {
  const bookings = useBookingStore((state) => state.bookings);
  const removeBooking = useBookingStore((state) => state.removeBooking);
  const updateBooking = useBookingStore((state) => state.updateBooking);

  const [classes, setClasses] = useState<FitnessClass[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [selectedClassId, setSelectedClassId] = useState<number | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadClasses() {
      try {
        const data = await getClasses();
        setClasses(data);
      } catch {
        setError('Unable to load available classes for editing.');
      }
    }

    loadClasses();
  }, []);

  const handleEdit = (fitnessClass: FitnessClass) => {
    setEditingId(fitnessClass.id);
    setSelectedClassId(fitnessClass.id);
    setError('');
  };

  const handleSave = (bookingId: number) => {
    const selectedClass = classes.find(
      (fitnessClass) => fitnessClass.id === selectedClassId
    );

    if (!selectedClass) {
      setError('Please select a fitness class.');
      return;
    }

    const alreadyBooked = bookings.some(
      (booking) =>
        booking.id === selectedClass.id && booking.id !== bookingId
    );

    if (alreadyBooked) {
      setError('You have already booked this class.');
      return;
    }

    if (selectedClass.bookedCount >= selectedClass.capacity) {
      setError('Sorry, this class is fully booked.');
      return;
    }

    updateBooking(bookingId, selectedClass);
    setEditingId(null);
    setSelectedClassId(null);
    setError('');
  };

  return (
    <main>
      <h1>My Bookings</h1>

      {bookings.length === 0 ? (
        <p>You haven't booked any fitness classes yet.</p>
      ) : (
        <div className="class-grid">
          {bookings.map((fitnessClass) => (
            <article className="class-card" key={fitnessClass.id}>
              <h3>{fitnessClass.name}</h3>

              <p>{fitnessClass.description}</p>
              <p>Trainer: {fitnessClass.trainer}</p>
              <p>Duration: {fitnessClass.duration} minutes</p>
              <p>Date: {fitnessClass.date}</p>
              <p>Time: {fitnessClass.time}</p>

              {editingId === fitnessClass.id ? (
                <div>
                  <label htmlFor={`class-${fitnessClass.id}`}>
                    Choose another fitness class:
                  </label>

                  <select
                    id={`class-${fitnessClass.id}`}
                    value={selectedClassId ?? ''}
                    onChange={(e) =>
                      setSelectedClassId(Number(e.target.value))
                    }
                  >
                    {classes.map((availableClass) => (
                      <option
                        key={availableClass.id}
                        value={availableClass.id}
                        disabled={
                          availableClass.bookedCount >= availableClass.capacity ||
                          (bookings.some(
                            (booking) => booking.id === availableClass.id
                          ) && availableClass.id !== fitnessClass.id)
                        }
                      >
                        {availableClass.name} - {availableClass.date}
                      </option>
                    ))}
                  </select>

                  <button
                    className="book-button"
                    onClick={() => handleSave(fitnessClass.id)}
                  >
                    Save Changes
                  </button>

                  <button
                    className="book-button"
                    onClick={() => {
                      setEditingId(null);
                      setSelectedClassId(null);
                      setError('');
                    }}
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  className="book-button"
                  onClick={() => handleEdit(fitnessClass)}
                >
                  Edit Booking
                </button>
              )}

              <button
                className="book-button"
                onClick={() => removeBooking(fitnessClass.id)}
              >
                Cancel Booking
              </button>
            </article>
          ))}
        </div>
      )}

      {error && <p role="alert" className="form-error">{error}</p>}
    </main>
  );
}

export default Bookings;
