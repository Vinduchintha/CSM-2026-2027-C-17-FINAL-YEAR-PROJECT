
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  function handleLogin(event) {
    event.preventDefault();

    alert('Login form submitted! Real authentication will be added later.');

    navigate('/dashboard');
  }

  return (
    <div className="auth-page">

      <div className="auth-card">
        <h1>Welcome Back</h1>

        <p>Login to your MeetingAI account</p>

        <form onSubmit={handleLogin}>

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            required
          />

          <button type="submit">Login</button>

        </form>

        <p>
          Don't have an account? <Link to="/register">Register</Link>
        </p>

        <Link to="/">Back to Home</Link>
      </div>

    </div>
  );
}

export default Login;
