import React from 'react';
import './PixelCharacter.css';

export default function PixelCharacter({ stage }) {
  return (
    <div className={`pixel-char pixel-char--${stage.toLowerCase()}`}>
      {stage === 'Egg' && <EggChar />}
      {stage === 'Hatchling' && <HatchlingChar />}
      {stage === 'Beginner' && <BeginnerChar />}
      {stage === 'Fighter' && <FighterChar />}
      {stage === 'Champion' && <ChampionChar />}
      {stage === 'Legend' && <LegendChar />}
    </div>
  );
}

function EggChar() {
  return (
    <div className="egg">
      <div className="egg-body">
        <div className="egg-eye egg-eye--left" />
        <div className="egg-eye egg-eye--right" />
        <div className="egg-mouth" />
      </div>
    </div>
  );
}

function HatchlingChar() {
  return (
    <div className="hatchling">
      <div className="hatch-shell hatch-shell--left" />
      <div className="hatch-shell hatch-shell--right" />
      <div className="hatch-body">
        <div className="hatch-eye hatch-eye--left" />
        <div className="hatch-eye hatch-eye--right" />
        <div className="hatch-beak" />
      </div>
      <div className="hatch-arm hatch-arm--left" />
      <div className="hatch-arm hatch-arm--right" />
      <div className="hatch-legs">
        <div className="hatch-leg" />
        <div className="hatch-leg" />
      </div>
    </div>
  );
}

function BeginnerChar() {
  return (
    <div className="person beginner">
      <div className="person-head">
        <div className="person-eye person-eye--left" />
        <div className="person-eye person-eye--right" />
        <div className="person-mouth" />
      </div>
      <div className="person-body">
        <div className="person-arm person-arm--left small" />
        <div className="person-torso" />
        <div className="person-arm person-arm--right small" />
      </div>
      <div className="person-legs">
        <div className="person-leg" />
        <div className="person-leg" />
      </div>
    </div>
  );
}

function FighterChar() {
  return (
    <div className="person fighter">
      <div className="person-head fighter-head">
        <div className="person-eye person-eye--left" />
        <div className="person-eye person-eye--right" />
        <div className="person-mouth determined" />
        <div className="fighter-band" />
      </div>
      <div className="person-body fighter-body">
        <div className="person-arm person-arm--left medium">
          <div className="muscle-bump" />
        </div>
        <div className="person-torso fighter-torso" />
        <div className="person-arm person-arm--right medium">
          <div className="muscle-bump" />
        </div>
      </div>
      <div className="person-legs fighter-legs">
        <div className="person-leg fighter-leg" />
        <div className="person-leg fighter-leg" />
      </div>
    </div>
  );
}

function ChampionChar() {
  return (
    <div className="person champion">
      <div className="fire-effect">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="flame" style={{ animationDelay: `${i * 0.15}s`, left: `${10 + i * 13}%` }} />
        ))}
      </div>
      <div className="person-head champion-head">
        <div className="person-eye person-eye--left glow-eye" />
        <div className="person-eye person-eye--right glow-eye" />
        <div className="person-mouth fierce" />
        <div className="champion-crown">▲▲▲</div>
      </div>
      <div className="person-body champion-body">
        <div className="person-arm person-arm--left large">
          <div className="muscle-bump large" />
        </div>
        <div className="person-torso champion-torso" />
        <div className="person-arm person-arm--right large">
          <div className="muscle-bump large" />
        </div>
      </div>
      <div className="person-legs champion-legs">
        <div className="person-leg champion-leg" />
        <div className="person-leg champion-leg" />
      </div>
    </div>
  );
}

function LegendChar() {
  return (
    <div className="person legend">
      <div className="legend-aura" />
      <div className="legend-stars">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="legend-star" style={{ animationDelay: `${i * 0.2}s`, transform: `rotate(${i * 45}deg) translateY(-80px)` }}>★</div>
        ))}
      </div>
      <div className="person-head legend-head">
        <div className="person-eye person-eye--left legend-eye" />
        <div className="person-eye person-eye--right legend-eye" />
        <div className="person-mouth legend-mouth" />
        <div className="legend-halo">○</div>
      </div>
      <div className="person-body legend-body">
        <div className="person-arm person-arm--left xl">
          <div className="muscle-bump xl" />
        </div>
        <div className="person-torso legend-torso" />
        <div className="person-arm person-arm--right xl">
          <div className="muscle-bump xl" />
        </div>
      </div>
      <div className="person-legs legend-legs">
        <div className="person-leg legend-leg" />
        <div className="person-leg legend-leg" />
      </div>
    </div>
  );
}
