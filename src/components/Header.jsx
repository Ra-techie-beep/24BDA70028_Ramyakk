import React from 'react';
import { 
  Sparkles, 
  Sun, 
  Moon, 
  Send, 
  Clock, 
  FolderOpen, 
  CheckCircle2, 
  AlertCircle,
  Wand2,
  User,
  Fingerprint,
  LogOut
} from 'lucide-react';

export default function Header({
  theme,
  setTheme,
  onOpenDrafts,
  onOpenSchedule,
  onPublish,
  overallStatus,
  draftsCount,
  scheduledCount,
  onOpenSmartTools,
  userProfile,
  postConfig,
  onOpenProfileConfig,
  onLogout
}) {
  return (
    <header className="header">
      <div className="brand" style={{ gap: '12px' }}>
        <div className="brand-icon">
          <Sparkles size={20} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>SocialComposer</span>
            <small style={{ fontSize: '0.65em', opacity: 0.7, padding: '2px 6px', background: 'rgba(99,102,241,0.2)', borderRadius: '4px', textTransform: 'uppercase' }}>V2.0</small>
          </div>
          {userProfile?.id && (
            <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>
              {userProfile.name} &bull; <code>{userProfile.id}</code>
            </span>
          )}
        </div>
      </div>

      <div className="header-actions">
        {/* Dynamic Profile & Account Configurator Button */}
        <button 
          className="btn btn-secondary"
          onClick={onOpenProfileConfig}
          title="Configure Dynamic User ID, Handles & Post Metadata"
        >
          <Fingerprint size={16} color="var(--accent-primary)" />
          <span>Profile & IDs</span>
        </button>

        {/* Readiness Badge */}
        <div 
          className={`alert-item ${overallStatus.isValid ? 'success' : 'error'}`}
          style={{ padding: '6px 12px', borderRadius: '20px', cursor: 'default' }}
        >
          {overallStatus.isValid ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
          <span style={{ fontWeight: 600, fontSize: '0.82rem' }}>
            {overallStatus.isValid ? 'Ready to Publish' : `${overallStatus.totalErrors} Error(s)`}
          </span>
        </div>

        {/* Smart Tools Trigger */}
        <button 
          className="btn btn-secondary" 
          onClick={onOpenSmartTools}
          title="Smart Text Utilities & Auto-Trim"
        >
          <Wand2 size={16} />
          <span>Smart Tools</span>
        </button>

        {/* Drafts Drawer Trigger */}
        <button className="btn btn-outline" onClick={onOpenDrafts}>
          <FolderOpen size={16} />
          <span>Drafts</span>
          {draftsCount > 0 && (
            <span style={{ background: 'var(--accent-primary)', color: '#fff', fontSize: '0.72rem', padding: '2px 6px', borderRadius: '10px', fontWeight: 700 }}>
              {draftsCount}
            </span>
          )}
        </button>

        {/* Schedule Button */}
        <button className="btn btn-secondary" onClick={onOpenSchedule}>
          <Clock size={16} />
          <span>Schedule</span>
          {scheduledCount > 0 && (
            <span style={{ background: 'var(--color-warning)', color: '#000', fontSize: '0.72rem', padding: '2px 6px', borderRadius: '10px', fontWeight: 700 }}>
              {scheduledCount}
            </span>
          )}
        </button>

        {/* Publish Button */}
        <button 
          className="btn btn-primary" 
          onClick={onPublish}
          disabled={!overallStatus.isValid}
        >
          <Send size={16} />
          <span>Publish Now</span>
        </button>

        {/* Theme Toggle */}
        <button 
          className="btn-icon" 
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          title="Toggle Light / Dark theme"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Logout */}
        {onLogout && (
          <button
            className="btn-icon"
            onClick={onLogout}
            title="Sign out"
            style={{ color: 'var(--color-danger)' }}
          >
            <LogOut size={18} />
          </button>
        )}
      </div>
    </header>
  );
}
