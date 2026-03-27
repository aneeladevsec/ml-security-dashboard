import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import RiskChart from './components/RiskChart';
import PredictionForm from './components/PredictionForm';
import StatsCard from './components/StatsCard';

// API URL from environment variable
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function App() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [health, setHealth] = useState(null);

  useEffect(() => {
    fetchStats();
    fetchHealth();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/stats`);
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchHealth = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/health`);
      setHealth(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching health:', error);
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading AI Security Dashboard...</div>;

  return (
    <div className="App">
      <header className="App-header">
        <h1>🔒 AI Security Dashboard</h1>
        <div className={`status-badge ${health?.status === 'healthy' ? 'online' : 'offline'}`}>
          {health?.status === 'healthy' ? '🟢 System Online' : '🔴 System Offline'}
        </div>
      </header>

      <main className="dashboard">
        <section className="stats-section">
          <h2>Security Overview</h2>
          <div className="stats-grid">
            <StatsCard 
              title="Total Scans" 
              value={stats?.total_predictions || 0} 
              icon="🔍" 
            />
            <StatsCard 
              title="High Risk" 
              value={stats?.high_risk_detected || 0} 
              icon="⚠️" 
              danger={true}
            />
            <StatsCard 
              title="Low Risk" 
              value={stats?.low_risk_detected || 0} 
              icon="✅" 
            />
            <StatsCard 
              title="Avg Confidence" 
              value={`${((stats?.average_confidence || 0) * 100).toFixed(1)}%`} 
              icon="🎯" 
            />
          </div>
        </section>

        <section className="chart-section">
          <RiskChart stats={stats} />
        </section>

        <section className="prediction-section">
          <PredictionForm apiUrl={API_URL} />
        </section>
      </main>

      <footer>
        <p>Built in 10-Day Challenge by Aneela Ameen | Day 1/10</p>
      </footer>
    </div>
  );
}

export default App;
