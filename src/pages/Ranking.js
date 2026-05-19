import React from 'react';
import NavBar from '../components/NavBar';
import './Ranking.css';

export default function Ranking() {
  return (
    <div className="ranking-page">
      <div className="ranking-header">
        <div className="ranking-title">LEADERBOARD</div>
      </div>

      <div className="ranking-coming-soon">
        <div className="cs-trophy">🏆</div>
        <div className="cs-title">COMING SOON</div>
        <div className="cs-desc">
          Challenge your gym buddies.<br />
          Rise through the ranks.<br />
          Become the Legend.
        </div>
        <div className="cs-pixel-bars">
          {['CHAMPION', 'FIGHTER', 'BEGINNER'].map((name, i) => (
            <div key={name} className="cs-bar-row">
              <span className="cs-rank">#{i + 1}</span>
              <div className="cs-bar-track">
                <div
                  className="cs-bar-fill"
                  style={{ width: `${90 - i * 20}%`, background: ['#ffd700', '#aaaaaa', '#cc8844'][i] }}
                />
              </div>
              <span className="cs-name">???</span>
            </div>
          ))}
        </div>
        <div className="cs-unlock">UNLOCK AFTER NEXT UPDATE</div>
      </div>

      <NavBar />
    </div>
  );
}
