import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import FormField from '../components/FormField';

function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showErrors, setShowErrors] = useState(false);
  const [registerError, setRegisterError] = useState('');

  const register = useAuthStore((state) => state.register);
  const navigate = useNavigate();

  const emailError =
    !email.trim()
      ? 'Email is required.'
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ? 'Please enter a valid email address.'
        : '';

  const passwordError =
    !password
      ? 'Password is required.'
      : password.length < 8
        ? 'Password must contain at least 8 characters.'
        : !/[A-Z]/.test(password)
          ? 'Password must contain an uppercase letter.'
          : !/[0-9]/.test(password)
            ? 'Password must contain a number.'
            : '';

  const confirmPasswordError =
    !confirmPassword
      ? 'Please confirm your password.'
      : password !== confirmPassword
        ? 'Passwords do not match.'
        : '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowErrors(true);
    setRegisterError('');

    if (emailError || passwordError || confirmPasswordError) {
      return;
    }

    const success = register(email, password);

    if (success) {
      navigate('/bookings');
    } else {
      setRegisterError(
        'An account with this email already exists.'
      );
    }
  };

  return (
    <main>
      <h1>Create Account</h1>
      <p>Join FitBook and start booking your favourite classes.</p>

      <form onSubmit={handleSubmit} className="login-form">
        <FormField
          label="Email"
          type="email"
          name="register-email"
          value={email}
          placeholder="Enter your email"
          required
          error={showErrors ? emailError : ''}
          ariaInvalid={showErrors && !!emailError}
          onChange={setEmail}
        />

        <FormField
          label="Password"
          type="password"
          name="register-password"
          value={password}
          placeholder="Create a password"
          required
          error={showErrors ? passwordError : ''}
          ariaInvalid={showErrors && !!passwordError}
          onChange={setPassword}
        />

        <FormField
          label="Confirm Password"
          type="password"
          name="confirm-password"
          value={confirmPassword}
          placeholder="Confirm your password"
          required
          error={showErrors ? confirmPasswordError : ''}
          ariaInvalid={showErrors && !!confirmPasswordError}
          onChange={setConfirmPassword}
        />

        {registerError && (
          <p className="form-error" role="alert">
            {registerError}
          </p>
        )}

        <button type="submit">Create Account</button>
      </form>

      <p>
        Already have an account?{' '}
        <Link to="/login">Login here</Link>
      </p>
    </main>
  );
}

export default Register;