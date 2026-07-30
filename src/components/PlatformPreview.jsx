import React, { useState } from 'react';
import { PLATFORMS } from '../data/platformRules';
import { 
  MessageCircle, 
  Repeat, 
  Heart, 
  Share2, 
  Bookmark, 
  ThumbsUp, 
  MoreHorizontal, 
  CheckCircle,
  Hash
} from 'lucide-react';
import { SocialIcon } from './SocialIcons';

export default function PlatformPreview({
  activePlatforms,
  masterText,
  platformOverrides,
  mediaList,
  userProfile,
  postConfig
}) {
  const [activePreviewTab, setActivePreviewTab] = useState(activePlatforms[0] || 'twitter');

  // Ensure activePreviewTab is valid
  const currentKey = activePlatforms.includes(activePreviewTab) ? activePreviewTab : activePlatforms[0] || 'twitter';
  const platform = PLATFORMS[currentKey] || PLATFORMS.twitter;
  const postText = platformOverrides[currentKey] ?? masterText;

  // Dynamic user handle per platform or fallback
  const userHandle = userProfile?.handles?.[currentKey] || platform.defaultHandle;
  const authorName = userProfile?.name || 'User Account';
  const avatarUrl = userProfile?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80';
  const isVerified = userProfile?.isVerified ?? true;

  // Format text to highlight #hashtags and @mentions
  const renderFormattedText = (text) => {
    if (!text) return <span style={{ opacity: 0.5, fontStyle: 'italic' }}>Your post preview will appear here...</span>;

    const parts = text.split(/(\s+)/);
    return parts.map((part, index) => {
      if (part.startsWith('#') && part.length > 1) {
        return (
          <span key={index} className="post-hashtag" style={{ color: platform.color }}>
            {part}
          </span>
        );
      }
      if (part.startsWith('@') && part.length > 1) {
        return (
          <span key={index} className="post-mention" style={{ color: platform.color }}>
            {part}
          </span>
        );
      }
      return part;
    });
  };

  return (
    <div className="preview-pane">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <div className="selector-title" style={{ margin: 0 }}>Interactive Platform Previews</div>
        {postConfig?.postId && (
          <span style={{ fontSize: '0.72rem', background: 'var(--bg-card-hover)', border: '1px solid var(--border-color)', padding: '2px 8px', borderRadius: '12px', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>
            Post ID: {postConfig.postId}
          </span>
        )}
      </div>

      {/* Preview Tabs */}
      <div className="preview-tabs">
        {activePlatforms.map((key) => {
          const p = PLATFORMS[key];
          return (
            <button
              key={key}
              className={`preview-tab-btn ${currentKey === key ? 'active' : ''}`}
              onClick={() => setActivePreviewTab(key)}
            >
              <SocialIcon platform={key} size={14} color={currentKey === key ? p.color : 'currentColor'} />
              <span>{p.shortName}</span>
            </button>
          );
        })}
      </div>

      {/* Authentic Social Card Mockup */}
      <div className="social-card">
        {/* Author Header */}
        <div className="card-author">
          <img
            src={avatarUrl}
            alt={authorName}
            className="author-avatar"
          />
          <div className="author-meta">
            <div className="author-name">
              <span>{authorName}</span>
              {isVerified && (
                <CheckCircle size={14} color={platform.color} fill={platform.color} style={{ color: '#fff' }} />
              )}
            </div>
            <span className="author-handle">
              {userHandle} • Just now
            </span>
          </div>
          <div style={{ marginLeft: 'auto', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <MoreHorizontal size={18} />
          </div>
        </div>

        {/* Post Text Body */}
        <div className="post-text">
          {renderFormattedText(postText)}
        </div>

        {/* Media Attachments Layout */}
        {mediaList.length > 0 && (
          <div className={`post-media-grid media-grid-${Math.min(4, mediaList.length)}`}>
            {mediaList.slice(0, 4).map((media, idx) => (
              <img key={media.id || `media_${idx}`} src={media.url} alt="Post media" className="media-item-img" />
            ))}
          </div>
        )}

        {/* Platform Specific Footer Actions */}
        {currentKey === 'twitter' && (
          <div className="post-actions">
            <div className="action-item"><MessageCircle size={16} /> <span>12</span></div>
            <div className="action-item"><Repeat size={16} /> <span>48</span></div>
            <div className="action-item"><Heart size={16} /> <span>245</span></div>
            <div className="action-item"><Bookmark size={16} /></div>
            <div className="action-item"><Share2 size={16} /></div>
          </div>
        )}

        {currentKey === 'linkedin' && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: 'var(--text-secondary)', paddingBottom: '8px' }}>
              <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#0A66C2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ThumbsUp size={10} color="#fff" />
              </div>
              <span>{authorName} and others</span>
            </div>
            <div className="post-actions">
              <div className="action-item"><ThumbsUp size={16} /> <span>Like</span></div>
              <div className="action-item"><MessageCircle size={16} /> <span>Comment</span></div>
              <div className="action-item"><Repeat size={16} /> <span>Repost</span></div>
              <div className="action-item"><Share2 size={16} /> <span>Send</span></div>
            </div>
          </div>
        )}

        {currentKey === 'instagram' && (
          <div className="post-actions" style={{ justifyContent: 'flex-start', gap: '16px' }}>
            <div className="action-item"><Heart size={20} color="#E4405F" /></div>
            <div className="action-item"><MessageCircle size={20} /></div>
            <div className="action-item"><Share2 size={20} /></div>
            <div className="action-item" style={{ marginLeft: 'auto' }}><Bookmark size={20} /></div>
          </div>
        )}

        {currentKey === 'facebook' && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-secondary)', paddingBottom: '8px' }}>
              <span>👍 ❤️ 89 reactions</span>
              <span>14 comments • 5 shares</span>
            </div>
            <div className="post-actions">
              <div className="action-item"><ThumbsUp size={16} /> <span>Like</span></div>
              <div className="action-item"><MessageCircle size={16} /> <span>Comment</span></div>
              <div className="action-item"><Share2 size={16} /> <span>Share</span></div>
            </div>
          </div>
        )}

        {currentKey === 'threads' && (
          <div className="post-actions" style={{ justifyContent: 'flex-start', gap: '18px' }}>
            <div className="action-item"><Heart size={18} /></div>
            <div className="action-item"><MessageCircle size={18} /></div>
            <div className="action-item"><Repeat size={18} /></div>
            <div className="action-item"><Share2 size={18} /></div>
          </div>
        )}
      </div>
    </div>
  );
}
