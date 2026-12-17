
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  function handleLogin(event) {
    event.preventDefault();

    alert('Login form submitted! Real admin authentication will be added later.');

    navigate('/dashboard');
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
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter admin password"
            required
          />

          <button type="submit">Login as Admin</button>

        </form>

      </div>

    </div>
  );
}

export default Login;
