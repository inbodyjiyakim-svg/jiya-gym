import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useApp } from '../context/AppContext';
import './Login.css';

const API = (process.env.REACT_APP_API_URL || '') + '/api';

export default function Login() {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState('');
  const { setUserData, setMeasurements, setUserToken } = useApp();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    if (!phone.trim()) return;
    setLoading(true);
    setError('');

    try {
      setStep('Fetching member profile...');
      const userRes = await axios.post(`${API}/user`, { usertoken: phone.trim() });

      setStep('Loading measurement dates...');
      const dtRes = await axios.post(`${API}/datetimes`, { usertoken: phone.trim() });
      // Backend returns filtered array of datetime strings
      const datetimes = Array.isArray(dtRes.data) ? dtRes.data : [];

      setStep('Downloading body data...');
      const measRes = await axios.post(`${API}/measurements`, {
        usertoken: phone.trim(),
        datetimes,
      });

      const rawMeasurements = Array.isArray(measRes.data) ? measRes.data : [];
      const sorted = [...rawMeasurements].sort(
        (a, b) => new Date(a.DATETIMES || 0) - new Date(b.DATETIMES || 0)
      );

      setUserToken(phone.trim());
      // Backend already returns first element of array
      setUserData(userRes.data || {});
      setMeasurements(sorted);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Connection failed. Is the backend running?');
    } finally {
      setLoading(false);
      setStep('');
    }
  }

  return (
    <div className="login-page">
      <div className="login-box">
        <div className="login-logo">
          <div className="logo-dumbbell">
            <span className="db-left" />
            <span className="db-bar" />
            <span className="db-right" />
          </div>
        </div>
        <h1 className="login-title">JIYA GYM</h1>
        <p className="login-subtitle">FITNESS TRACKER</p>
        <div className="login-divider" />

        <form onSubmit={handleSubmit} className="login-form">
          <label className="login-label">ENTER PHONE NUMBER</label>
          <input
            className="login-input"
            type="text"
            placeholder="9876543210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            disabled={loading}
            maxLength={15}
          />
          {error && <p className="login-error">{error}</p>}
          {step && <p className="login-step">{step}</p>}
          <button className="login-btn" type="submit" disabled={loading}>
            {loading ? 'LOADING...' : 'START QUEST'}
          </button>
        </form>

        {loading && (
          <div className="login-progress">
            <div className="progress-bar-track">
              <div className="progress-bar-fill" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
