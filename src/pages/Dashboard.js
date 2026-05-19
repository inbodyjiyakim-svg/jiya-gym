import React, { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp, calculatePoints, parseDateTime, formatDate, calculateBodyAge, getCharacterStage, normaliseMeasurement } from '../context/AppContext';
import StatBar from '../components/StatBar';
import NavBar from '../components/NavBar';
import './Dashboard.css';

export default function Dashboard() {
  const { userData, measurements } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (!measurements || measurements.length === 0) navigate('/');
  }, [measurements, navigate]);

  const latest = normaliseMeasurement(measurements[measurements.length - 1] || {});
  const first  = normaliseMeasurement(measurements[0] || {});

  const smm    = latest.SMM;
  const bfm    = latest.BFM;
  const weight = latest.Weight;

  const firstDate = parseDateTime(first.DateTime);
  const daysSince = Math.floor((Date.now() - firstDate.getTime()) / (1000 * 60 * 60 * 24));

  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  const recentCount = measurements.filter((m) => parseDateTime(m.DATETIMES || m.DateTime) >= thirtyDaysAgo).length;

  const { total: totalPoints } = useMemo(() => calculatePoints(measurements), [measurements]);
  const stage = getCharacterStage(totalPoints);

  const gender = userData?.gender ?? userData?.Gender ?? 'M';
  const dob = userData?.birthDay ?? userData?.DateOfBirth ?? userData?.DOB;
  let realAge = null;
  if (dob) {
    const dobDate = new Date(dob);
    realAge = Math.floor((Date.now() - dobDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25));
  }
  const bodyAge = calculateBodyAge(weight, bfm, smm, gender, realAge);

  const name = userData?.name ?? userData?.Name ?? userData?.UserName ?? 'MEMBER';

  if (!measurements.length) return null;

  return (
    <div className="dashboard-page">
      <div className="dash-header">
        <div className="dash-header-left">
          <div className="dash-name">{String(name).toUpperCase()}</div>
          <div className="dash-join">SINCE {formatDate(first.DateTime)} · D+{daysSince}</div>
        </div>
        <div className="dash-header-right">
          <div className="dash-stage-badge" style={{ color: stageColor(stage.name) }}>
            {stage.name.toUpperCase()}
          </div>
          <div className="dash-points">{totalPoints} PTS</div>
        </div>
      </div>

      <div className="dash-body-age-row">
        {bodyAge !== null ? (
          <div className="body-age-card">
            <span className="body-age-label">BODY AGE</span>
            <span className="body-age-value" style={{ color: bodyAge > (realAge || 999) ? '#ff4444' : '#00ff88' }}>
              {bodyAge}
            </span>
            {realAge && (
              <span className="body-age-real">REAL: {realAge}</span>
            )}
          </div>
        ) : (
          <div className="body-age-card">
            <span className="body-age-label">MEASUREMENTS</span>
            <span className="body-age-value" style={{ color: '#00ff88' }}>{measurements.length}</span>
          </div>
        )}
        <div className="body-age-card">
          <span className="body-age-label">THIS MONTH</span>
          <span className="body-age-value" style={{ color: recentCount >= 3 ? '#00ff88' : '#ffaa00' }}>
            {recentCount}/4
          </span>
        </div>
      </div>

      <div className="dash-stats">
        <div className="dash-section-title">── STATS ──</div>

        <StatBar
          label="MUSCLE (SMM)"
          value={smm}
          max={60}
          color="#00ff88"
        />
        <StatBar
          label="FAT (BFM)"
          value={bfm}
          max={40}
          color="#ff8800"
          inverted
        />
        <StatBar
          label="WEIGHT"
          value={weight}
          max={120}
          color="#4488ff"
        />
        <StatBar
          label="WILLPOWER"
          value={Math.min(recentCount, 4)}
          max={4}
          color="#ff4444"
          unit="x"
        />
      </div>

      <div className="dash-latest">
        <div className="dash-section-title">── LATEST SCAN ──</div>
        <div className="dash-latest-date">{formatDate(latest.DateTime)}</div>
        <div className="dash-latest-grid">
          <div className="dash-stat-item">
            <span className="dash-stat-val" style={{ color: '#00ff88' }}>{smm.toFixed(1)}</span>
            <span className="dash-stat-lbl">MUSCLE kg</span>
          </div>
          <div className="dash-stat-item">
            <span className="dash-stat-val" style={{ color: '#ff8800' }}>{bfm.toFixed(1)}</span>
            <span className="dash-stat-lbl">FAT kg</span>
          </div>
          <div className="dash-stat-item">
            <span className="dash-stat-val" style={{ color: '#4488ff' }}>{weight.toFixed(1)}</span>
            <span className="dash-stat-lbl">WEIGHT kg</span>
          </div>
          <div className="dash-stat-item">
            <span className="dash-stat-val" style={{ color: '#aa88ff' }}>
              {latest.PBF ? `${latest.PBF.toFixed(1)}%` : '--'}
            </span>
            <span className="dash-stat-lbl">BODY FAT %</span>
          </div>
        </div>
      </div>

      <div className="dash-char-preview" onClick={() => navigate('/character')}>
        <span className="dash-char-label">VIEW CHARACTER →</span>
        <span className="dash-char-pts" style={{ color: stageColor(stage.name) }}>{stage.name}</span>
      </div>

      <div style={{ height: 80 }} />
      <NavBar />
    </div>
  );
}

function stageColor(stage) {
  const map = {
    Egg: '#aaaaaa',
    Hatchling: '#ffd700',
    Beginner: '#4488ff',
    Fighter: '#ff4444',
    Champion: '#ff8800',
    Legend: '#ffd700',
  };
  return map[stage] || '#00ff88';
}
