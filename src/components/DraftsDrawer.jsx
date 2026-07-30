import React, { useState } from 'react';
import { X, FolderOpen, Clock, Trash2, ArrowRight, Play } from 'lucide-react';
import { PLATFORMS } from '../data/platformRules';

export default function DraftsDrawer({
  isOpen,
  onClose,
  drafts,
  scheduledPosts,
  onLoadDraft,
  onDeleteDraft,
  onDeleteScheduled
}) {
  const [activeTab, setActiveTab] = useState('drafts');

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose} style={{ justifyContent: 'flex-end', padding: 0 }}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()} 
        style={{ 
          height: '100vh', 
          maxWidth: '420px', 
          borderRadius: '0', 
          display: 'flex', 
          flexDirection: 'column' 
        }}
      >
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FolderOpen size={20} color="var(--accent-primary)" />
            <span className="modal-title">Library & Queue</span>
          </div>
          <button className="btn-icon" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Drawer Tabs */}
        <div className="composer-tabs" style={{ padding: '0 12px' }}>
          <button 
            className={`tab-btn ${activeTab === 'drafts' ? 'active' : ''}`}
            onClick={() => setActiveTab('drafts')}
          >
            <span>Saved Drafts ({drafts.length})</span>
          </button>
          <button 
            className={`tab-btn ${activeTab === 'scheduled' ? 'active' : ''}`}
            onClick={() => setActiveTab('scheduled')}
          >
            <span>Scheduled ({scheduledPosts.length})</span>
          </button>
        </div>

        <div className="modal-body" style={{ flex: 1 }}>
          {activeTab === 'drafts' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {drafts.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-secondary)' }}>
                  <FolderOpen size={40} style={{ opacity: 0.4, marginBottom: '12px' }} />
                  <p>No saved drafts yet.</p>
                </div>
              ) : (
                drafts.map((draft) => (
                  <div key={draft.id} className="meter-box" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {new Date(draft.createdAt).toLocaleString()}
                      </span>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <button 
                          className="btn-icon" 
                          style={{ width: '28px', height: '28px' }}
                          onClick={() => {
                            onLoadDraft(draft);
                            onClose();
                          }}
                          title="Load into Composer"
                        >
                          <Play size={12} color="var(--accent-primary)" />
                        </button>
                        <button 
                          className="btn-icon" 
                          style={{ width: '28px', height: '28px' }}
                          onClick={() => onDeleteDraft(draft.id)}
                          title="Delete Draft"
                        >
                          <Trash2 size={12} color="var(--color-danger)" />
                        </button>
                      </div>
                    </div>
                    <p style={{ fontSize: '0.85rem', fontWeight: 500, lineClamp: 2, WebkitLineClamp: 2, display: '-webkit-box', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {draft.masterText || '(No text content)'}
                    </p>
                    <div style={{ display: 'flex', gap: '4px', marginTop: '4px' }}>
                      {draft.activePlatforms.map(key => (
                        <span key={key} style={{ fontSize: '0.7rem', padding: '2px 6px', borderRadius: '4px', background: PLATFORMS[key]?.bgColor, color: PLATFORMS[key]?.color, fontWeight: 700 }}>
                          {PLATFORMS[key]?.shortName}
                        </span>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'scheduled' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {scheduledPosts.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-secondary)' }}>
                  <Clock size={40} style={{ opacity: 0.4, marginBottom: '12px' }} />
                  <p>No posts in scheduled queue.</p>
                </div>
              ) : (
                scheduledPosts.map((item) => (
                  <div key={item.id} className="meter-box" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                      <span style={{ fontSize: '0.78rem', color: 'var(--color-warning)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={12} />
                        {item.scheduleData.date} at {item.scheduleData.time} ({item.scheduleData.timezone})
                      </span>
                      <button 
                        className="btn-icon" 
                        style={{ width: '28px', height: '28px' }}
                        onClick={() => onDeleteScheduled(item.id)}
                        title="Cancel Schedule"
                      >
                        <Trash2 size={12} color="var(--color-danger)" />
                      </button>
                    </div>
                    <p style={{ fontSize: '0.85rem', fontWeight: 500, lineClamp: 2, WebkitLineClamp: 2, display: '-webkit-box', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {item.masterText || '(No text content)'}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
