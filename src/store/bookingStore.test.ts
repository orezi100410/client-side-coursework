
import { describe, it, expect, beforeEach } from 'vitest';
import useBookingStore from './bookingStore';
import type { FitnessClass } from '../types';

const mockClass: FitnessClass = {
  id: 1,
  name: 'Yoga Flow',
  description: 'A relaxing yoga session',
  trainer: 'Sarah Johnson',
  date: '2027-01-05',
  time: '10:00',
  duration: 60,
  difficulty: 'Beginner',
  capacity: 20,
  bookedCount: 5,
};

const updatedClass: FitnessClass = {
  ...mockClass,
  id: 2,
  name: 'Bootcamp',
  trainer: 'Chris Martin',
};

describe('bookingStore', () => {
  beforeEach(() => {
    localStorage.clear();
    useBookingStore.setState({ bookings: [] });
  });

  it('adds a fitness class to bookings', () => {
    useBookingStore.getState().addBooking(mockClass);

    expect(useBookingStore.getState().bookings).toHaveLength(1);
    expect(useBookingStore.getState().bookings[0].name).toBe('Yoga Flow');
  });

  it('updates an existing booking', () => {
    useBookingStore.getState().addBooking(mockClass);

    useBookingStore.getState().updateBooking(1, updatedClass);

    expect(useBookingStore.getState().bookings).toHaveLength(1);
    expect(useBookingStore.getState().bookings[0].name).toBe('Bootcamp');
    expect(useBookingStore.getState().bookings[0].id).toBe(2);
  });

  it('removes a booking', () => {
    useBookingStore.getState().addBooking(mockClass);

    useBookingStore.getState().removeBooking(1);

    expect(useBookingStore.getState().bookings).toHaveLength(0);
  });
});
