
import useBookingStore from '../store/bookingStore';

function Bookings() {
  const bookings = useBookingStore((state) => state.bookings);
  const removeBooking = useBookingStore((state) => state.removeBooking);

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
    </main>
  );
}

export default Bookings;
