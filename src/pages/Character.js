import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp, calculatePoints, getCharacterStage } from '../context/AppContext';
import PixelCharacter from '../components/PixelCharacter';
import NavBar from '../components/NavBar';
import './Character.css';

const STAGES = [
  { name: 'Egg', min: 0, max: 299 },
  { name: 'Hatchling', min: 300, max: 799 },
  { name: 'Beginner', min: 800, max: 1499 },
  { name: 'Fighter', min: 1500, max: 2999 },
  { name: 'Champion', min: 3000, max: 4999 },
  { name: 'Legend', min: 5000, max: Infinity },
];

const STAGE_COLORS = {
  Egg: '#aaaaaa',
  Hatchling: '#ffd700',
  Beginner: '#4488ff',
  Fighter: '#ff4444',
  Champion: '#ff8800',
  Legend: '#ffd700',
};

const STAGE_DESC = {
  Egg: 'Just getting started. Every journey begins with a single step.',
  Hatchling: 'Breaking out of your shell! First gains are showing.',
  Beginner: 'Consistency is building your foundation. Keep pushing!',
  Fighter: 'Real muscle and discipline. Others can see your transformation.',
  Champion: 'Elite tier. Your body is a machine. Fire burns within.',
  Legend: 'Transcendent. You are an inspiration to all who walk through these doors.',
};

export default function Character() {
  const { measurements } = useApp();
  const navigate = useNavigate();

  const { total: totalPoints } = useMemo(() => calculatePoints(measurements), [measurements]);
  const stage = getCharacterStage(totalPoints);

  if (!measurements.length) {
    return (
      <div className="char-page">
        <div className="char-empty">
          <p>No data. <span onClick={() => navigate('/')} className="char-link">Login first</span></p>
        </div>
        <NavBar />
      </div>
    );
  }

  const pctToNext = stage.next
    ? Math.min(((totalPoints - stage.min) / (stage.next - stage.min)) * 100, 100)
    : 100;

  return (
    <div className="char-page">
      <div className="char-header">
        <div className="char-title">CHARACTER</div>
        <div className="char-points" style={{ color: STAGE_COLORS[stage.name] }}>
          {totalPoints} PTS
        </div>
      </div>

      <div className="char-display">
        <div className="char-stage-name" style={{ color: STAGE_COLORS[stage.name] }}>
          {stage.name.toUpperCase()}
        </div>
        <div className="char-figure">
          <PixelCharacter stage={stage.name} />
        </div>
        <p className="char-desc">{STAGE_DESC[stage.name]}</p>
      </div>

      {stage.next && (
        <div className="char-progress-section">
          <div className="char-progress-label">
            <span>NEXT: {STAGES.find(s => s.min === stage.next)?.name.toUpperCase()}</span>
            <span>{stage.next - totalPoints} PTS TO GO</span>
          </div>
          <div className="char-progress-track">
            <div
              className="char-progress-fill"
              style={{ width: `${pctToNext}%`, background: STAGE_COLORS[stage.name] }}
            />
          </div>
        </div>
      )}

      {stage.name === 'Legend' && (
        <div className="char-legend-badge">
          ★ MAXIMUM LEVEL REACHED ★
        </div>
      )}

      <div className="char-stages-section">
        <div className="char-stages-title">── ALL STAGES ──</div>
        <div className="char-stages-list">
          {STAGES.map((s) => {
            const unlocked = totalPoints >= s.min;
            const current = stage.name === s.name;
            return (
              <div
                key={s.name}
                className={`char-stage-row ${current ? 'current' : ''} ${unlocked ? 'unlocked' : 'locked'}`}
              >
                <span className="char-stage-icon">{unlocked ? '▶' : '○'}</span>
                <span className="char-stage-sname" style={{ color: unlocked ? STAGE_COLORS[s.name] : '#444' }}>
                  {s.name.toUpperCase()}
                </span>
                <span className="char-stage-req">
                  {s.max === Infinity ? `${s.min}+` : `${s.min}–${s.max}`} PTS
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ height: 80 }} />
      <NavBar />
    </div>
  );
}
