
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { FitnessClass } from '../types';

interface BookingStore {
  bookings: FitnessClass[];
  addBooking: (fitnessClass: FitnessClass) => void;
  removeBooking: (id: number) => void;
}

const useBookingStore = create<BookingStore>()(
  persist(
    (set) => ({
      bookings: [],

      addBooking: (fitnessClass) =>
        set((state) => ({
          bookings: [...state.bookings, fitnessClass],
        })),

      removeBooking: (id) =>
        set((state) => ({
          bookings: state.bookings.filter(
            (booking) => booking.id !== id
          ),
        })),
    }),
    {
      name: 'fitbook-bookings',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useBookingStore;
