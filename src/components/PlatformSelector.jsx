import React from 'react';
import { PLATFORMS } from '../data/platformRules';
import { Check } from 'lucide-react';
import { SocialIcon } from './SocialIcons';

export default function PlatformSelector({ selectedPlatforms, togglePlatform, selectAll, clearAll }) {
  const platformKeys = Object.keys(PLATFORMS);
  const isAllSelected = selectedPlatforms.length === platformKeys.length;

  return (
    <div className="glass-card platform-selector">
      <div className="selector-header">
        <span className="selector-title">Target Platforms ({selectedPlatforms.length}/{platformKeys.length})</span>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            className="btn btn-outline" 
            style={{ padding: '4px 10px', fontSize: '0.78rem' }}
            onClick={isAllSelected ? clearAll : selectAll}
          >
            {isAllSelected ? 'Deselect All' : 'Select All'}
          </button>
        </div>
      </div>

      <div className="platform-chips">
        {platformKeys.map((key) => {
          const platform = PLATFORMS[key];
          const isSelected = selectedPlatforms.includes(key);

          return (
            <button
              key={key}
              className={`chip ${isSelected ? 'active' : ''}`}
              onClick={() => togglePlatform(key)}
              style={{
                '--chip-bg': platform.bgColor,
                '--chip-color': platform.color
              }}
            >
              <SocialIcon platform={key} size={16} color={isSelected ? platform.color : 'currentColor'} />
              <span>{platform.name}</span>
              {isSelected && <Check size={14} style={{ marginLeft: '4px' }} />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
