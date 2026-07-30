import React from 'react';
import { PLATFORMS, validatePost } from '../data/platformRules';
import { AlertCircle, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function ValidationPanel({
  activePlatforms,
  masterText,
  platformOverrides,
  mediaList
}) {
  const validationResults = activePlatforms.map((key) => {
    const platform = PLATFORMS[key];
    const text = platformOverrides[key] ?? masterText;
    const result = validatePost(key, text, mediaList);
    return {
      key,
      platform,
      result
    };
  });

  return (
    <div className="glass-card validation-card">
      <span className="selector-title">Real-Time Constraint Monitors</span>

      {/* Progress Circles Grid */}
      <div className="validation-grid">
        {validationResults.map(({ key, platform, result }) => {
          const { stats, isValid, errors } = result;
          const percentage = stats.percentage;

          let ringColor = platform.color;
          if (percentage >= 100 || !isValid) {
            ringColor = 'var(--color-danger)';
          } else if (percentage >= 85) {
            ringColor = 'var(--color-warning)';
          }

          // SVG Circle Dash Calculation
          const radius = 18;
          const circumference = 2 * Math.PI * radius;
          const strokeDashoffset = circumference - (percentage / 100) * circumference;

          return (
            <div key={key} className="meter-box">
              <div className="progress-circle">
                <svg viewBox="0 0 44 44">
                  <circle className="bg-ring" cx="22" cy="22" r={radius} />
                  <circle
                    className="meter-ring"
                    cx="22"
                    cy="22"
                    r={radius}
                    stroke={ringColor}
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                  />
                </svg>
                <span className="meter-text" style={{ color: ringColor }}>
                  {stats.remainingChars < 0 ? stats.remainingChars : stats.remainingChars}
                </span>
              </div>

              <div className="meter-info">
                <span className="meter-name" style={{ color: platform.color }}>
                  {platform.name}
                </span>
                <span className="meter-detail">
                  {stats.charCount} / {platform.maxChars} chars
                </span>
                <span className="meter-detail" style={{ fontSize: '0.72rem', opacity: 0.8 }}>
                  {stats.hashtagCount} hashtags • {stats.mediaCount} media
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Alerts Checklist */}
      <div className="alerts-list">
        <span className="selector-title" style={{ fontSize: '0.78rem', marginBottom: '4px' }}>
          Constraint Checklist
        </span>

        {validationResults.map(({ key, platform, result }) => {
          const { isValid, errors, warnings } = result;

          if (isValid && warnings.length === 0) {
            return (
              <div key={key} className="alert-item success">
                <CheckCircle2 size={16} style={{ flexShrink: 0 }} />
                <span>
                  <strong>{platform.name}</strong>: All posting constraints met perfectly.
                </span>
              </div>
            );
          }

          return (
            <React.Fragment key={key}>
              {errors.map((err, idx) => (
                <div key={`err_${idx}`} className="alert-item error">
                  <AlertCircle size={16} style={{ flexShrink: 0 }} />
                  <span>
                    <strong>{platform.name}</strong>: {err.message}
                  </span>
                </div>
              ))}

              {warnings.map((warn, idx) => (
                <div key={`warn_${idx}`} className="alert-item warning">
                  <AlertTriangle size={16} style={{ flexShrink: 0 }} />
                  <span>
                    <strong>{platform.name}</strong>: {warn.message}
                  </span>
                </div>
              ))}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
