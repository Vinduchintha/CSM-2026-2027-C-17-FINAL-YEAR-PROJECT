
import { Link, useNavigate } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();

  function handleRegister(event) {
    event.preventDefault();

    alert('Registration form submitted! Backend connection will be added later.');

    navigate('/login');
  }

  return (
    <div className="auth-page">

      <div className="auth-card">
        <h1>Create Account</h1>

        <p>Register to start using MeetingAI</p>

        <form onSubmit={handleRegister}>

          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Create a password"
            minLength="6"
            required
          />

          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm your password"
            minLength="6"
            required
          />

          <button type="submit">Register</button>

        </form>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>

        <Link to="/">Back to Home</Link>
      </div>

    </div>
  );
}

export default Register;
