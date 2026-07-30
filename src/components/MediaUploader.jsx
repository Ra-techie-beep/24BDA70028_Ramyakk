import React, { useRef } from 'react';
import { Image, Film, Plus, X, Library, AlertTriangle } from 'lucide-react';
import { SAMPLE_MEDIA_LIBRARY } from '../data/templates';
import { generateId } from '../utils/idGenerator';

export default function MediaUploader({ 
  mediaList, 
  onAddMedia, 
  onRemoveMedia, 
  onSelectSampleMedia,
  activePlatforms,
  platformRules
}) {
  const fileInputRef = useRef(null);
  const [showPresetModal, setShowPresetModal] = React.useState(false);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    files.forEach((file) => {
      const isVideo = file.type.startsWith('video/');
      const mediaItem = {
        id: generateId('med'),
        name: file.name,
        type: isVideo ? 'video' : 'image',
        url: URL.createObjectURL(file),
        file
      };
      onAddMedia(mediaItem);
    });
    e.target.value = '';
  };

  // Find min media limit among active platforms
  const minMediaLimit = Math.min(
    ...activePlatforms.map((p) => platformRules[p]?.maxMedia || 10)
  );

  return (
    <div style={{ marginTop: '8px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
          Media Attachments ({mediaList.length})
        </span>
        <button 
          className="btn btn-outline" 
          style={{ padding: '4px 10px', fontSize: '0.78rem' }}
          onClick={() => setShowPresetModal(true)}
        >
          <Library size={14} />
          <span>Preset Library</span>
        </button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        {/* Render Attached Media Thumbnails */}
        {mediaList.map((item) => (
          <div 
            key={item.id} 
            style={{
              position: 'relative',
              width: '84px',
              height: '84px',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              border: '1px solid var(--border-color-strong)',
              background: 'var(--bg-card-hover)'
            }}
          >
            {item.type === 'video' ? (
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000' }}>
                <Film size={24} color="#fff" />
              </div>
            ) : (
              <img src={item.url} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            )}

            {/* Remove button */}
            <button
              onClick={() => onRemoveMedia(item.id)}
              style={{
                position: 'absolute',
                top: '4px',
                right: '4px',
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                background: 'rgba(0,0,0,0.7)',
                color: '#fff',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <X size={12} />
            </button>
          </div>
        ))}

        {/* Add Button */}
        <button
          onClick={() => fileInputRef.current?.click()}
          style={{
            width: '84px',
            height: '84px',
            borderRadius: 'var(--radius-md)',
            border: '2px dashed var(--border-color-strong)',
            background: 'transparent',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '4px',
            transition: 'all var(--transition-fast)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--accent-primary)';
            e.currentTarget.style.color = 'var(--accent-primary)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-color-strong)';
            e.currentTarget.style.color = 'var(--text-secondary)';
          }}
        >
          <Plus size={20} />
          <span style={{ fontSize: '0.72rem', fontWeight: 600 }}>Upload</span>
        </button>

        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          multiple 
          accept="image/*,video/*" 
          style={{ display: 'none' }} 
        />
      </div>

      {/* Preset Media Modal */}
      {showPresetModal && (
        <div className="modal-overlay" onClick={() => setShowPresetModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">Select Stock Sample Media</span>
              <button className="btn-icon" onClick={() => setShowPresetModal(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="modal-body" style={{ gridTemplateColumns: '1fr 1fr', display: 'grid', gap: '12px' }}>
              {SAMPLE_MEDIA_LIBRARY.map((sample) => (
                <div 
                  key={sample.id}
                  onClick={() => {
                    onSelectSampleMedia({
                      ...sample,
                      id: generateId('med')
                    });
                    setShowPresetModal(false);
                  }}
                  style={{
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)'
                  }}
                >
                  <img src={sample.url} alt={sample.name} style={{ width: '100%', height: '110px', objectFit: 'cover' }} />
                  <div style={{ padding: '8px 10px', fontSize: '0.78rem', fontWeight: 600 }}>
                    {sample.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
