
import { describe, it, expect, beforeEach } from 'vitest';
import useAuthStore from './authStore';

describe('authStore', () => {
  beforeEach(() => {
    localStorage.clear();

    useAuthStore.setState({
      token: null,
      user: null,
      users: [],
    });
  });

  it('registers a new account successfully', () => {
    const result = useAuthStore
      .getState()
      .register('test@example.com', 'Fitbook123');

    expect(result).toBe(true);
    expect(useAuthStore.getState().user).toBe('test@example.com');
    expect(useAuthStore.getState().token).not.toBeNull();
  });

  it('prevents registration with an existing email', () => {
    const { register } = useAuthStore.getState();

    register('test@example.com', 'Fitbook123');

    const result = useAuthStore
      .getState()
      .register('TEST@example.com', 'Another123');

    expect(result).toBe(false);
    expect(useAuthStore.getState().users).toHaveLength(1);
  });

  it('logs in with correct credentials', () => {
    const { register, } = useAuthStore.getState();

    register('test@example.com', 'Fitbook123');

    useAuthStore.getState().logout();

    const result = useAuthStore
      .getState()
      .login('test@example.com', 'Fitbook123');

    expect(result).toBe(true);
    expect(useAuthStore.getState().token).not.toBeNull();
  });

  it('rejects incorrect login credentials', () => {
    const register = useAuthStore.getState().register;

    register('test@example.com', 'Fitbook123');

    useAuthStore.getState().logout();

    const result = useAuthStore
      .getState()
      .login('test@example.com', 'WrongPassword123');

    expect(result).toBe(false);
    expect(useAuthStore.getState().token).toBeNull();
  });

  it('logs out and clears the authentication session', () => {
    useAuthStore
      .getState()
      .register('test@example.com', 'Fitbook123');

    useAuthStore.getState().logout();

    expect(useAuthStore.getState().token).toBeNull();
    expect(useAuthStore.getState().user).toBeNull();
  });
});
