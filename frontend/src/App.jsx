import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import LoginHero from './components/LoginHero';
import Signup from './components/Signup';
import StudentDashboard from './components/StudentDashboard';
import TeacherDashboard from './components/TeacherDashboard';

function App() {
  const [data, setData] = useState({
    status: 'NOT_PRESENT',
    since: new Date().toISOString(),
    duration_seconds: 0,
    history: []
  });
  const [teacherMessages, setTeacherMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Sync messages from backend instead of localStorage

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch Status
        const statusRes = await fetch('/status');
        if (statusRes.ok) {
          const json = await statusRes.json();
          setData(json);
        }

        // Fetch Messages
        const msgRes = await fetch('/messages');
        if (msgRes.ok) {
          const json = await msgRes.json();
          setTeacherMessages(json);
        }
      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleStatusChange = async (newStatus, customDuration = 0) => {
    const token = localStorage.getItem('token');
    if (!token) return;

    // Optimistic UI update
    const newDuration = customDuration || 0;
    setData(prev => ({ 
      ...prev, 
      status: newStatus, 
      duration_seconds: newDuration 
    }));
    
    try {
      await fetch('/status', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus, duration: newDuration })
      });
    } catch (e) {
      console.error('Failed to broadcast status:', e);
    }
  };

  const handlePostMessage = async (text) => {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
      const res = await fetch('/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ text })
      });
      if (res.ok) {
        // Re-fetch messages after posting
        const msgRes = await fetch('/messages');
        if (msgRes.ok) {
          const json = await msgRes.json();
          setTeacherMessages(json);
        }
      }
    } catch (e) {
      console.error('Failed to post message:', e);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    navigate('/');
  };

  if (loading) return <div style={{ color: 'var(--text-muted)', display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontWeight: 600 }}>Loading EduStatus Portal...</div>;

  return (
    <Routes>
      <Route path="/" element={<LoginHero />} />
      <Route path="/signup" element={<Signup />} />
      <Route 
        path="/student" 
        element={
          <StudentDashboard 
            data={data} 
            onStatusChange={handleStatusChange} 
            teacherMessages={teacherMessages} 
            onLogout={handleLogout}
          />
        } 
      />
      <Route 
        path="/teacher" 
        element={
          <TeacherDashboard 
            data={data} 
            onStatusChange={handleStatusChange} 
            onPostMessage={handlePostMessage} 
            onLogout={handleLogout}
          />
        } 
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
