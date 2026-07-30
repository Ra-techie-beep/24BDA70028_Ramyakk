import React from 'react';
import { X, User, RefreshCw, CheckCircle, Hash, IdCard, ShieldCheck } from 'lucide-react';
import { generateId } from '../utils/idGenerator';

export default function ProfileSettingsModal({
  isOpen,
  onClose,
  userProfile,
  setUserProfile,
  postConfig,
  setPostConfig
}) {
  if (!isOpen) return null;

  const handleRegenerateUserId = () => {
    setUserProfile(prev => ({
      ...prev,
      id: generateId('usr')
    }));
  };

  const handleRegeneratePostId = () => {
    setPostConfig(prev => ({
      ...prev,
      postId: generateId('post'),
      campaignId: generateId('cmp')
    }));
  };

  const handleHandleChange = (platformKey, value) => {
    setUserProfile(prev => ({
      ...prev,
      handles: {
        ...prev.handles,
        [platformKey]: value
      }
    }));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '580px' }}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <IdCard size={20} color="var(--accent-primary)" />
            <span className="modal-title">Dynamic Profile & Interface Configurator</span>
          </div>
          <button className="btn-icon" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Active Identifiers Banner */}
          <div className="alert-item success" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <strong style={{ fontSize: '0.85rem' }}>Active System Identifiers:</strong>
              <div style={{ fontSize: '0.78rem', marginTop: '4px', opacity: 0.9 }}>
                User ID: <code>{userProfile.id}</code> | Post ID: <code>{postConfig.postId}</code>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button 
                className="btn btn-secondary" 
                onClick={handleRegenerateUserId}
                style={{ padding: '4px 8px', fontSize: '0.75rem' }}
                title="Generate new User ID"
              >
                <RefreshCw size={12} /> New User ID
              </button>
              <button 
                className="btn btn-secondary" 
                onClick={handleRegeneratePostId}
                style={{ padding: '4px 8px', fontSize: '0.75rem' }}
                title="Generate new Post ID"
              >
                <RefreshCw size={12} /> New Post ID
              </button>
            </div>
          </div>

          {/* User Profile Form */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <User size={16} /> User Account Identity
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                  User ID
                </label>
                <input
                  type="text"
                  value={userProfile.id}
                  onChange={(e) => setUserProfile(prev => ({ ...prev, id: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-card-hover)',
                    color: 'var(--text-primary)',
                    fontFamily: 'monospace',
                    fontSize: '0.85rem'
                  }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                  Display Name
                </label>
                <input
                  type="text"
                  value={userProfile.name}
                  onChange={(e) => setUserProfile(prev => ({ ...prev, name: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-card-hover)',
                    color: 'var(--text-primary)',
                    fontSize: '0.85rem'
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                  Avatar Image URL
                </label>
                <input
                  type="text"
                  value={userProfile.avatar}
                  onChange={(e) => setUserProfile(prev => ({ ...prev, avatar: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-card-hover)',
                    color: 'var(--text-primary)',
                    fontSize: '0.85rem'
                  }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                  Verified Badge
                </label>
                <button
                  type="button"
                  onClick={() => setUserProfile(prev => ({ ...prev, isVerified: !prev.isVerified }))}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    background: userProfile.isVerified ? 'rgba(16, 185, 129, 0.15)' : 'var(--bg-card-hover)',
                    color: userProfile.isVerified ? 'var(--color-success)' : 'var(--text-secondary)',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  <ShieldCheck size={16} />
                  <span>{userProfile.isVerified ? 'Verified ✓' : 'Standard'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Platform Specific Handles */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Hash size={16} /> Platform Specific Handles (Dynamic Props)
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {Object.entries(userProfile.handles || {}).map(([platform, handle]) => (
                <div key={platform}>
                  <label style={{ fontSize: '0.75rem', textTransform: 'capitalize', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '2px' }}>
                    {platform} Handle
                  </label>
                  <input
                    type="text"
                    value={handle}
                    onChange={(e) => handleHandleChange(platform, e.target.value)}
                    style={{
                      width: '100%',
                      padding: '6px 10px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-color)',
                      background: 'var(--bg-card-hover)',
                      color: 'var(--text-primary)',
                      fontSize: '0.82rem'
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Post & Campaign Metadata */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
              Post Metadata & Campaign IDs
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                  Post ID
                </label>
                <input
                  type="text"
                  value={postConfig.postId}
                  onChange={(e) => setPostConfig(prev => ({ ...prev, postId: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-card-hover)',
                    color: 'var(--text-primary)',
                    fontFamily: 'monospace',
                    fontSize: '0.82rem'
                  }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                  Campaign ID
                </label>
                <input
                  type="text"
                  value={postConfig.campaignId}
                  onChange={(e) => setPostConfig(prev => ({ ...prev, campaignId: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-card-hover)',
                    color: 'var(--text-primary)',
                    fontFamily: 'monospace',
                    fontSize: '0.82rem'
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-primary" onClick={onClose} style={{ width: '100%' }}>
            <CheckCircle size={16} />
            <span>Apply Dynamic Configuration</span>
          </button>
        </div>
      </div>
    </div>
  );
}
