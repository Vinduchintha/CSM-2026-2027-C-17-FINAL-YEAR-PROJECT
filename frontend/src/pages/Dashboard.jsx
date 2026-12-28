
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();

  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
    setMessage('');
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setMessage('Please select an audio or video file.');
      return;
    }

    const formData = new FormData();

    formData.append('file', selectedFile);
    formData.append('title', selectedFile.name);
    formData.append('userId', '1');

    try {
      setUploading(true);
      setMessage('');

      const response = await fetch(
        'http://localhost:8080/api/meetings/upload',
        {
          method: 'POST',
          credentials: 'include',
          body: formData
        }
      );

      const resultText = await response.text();

      if (response.status === 401 || response.status === 403) {
        throw new Error(
          'Admin session expired or upload permission denied. Please log in again.'
        );
      }

      if (!response.ok) {
        throw new Error(
          resultText || 'Meeting upload failed.'
        );
      }

      setMessage('Meeting uploaded successfully!');
      setSelectedFile(null);

      document.getElementById('meetingFile').value = '';

    } catch (error) {
      setMessage(error.message || 'Something went wrong.');
    } finally {
      setUploading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch(
        'http://localhost:8080/api/auth/logout',
        {
          method: 'POST',
          credentials: 'include'
        }
      );
    } catch (error) {
      console.error('Logout error:', error);
    }

    localStorage.removeItem('adminLoggedIn');
    navigate('/');
  };

  return (
    <div className="dashboard">

      <header className="header">
        <h2>MeetingAI Dashboard</h2>

        <button onClick={handleLogout}>
          Logout
        </button>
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

            <p>
              Upload your meeting audio or video recording.
            </p>

            <input
              id="meetingFile"
              type="file"
              accept="video/*,audio/*"
              onChange={handleFileChange}
            />

            {selectedFile && (
              <p>
                Selected file: {selectedFile.name}
              </p>
            )}

            <button
              onClick={handleUpload}
              disabled={uploading}
            >
              {uploading ? 'Uploading...' : 'Upload Meeting'}
            </button>

            {message && (
              <p role="status">
                {message}
              </p>
            )}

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
