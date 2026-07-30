import React, { useState } from 'react';
import { X, Scissors, Hash, AlignLeft, Type, Sparkles, Check } from 'lucide-react';
import { PLATFORMS, extractHashtags } from '../data/platformRules';

export default function SmartToolsModal({ 
  isOpen, 
  onClose, 
  currentText, 
  onApplyText,
  activePlatforms 
}) {
  const [selectedTargetPlatform, setSelectedTargetPlatform] = useState(activePlatforms[0] || 'twitter');
  const [copiedNotification, setCopiedNotification] = useState('');

  if (!isOpen) return null;

  const targetPlatform = PLATFORMS[selectedTargetPlatform] || PLATFORMS.twitter;

  // Algorithmic Non-AI Smart Actions
  const handleAutoTrim = () => {
    const limit = targetPlatform.maxChars;
    if (currentText.length <= limit) return;

    // Smart trim at word boundary
    let trimmed = currentText.slice(0, limit - 3);
    const lastSpace = trimmed.lastIndexOf(' ');
    if (lastSpace > 0) {
      trimmed = trimmed.slice(0, lastSpace);
    }
    trimmed += '...';

    onApplyText(trimmed);
    showNotice(`Trimmed text to fit ${targetPlatform.name} (${limit} chars)`);
  };

  const handleOptimizeHashtags = () => {
    const hashtags = extractHashtags(currentText);
    if (hashtags.length === 0) return;

    // Remove existing hashtags from main body text
    let cleanBody = currentText;
    hashtags.forEach(tag => {
      cleanBody = cleanBody.replace(tag, '');
    });

    cleanBody = cleanBody.replace(/\n\s*\n/g, '\n').trim();

    // Bound hashtags according to target platform recommendation
    const maxRecommended = targetPlatform.maxHashtags || targetPlatform.recommendedHashtags || 5;
    const selectedTags = hashtags.slice(0, maxRecommended);

    const updatedText = `${cleanBody}\n\n${selectedTags.join(' ')}`;
    onApplyText(updatedText);
    showNotice(`Optimized & grouped ${selectedTags.length} hashtags at bottom`);
  };

  const handleCleanWhitespace = () => {
    const cleaned = currentText
      .replace(/[ \t]+/g, ' ')
      .replace(/\n\s*\n\s*\n/g, '\n\n')
      .trim();
    onApplyText(cleaned);
    showNotice('Cleaned double spaces & excess line breaks');
  };

  const handleTitleCase = () => {
    const converted = currentText.replace(
      /\w\S*/g,
      (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
    );
    onApplyText(converted);
    showNotice('Converted text to Title Case');
  };

  const handleSentenceCase = () => {
    const converted = currentText.toLowerCase().replace(/(^\s*\w|[\.\!\?]\s*\w)/g, (c) => c.toUpperCase());
    onApplyText(converted);
    showNotice('Converted text to Sentence Case');
  };

  const showNotice = (msg) => {
    setCopiedNotification(msg);
    setTimeout(() => setCopiedNotification(''), 3000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '600px' }}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={20} color="var(--accent-primary)" />
            <span className="modal-title">Smart Text Utilities (Non-AI)</span>
          </div>
          <button className="btn-icon" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {copiedNotification && (
            <div className="alert-item success" style={{ marginBottom: '8px' }}>
              <Check size={16} />
              <span>{copiedNotification}</span>
            </div>
          )}

          {/* Platform Selector for Auto-Trim */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              Select Target Constraint Rule
            </span>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {activePlatforms.map(key => (
                <button
                  key={key}
                  className={`chip ${selectedTargetPlatform === key ? 'active' : ''}`}
                  onClick={() => setSelectedTargetPlatform(key)}
                  style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                >
                  {PLATFORMS[key].name} ({PLATFORMS[key].maxChars} max)
                </button>
              ))}
            </div>
          </div>

          {/* Action Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '8px' }}>
            <div 
              className="meter-box" 
              onClick={handleAutoTrim}
              style={{ cursor: 'pointer', flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-primary)' }}>
                <Scissors size={18} />
                <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Smart Auto-Trim</span>
              </div>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                Trim text cleanly to fit {targetPlatform.shortName} limit ({targetPlatform.maxChars} chars).
              </span>
            </div>

            <div 
              className="meter-box" 
              onClick={handleOptimizeHashtags}
              style={{ cursor: 'pointer', flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-instagram)' }}>
                <Hash size={18} />
                <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Hashtag Optimizer</span>
              </div>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                Group hashtags cleanly at the bottom & bound count to platform rules.
              </span>
            </div>

            <div 
              className="meter-box" 
              onClick={handleCleanWhitespace}
              style={{ cursor: 'pointer', flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-success)' }}>
                <AlignLeft size={18} />
                <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Clean Spacing</span>
              </div>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                Normalize double spaces, remove trailing tabs and extra line breaks.
              </span>
            </div>

            <div 
              className="meter-box" 
              onClick={handleTitleCase}
              style={{ cursor: 'pointer', flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-warning)' }}>
                <Type size={18} />
                <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Title Case</span>
              </div>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                Capitalize First Letter Of Each Word for headlines and headers.
              </span>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
