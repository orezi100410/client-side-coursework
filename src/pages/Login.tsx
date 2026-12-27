import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import FormField from '../components/FormField';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showErrors, setShowErrors] = useState(false);
  const [loginError, setLoginError] = useState('');

  const login = useAuthStore((state) => state.login);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowErrors(true);
    setLoginError('');

    if (emailError || passwordError) {
      return;
    }

    const success = login(email, password);

    if (success) {
      navigate('/bookings');
    } else {
      setLoginError(
        'Invalid email or password. Please register first.'
      );
    }
  };

  return (
    <main>
      <h1>Login</h1>
      <p>Sign in to your FitBook account.</p>

      <form onSubmit={handleSubmit} className="login-form">
        <FormField
          label="Email"
          type="email"
          name="email"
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
          name="password"
          value={password}
          placeholder="Enter your password"
          required
          error={showErrors ? passwordError : ''}
          ariaInvalid={showErrors && !!passwordError}
          onChange={setPassword}
        />

        {loginError && (
          <p className="form-error" role="alert">
            {loginError}
          </p>
        )}

        <button type="submit">Login</button>
      </form>

      <p>
        Don't have an account?{' '}
        <Link to="/register">Create an account</Link>
      </p>
    </main>
  );
}

export default Login;