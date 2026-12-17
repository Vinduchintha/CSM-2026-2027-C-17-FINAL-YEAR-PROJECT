
import { Link } from 'react-router-dom';

function Dashboard() {
  return (
    <div className="dashboard">

      <header className="header">
        <h2>MeetingAI Dashboard</h2>
        <Link to="/">Logout</Link>
      </header>

      <main className="dashboard-content">

        <h1>Welcome to MeetingAI!</h1>

        <p>
          Manage your software development meetings
          and tasks from one place.
        </p>

        <div className="dashboard-cards">

          <div className="dashboard-card">
            <h2>Upload Meeting</h2>
            <p>Upload your audio or video recording.</p>
            <button
              onClick={() => alert('Meeting upload will be implemented later.')}
            >
              Upload
            </button>
          </div>

          <div className="dashboard-card">
            <h2>Meeting Summaries</h2>
            <p>View your meeting summaries.</p>
          </div>

          <div className="dashboard-card">
            <h2>Manage Tasks</h2>
            <p>View tasks, bugs and deadlines.</p>
          </div>

          <div className="dashboard-card">
            <h2>GitHub Issues</h2>
            <p>Track your software development issues.</p>
          </div>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;
