import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp, calculatePoints, formatDate, normaliseMeasurement } from '../context/AppContext';
import NavBar from '../components/NavBar';
import './Report.css';

export default function Report() {
  const { measurements } = useApp();
  const navigate = useNavigate();
  const [sliderPos, setSliderPos] = useState(50);

  const { total: totalPoints, history } = useMemo(() => calculatePoints(measurements), [measurements]);

  if (!measurements.length) {
    return (
      <div className="report-page">
        <div className="report-empty">
          <p>No data. <span onClick={() => navigate('/')} className="report-link">Login first</span></p>
        </div>
        <NavBar />
      </div>
    );
  }

  const first  = normaliseMeasurement(measurements[0]);
  const latest = normaliseMeasurement(measurements[measurements.length - 1]);

  const firstSmm    = first.SMM;
  const firstBfm    = first.BFM;
  const firstWeight = first.Weight;

  const latestSmm    = latest.SMM;
  const latestBfm    = latest.BFM;
  const latestWeight = latest.Weight;

  const smmChange = latestSmm - firstSmm;
  const bfmChange = latestBfm - firstBfm;
  const weightChange = latestWeight - firstWeight;

  const isSingleMeasurement = measurements.length === 1;

  return (
    <div className="report-page">
      <div className="report-header">
        <div className="report-title">PROGRESS REPORT</div>
        <div className="report-subtitle">{measurements.length} TOTAL SCANS</div>
      </div>

      {/* Before / After Slider */}
      <div className="report-slider-section">
        <div className="report-slider-label">
          <span style={{ color: '#ff4444' }}>◀ BEFORE</span>
          <span style={{ color: '#00ff88' }}>AFTER ▶</span>
        </div>

        <div className="report-compare">
          {/* Before panel */}
          <div
            className="compare-panel compare-panel--before"
            style={{ width: `${sliderPos}%` }}
          >
            <div className="compare-date">{formatDate(first.DateTime)}</div>
            <div className="compare-stat">
              <span className="cs-label">MUSCLE</span>
              <span className="cs-val" style={{ color: '#00ff88' }}>{firstSmm.toFixed(1)} kg</span>
            </div>
            <div className="compare-stat">
              <span className="cs-label">FAT</span>
              <span className="cs-val" style={{ color: '#ff8800' }}>{firstBfm.toFixed(1)} kg</span>
            </div>
            <div className="compare-stat">
              <span className="cs-label">WEIGHT</span>
              <span className="cs-val" style={{ color: '#4488ff' }}>{firstWeight.toFixed(1)} kg</span>
            </div>
            {first.PBF > 0 && (
              <div className="compare-stat">
                <span className="cs-label">BF%</span>
                <span className="cs-val" style={{ color: '#aa88ff' }}>{first.PBF.toFixed(1)}%</span>
              </div>
            )}
          </div>

          {/* Divider / slider handle */}
          <div className="compare-divider" style={{ left: `${sliderPos}%` }}>
            <div className="compare-handle">◀▶</div>
          </div>

          {/* After panel */}
          <div
            className="compare-panel compare-panel--after"
            style={{ width: `${100 - sliderPos}%` }}
          >
            <div className="compare-date">{formatDate(latest.DateTime)}</div>
            <div className="compare-stat">
              <span className="cs-label">MUSCLE</span>
              <span className="cs-val" style={{ color: '#00ff88' }}>{latestSmm.toFixed(1)} kg</span>
            </div>
            <div className="compare-stat">
              <span className="cs-label">FAT</span>
              <span className="cs-val" style={{ color: '#ff8800' }}>{latestBfm.toFixed(1)} kg</span>
            </div>
            <div className="compare-stat">
              <span className="cs-label">WEIGHT</span>
              <span className="cs-val" style={{ color: '#4488ff' }}>{latestWeight.toFixed(1)} kg</span>
            </div>
            {latest.PBF > 0 && (
              <div className="compare-stat">
                <span className="cs-label">BF%</span>
                <span className="cs-val" style={{ color: '#aa88ff' }}>{latest.PBF.toFixed(1)}%</span>
              </div>
            )}
          </div>
        </div>

        <input
          type="range"
          min="5"
          max="95"
          value={sliderPos}
          onChange={(e) => setSliderPos(Number(e.target.value))}
          className="report-slider-input"
        />
      </div>

      {/* Change summary */}
      {!isSingleMeasurement && (
        <div className="report-changes">
          <div className="report-section-title">── CHANGES ──</div>
          <ChangeRow label="MUSCLE (SMM)" change={smmChange} unit="kg" goodPositive />
          <ChangeRow label="FAT (BFM)" change={bfmChange} unit="kg" goodPositive={false} />
          <ChangeRow label="WEIGHT" change={weightChange} unit="kg" neutral />
        </div>
      )}

      {/* Points history */}
      <div className="report-history">
        <div className="report-section-title">── POINTS LOG ({totalPoints} TOTAL) ──</div>
        <div className="report-history-list">
          {[...history].reverse().map((entry, i) => (
            <div key={i} className="history-row">
              <div className="history-left">
                <span className="history-date">{formatDate(entry.date)}</span>
                <span className="history-reason">{entry.reason}</span>
              </div>
              <span className="history-pts" style={{ color: entry.points > 0 ? '#00ff88' : '#ff4444' }}>
                +{entry.points}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Measurement timeline */}
      <div className="report-timeline">
        <div className="report-section-title">── ALL SCANS ──</div>
        {measurements.map((raw, i) => {
          const m = normaliseMeasurement(raw);
          const smm = m.SMM;
          const bfm = m.BFM;
          const w = m.Weight;
          return (
            <div key={i} className="timeline-row">
              <div className="timeline-dot" />
              <div className="timeline-content">
                <div className="timeline-date">{formatDate(m.DateTime)}</div>
                <div className="timeline-stats">
                  <span style={{ color: '#00ff88' }}>M:{smm.toFixed(1)}</span>
                  <span style={{ color: '#ff8800' }}>F:{bfm.toFixed(1)}</span>
                  <span style={{ color: '#4488ff' }}>W:{w.toFixed(1)}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ height: 80 }} />
      <NavBar />
    </div>
  );
}

function ChangeRow({ label, change, unit, goodPositive, neutral }) {
  let color;
  if (neutral) {
    color = '#888';
  } else if (goodPositive) {
    color = change > 0 ? '#00ff88' : change < 0 ? '#ff4444' : '#888';
  } else {
    color = change < 0 ? '#00ff88' : change > 0 ? '#ff4444' : '#888';
  }

  const arrow = change > 0 ? '▲' : change < 0 ? '▼' : '─';
  const sign = change > 0 ? '+' : '';

  return (
    <div className="change-row">
      <span className="change-label">{label}</span>
      <span className="change-val" style={{ color }}>
        {arrow} {sign}{change.toFixed(2)} {unit}
      </span>
    </div>
  );
}
