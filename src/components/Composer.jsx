import React, { useState } from 'react';
import { 
  Smile, 
  Hash, 
  FileText, 
  Wand2, 
  Trash2, 
  Copy, 
  Check, 
  Globe,
  Layers,
  ChevronDown
} from 'lucide-react';
import { PLATFORMS } from '../data/platformRules';
import { PRESET_TEMPLATES, CATEGORIZED_HASHTAGS, CATEGORIZED_EMOJIS } from '../data/templates';
import MediaUploader from './MediaUploader';

export default function Composer({
  masterText,
  setMasterText,
  platformOverrides,
  setPlatformOverrides,
  activePlatforms,
  activeTab,
  setActiveTab,
  mediaList,
  onAddMedia,
  onRemoveMedia,
  onSelectSampleMedia,
  onOpenSmartTools
}) {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showHashtagPicker, setShowHashtagPicker] = useState(false);
  const [showTemplatePicker, setShowTemplatePicker] = useState(false);
  const [copiedNotice, setCopiedNotice] = useState(false);

  // Get current active text depending on Master or Platform tab
  const isMaster = activeTab === 'master';
  const currentText = isMaster ? masterText : (platformOverrides[activeTab] ?? masterText);

  const handleTextChange = (e) => {
    const val = e.target.value;
    if (isMaster) {
      setMasterText(val);
    } else {
      setPlatformOverrides(prev => ({
        ...prev,
        [activeTab]: val
      }));
    }
  };

  const insertAtCursor = (insertedText) => {
    const newText = currentText + (currentText.length > 0 && !currentText.endsWith(' ') ? ' ' : '') + insertedText;
    if (isMaster) {
      setMasterText(newText);
    } else {
      setPlatformOverrides(prev => ({
        ...prev,
        [activeTab]: newText
      }));
    }
  };

  const handleApplyTemplate = (template) => {
    if (isMaster) {
      setMasterText(template.content);
    } else {
      setPlatformOverrides(prev => ({
        ...prev,
        [activeTab]: template.content
      }));
    }
    setShowTemplatePicker(false);
  };

  const handleClear = () => {
    if (isMaster) {
      setMasterText('');
    } else {
      setPlatformOverrides(prev => ({
        ...prev,
        [activeTab]: ''
      }));
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(currentText);
    setCopiedNotice(true);
    setTimeout(() => setCopiedNotice(false), 2000);
  };

  return (
    <div className="glass-card composer-card">
      {/* Mode & Tab Bar */}
      <div className="composer-tabs">
        <button
          className={`tab-btn ${isMaster ? 'active' : ''}`}
          onClick={() => setActiveTab('master')}
        >
          <Globe size={16} />
          <span>Master Text (Synced)</span>
        </button>

        {activePlatforms.map((key) => {
          const platform = PLATFORMS[key];
          const hasOverride = platformOverrides[key] !== undefined && platformOverrides[key] !== masterText;
          return (
            <button
              key={key}
              className={`tab-btn ${activeTab === key ? 'active' : ''}`}
              onClick={() => setActiveTab(key)}
            >
              <Layers size={14} color={platform.color} />
              <span>{platform.shortName}</span>
              {hasOverride && (
                <span style={{ 
                  width: '6px', 
                  height: '6px', 
                  borderRadius: '50%', 
                  background: 'var(--accent-primary)' 
                }} />
              )}
            </button>
          );
        })}
      </div>

      {/* Composer Input Area */}
      <div className="composer-body">
        {/* Override info notice */}
        {!isMaster && (
          <div style={{ 
            fontSize: '0.8rem', 
            color: 'var(--text-secondary)', 
            background: 'var(--bg-card-hover)',
            padding: '8px 12px',
            borderRadius: 'var(--radius-sm)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <span>
              Customizing override for <strong>{PLATFORMS[activeTab]?.name}</strong>
            </span>
            {platformOverrides[activeTab] !== undefined && (
              <button 
                onClick={() => {
                  const copy = { ...platformOverrides };
                  delete copy[activeTab];
                  setPlatformOverrides(copy);
                }}
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  color: 'var(--color-danger)', 
                  cursor: 'pointer', 
                  fontSize: '0.78rem',
                  fontWeight: 600
                }}
              >
                Reset to Master
              </button>
            )}
          </div>
        )}

        <div className="textarea-wrapper">
          <textarea
            className="composer-textarea"
            placeholder={
              isMaster 
                ? "Write your main post caption here... It will automatically sync to all selected platforms!"
                : `Write tailored content specifically for ${PLATFORMS[activeTab]?.name}...`
            }
            value={currentText}
            onChange={handleTextChange}
          />
        </div>

        {/* Media Attachments Section */}
        <MediaUploader
          mediaList={mediaList}
          onAddMedia={onAddMedia}
          onRemoveMedia={onRemoveMedia}
          onSelectSampleMedia={onSelectSampleMedia}
          activePlatforms={activePlatforms}
          platformRules={PLATFORMS}
        />

        {/* Rich Formatting Toolbar */}
        <div className="toolbar">
          <div className="toolbar-group" style={{ position: 'relative' }}>
            {/* Emoji Picker Button */}
            <button 
              className="toolbar-btn"
              onClick={() => {
                setShowEmojiPicker(!showEmojiPicker);
                setShowHashtagPicker(false);
                setShowTemplatePicker(false);
              }}
            >
              <Smile size={16} />
              <span>Emojis</span>
            </button>

            {/* Emojis Popover */}
            {showEmojiPicker && (
              <div className="popover-menu" style={{ width: '280px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>Emoji Picker</span>
                  <button style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }} onClick={() => setShowEmojiPicker(false)}>✕</button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '200px', overflowY: 'auto' }}>
                  {Object.entries(CATEGORIZED_EMOJIS).map(([category, emojis]) => (
                    <div key={category}>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{category}</span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '2px' }}>
                        {emojis.map((emoji) => (
                          <button
                            key={emoji}
                            onClick={() => {
                              insertAtCursor(emoji);
                              setShowEmojiPicker(false);
                            }}
                            style={{ 
                              background: 'transparent', 
                              border: 'none', 
                              fontSize: '1.2rem', 
                              cursor: 'pointer',
                              padding: '2px 4px',
                              borderRadius: '4px'
                            }}
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Hashtag Library Button */}
            <button 
              className="toolbar-btn"
              onClick={() => {
                setShowHashtagPicker(!showHashtagPicker);
                setShowEmojiPicker(false);
                setShowTemplatePicker(false);
              }}
            >
              <Hash size={16} />
              <span>Hashtags</span>
            </button>

            {/* Hashtag Popover */}
            {showHashtagPicker && (
              <div className="popover-menu" style={{ width: '320px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>Hashtag Library</span>
                  <button style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }} onClick={() => setShowHashtagPicker(false)}>✕</button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '220px', overflowY: 'auto' }}>
                  {Object.entries(CATEGORIZED_HASHTAGS).map(([category, tags]) => (
                    <div key={category}>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{category}</span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '2px' }}>
                        {tags.map((tag) => (
                          <button
                            key={tag}
                            onClick={() => {
                              insertAtCursor(tag);
                            }}
                            style={{ 
                              background: 'var(--bg-card-hover)', 
                              border: '1px solid var(--border-color)', 
                              fontSize: '0.78rem', 
                              cursor: 'pointer',
                              padding: '3px 8px',
                              borderRadius: '12px',
                              color: 'var(--accent-primary)',
                              fontWeight: 500
                            }}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Templates Selector */}
            <button 
              className="toolbar-btn"
              onClick={() => {
                setShowTemplatePicker(!showTemplatePicker);
                setShowEmojiPicker(false);
                setShowHashtagPicker(false);
              }}
            >
              <FileText size={16} />
              <span>Templates</span>
              <ChevronDown size={12} />
            </button>

            {/* Templates Popover */}
            {showTemplatePicker && (
              <div className="popover-menu" style={{ width: '300px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>Presets</span>
                  <button style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }} onClick={() => setShowTemplatePicker(false)}>✕</button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {PRESET_TEMPLATES.map((tmpl) => (
                    <button
                      key={tmpl.id}
                      onClick={() => handleApplyTemplate(tmpl)}
                      style={{
                        padding: '8px 10px',
                        background: 'var(--bg-card-hover)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-sm)',
                        textAlign: 'left',
                        cursor: 'pointer',
                        color: 'var(--text-primary)',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '2px'
                      }}
                    >
                      <span>{tmpl.title}</span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 400 }}>
                        {tmpl.category}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Smart Tools Trigger */}
            <button className="toolbar-btn" onClick={onOpenSmartTools}>
              <Wand2 size={16} color="var(--accent-primary)" />
              <span>Smart Utilities</span>
            </button>
          </div>

          <div className="toolbar-group">
            <button className="toolbar-btn" onClick={handleCopy} title="Copy current text">
              {copiedNotice ? <Check size={16} color="var(--color-success)" /> : <Copy size={16} />}
              <span>{copiedNotice ? 'Copied!' : 'Copy'}</span>
            </button>

            <button className="toolbar-btn" onClick={handleClear} title="Clear text">
              <Trash2 size={16} color="var(--color-danger)" />
              <span>Clear</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
