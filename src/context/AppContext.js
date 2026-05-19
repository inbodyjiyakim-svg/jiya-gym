import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [userData, setUserData] = useState(null);
  const [measurements, setMeasurements] = useState([]);
  const [userToken, setUserToken] = useState('');

  const value = {
    userData,
    setUserData,
    measurements,
    setMeasurements,
    userToken,
    setUserToken,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

// API returns numeric values as strings — this safely converts them
export function num(val) {
  const n = parseFloat(val);
  return isNaN(n) ? 0 : n;
}

// Normalise a measurement object to consistent field names
export function normaliseMeasurement(m) {
  return {
    ...m,
    DateTime: m.DATETIMES || m.DateTime || '',
    Weight:   num(m.WT   ?? m.Weight   ?? m.WeightKg),
    SMM:      num(m.SMM),
    BFM:      num(m.BFM),
    PBF:      num(m.PBF),
  };
}

// --- Points calculation ---
export function calculatePoints(measurements) {
  if (!measurements || measurements.length === 0) return { total: 0, history: [] };

  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  const history = [];
  let total = 0;
  let recentCount = 0;

  measurements.forEach((raw, i) => {
    const m = normaliseMeasurement(raw);
    total += 50;
    history.push({ date: m.DateTime, reason: 'Measurement taken', points: 50 });

    const mDate = parseDateTime(m.DateTime);
    if (mDate >= thirtyDaysAgo) recentCount++;

    if (i > 0) {
      const prev = normaliseMeasurement(measurements[i - 1]);
      const fatLost = prev.BFM - m.BFM;
      if (fatLost > 0) {
        const pts = Math.round(fatLost * 30);
        total += pts;
        history.push({ date: m.DateTime, reason: `${fatLost.toFixed(1)}kg fat lost`, points: pts });
      }
      const muscleGained = m.SMM - prev.SMM;
      if (muscleGained > 0) {
        const pts = Math.round(muscleGained * 50);
        total += pts;
        history.push({ date: m.DateTime, reason: `${muscleGained.toFixed(1)}kg muscle gained`, points: pts });
      }
    }
  });

  if (recentCount >= 3) {
    total += 200;
    history.push({ date: now.toISOString(), reason: 'Consistency bonus (3+ in 30 days)', points: 200 });
  }

  return { total, history };
}

// Parses "YYYYMMDDHHmmss" or ISO string to Date
export function parseDateTime(dt) {
  if (!dt) return new Date(0);
  if (dt.includes('-') || dt.includes('T')) return new Date(dt);
  const y  = dt.slice(0, 4);
  const mo = dt.slice(4, 6);
  const d  = dt.slice(6, 8);
  const h  = dt.slice(8, 10)  || '00';
  const mi = dt.slice(10, 12) || '00';
  const s  = dt.slice(12, 14) || '00';
  return new Date(`${y}-${mo}-${d}T${h}:${mi}:${s}`);
}

export function formatDate(dt) {
  const d = parseDateTime(dt);
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function calculateBodyAge(weight, bfm, smm, gender, realAge) {
  if (!realAge || !weight) return null;
  const idealBFM = gender === 'M' ? weight * 0.15 : weight * 0.25;
  const idealSMM = gender === 'M' ? weight * 0.45 : weight * 0.35;
  return Math.round(realAge + (bfm - idealBFM) * 0.5 - (smm - idealSMM) * 0.3);
}

export function getCharacterStage(points) {
  if (points >= 5000) return { name: 'Legend',   min: 5000, max: Infinity, next: null };
  if (points >= 3000) return { name: 'Champion', min: 3000, max: 4999,    next: 5000 };
  if (points >= 1500) return { name: 'Fighter',  min: 1500, max: 2999,    next: 3000 };
  if (points >= 800)  return { name: 'Beginner', min: 800,  max: 1499,    next: 1500 };
  if (points >= 300)  return { name: 'Hatchling',min: 300,  max: 799,     next: 800  };
  return                      { name: 'Egg',     min: 0,    max: 299,     next: 300  };
}
