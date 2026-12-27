
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { FitnessClass } from '../types';

interface BookingStore {
  bookings: FitnessClass[];
  addBooking: (fitnessClass: FitnessClass) => void;
  updateBooking: (id: number, updatedClass: FitnessClass) => void;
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

      updateBooking: (id, updatedClass) =>
        set((state) => ({
          bookings: state.bookings.map((booking) =>
            booking.id === id ? updatedClass : booking
          ),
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
