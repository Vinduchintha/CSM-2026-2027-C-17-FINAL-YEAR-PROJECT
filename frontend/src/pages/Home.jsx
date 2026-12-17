
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="app">

      <header className="header">
        <h2>MeetingAI</h2>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </nav>
      </header>

      <main id="home" className="hero">
        <h1>Intelligent Meeting & Task Management</h1>

        <p>
          Convert software development meetings into
          summaries, tasks, bugs and decisions using
          Generative AI.
        </p>

        <Link to="/login">
          <button>Get Started</button>
        </Link>
      </main>

      <section id="about" className="section">
        <h2>About Our Project</h2>

        <p>
          MeetingAI is an intelligent system that
          understands software development meetings
          and automatically organizes development tasks.
        </p>
      </section>

      <section id="features" className="section">
        <h2>Our Features</h2>

        <ul>
          <li>Speech to Text Conversion</li>
          <li>Speaker Identification</li>
          <li>Meeting Summarization</li>
          <li>Automatic Task and Bug Extraction</li>
          <li>Cross-Meeting Task Tracking</li>
          <li>GitHub Issue Integration</li>
        </ul>
      </section>

    </div>
  );
}

export default Home;
