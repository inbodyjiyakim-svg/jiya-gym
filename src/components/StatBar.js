import React from 'react';
import './StatBar.css';

export default function StatBar({ label, value, max, color, unit = 'kg', inverted = false }) {
  const safeVal = typeof value === 'number' && !isNaN(value) ? value : 0;
  const pct = Math.min(Math.max((safeVal / max) * 100, 0), 100);

  return (
    <div className="statbar">
      <div className="statbar-header">
        <span className="statbar-label">{label}</span>
        <span className="statbar-value" style={{ color }}>
          {safeVal.toFixed(1)}{unit}
        </span>
      </div>
      <div className="statbar-track">
        <div
          className="statbar-fill"
          style={{ width: `${pct}%`, background: color }}
        />
        <div className="statbar-notches">
          {[25, 50, 75].map((n) => (
            <div key={n} className="statbar-notch" style={{ left: `${n}%` }} />
          ))}
        </div>
      </div>
      <div className="statbar-footer">
        <span className="statbar-min">0</span>
        <span className="statbar-max">{max}{unit}</span>
      </div>
    </div>
  );
}
