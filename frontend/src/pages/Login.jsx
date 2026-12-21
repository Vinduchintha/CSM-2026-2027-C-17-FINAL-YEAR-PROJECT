import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  function handleLogin(event) {
    event.preventDefault();
    setError('');

    const ADMIN_EMAIL = 'testuser@gmail.com';
    const ADMIN_PASSWORD = 'Test@123456';

    if (
      email.trim().toLowerCase() === ADMIN_EMAIL &&
      password === ADMIN_PASSWORD
    ) {
      localStorage.setItem('adminLoggedIn', 'true');
      navigate('/dashboard');
    } else {
      setError('Invalid email or password.');
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">

        <h1>Admin Login</h1>
        <p>Login to MeetingAI Admin Dashboard</p>

        <form onSubmit={handleLogin}>

          <label>Admin Email Address</label>

          <input
            type="email"
            placeholder="Enter admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <div className="password-container">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              className="eye-button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? '🙈' : '👁'}
            </button>
          </div>

          {error && (
            <p style={{ color: 'red' }}>{error}</p>
          )}

          <button type="submit">
            Login as Admin
          </button>

        </form>

      </div>
    </div>
  );
}

export default Login;