import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import Header from './components/Header';
import PlatformSelector from './components/PlatformSelector';
import Composer from './components/Composer';
import ValidationPanel from './components/ValidationPanel';
import PlatformPreview from './components/PlatformPreview';
import SmartToolsModal from './components/SmartToolsModal';
import ScheduleModal from './components/ScheduleModal';
import DraftsDrawer from './components/DraftsDrawer';
import ProfileSettingsModal from './components/ProfileSettingsModal';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import { AuthProvider, useAuth } from './context/AuthContext';
import { PLATFORMS, validatePost } from './data/platformRules';
import { generateId, createInitialProfile, createInitialPostConfig } from './utils/idGenerator';
import { CheckCircle2, BookmarkPlus } from 'lucide-react';

/* ─── Dashboard (protected content) ────────────────────────────── */
function Dashboard() {
  const { currentUser, logout } = useAuth();

  // Theme State
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  // Build profile from the logged-in user, fallback to default
  const [userProfile, setUserProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('social_composer_user_profile');
      const base = saved ? JSON.parse(saved) : createInitialProfile();
      // Overlay the authenticated user's name and uid
      return {
        ...base,
        id: currentUser?.uid || base.id,
        name: currentUser?.name || base.name,
      };
    } catch {
      return createInitialProfile();
    }
  });

  const [postConfig, setPostConfig] = useState(() => {
    try {
      const saved = localStorage.getItem('social_composer_post_config');
      return saved ? JSON.parse(saved) : createInitialPostConfig();
    } catch {
      return createInitialPostConfig();
    }
  });

  const [selectedPlatforms, setSelectedPlatforms] = useState(['twitter', 'linkedin', 'instagram']);

  const [masterText, setMasterText] = useState(
    "🚀 Launching our new Dynamic Social Media Composer!\n\nDraft once, preview instantly, and validate constraints across Twitter, LinkedIn, Instagram, Facebook & Threads in real-time.\n\n✨ Real-time character rings\n⚡ Interactive social card previews\n🎨 Smart non-AI formatting tools\n\n#BuildInPublic #SocialMedia #WebDev #ReactJS"
  );
  const [platformOverrides, setPlatformOverrides] = useState({});
  const [activeTab, setActiveTab] = useState('master');
  const [mediaList, setMediaList] = useState([
    {
      id: generateId('med'),
      name: 'Workspace Setup',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80'
    }
  ]);

  const [drafts, setDrafts] = useState(() => {
    try {
      const saved = localStorage.getItem('social_composer_drafts');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [scheduledPosts, setScheduledPosts] = useState(() => {
    try {
      const saved = localStorage.getItem('social_composer_scheduled');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isSmartToolsOpen, setIsSmartToolsOpen] = useState(false);
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [isDraftsDrawerOpen, setIsDraftsDrawerOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [publishSuccessBanner, setPublishSuccessBanner] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('social_composer_user_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('social_composer_post_config', JSON.stringify(postConfig));
  }, [postConfig]);

  useEffect(() => {
    localStorage.setItem('social_composer_drafts', JSON.stringify(drafts));
  }, [drafts]);

  useEffect(() => {
    localStorage.setItem('social_composer_scheduled', JSON.stringify(scheduledPosts));
  }, [scheduledPosts]);

  const togglePlatform = (key) => {
    if (selectedPlatforms.includes(key)) {
      if (selectedPlatforms.length === 1) return;
      setSelectedPlatforms(selectedPlatforms.filter((p) => p !== key));
      if (activeTab === key) setActiveTab('master');
    } else {
      setSelectedPlatforms([...selectedPlatforms, key]);
    }
  };

  const selectAllPlatforms = () => setSelectedPlatforms(Object.keys(PLATFORMS));
  const clearAllPlatforms = () => setSelectedPlatforms(['twitter']);

  const handleAddMedia = (mediaItem) => setMediaList((prev) => [...prev, mediaItem]);
  const handleRemoveMedia = (id) => setMediaList((prev) => prev.filter((m) => m.id !== id));
  const handleSelectSampleMedia = (sample) => {
    setMediaList((prev) => [
      ...prev,
      { id: generateId('med'), name: sample.name, type: sample.type, url: sample.url }
    ]);
  };

  const overallValidation = selectedPlatforms.reduce(
    (acc, key) => {
      const text = platformOverrides[key] ?? masterText;
      const res = validatePost(key, text, mediaList);
      if (!res.isValid) { acc.isValid = false; acc.totalErrors += res.errors.length; }
      acc.totalWarnings += res.warnings.length;
      return acc;
    },
    { isValid: true, totalErrors: 0, totalWarnings: 0 }
  );

  const handleSaveDraft = () => {
    const newDraft = {
      id: generateId('draft'),
      userId: userProfile.id,
      postId: postConfig.postId,
      masterText,
      platformOverrides,
      activePlatforms: selectedPlatforms,
      mediaList,
      createdAt: Date.now()
    };
    setDrafts((prev) => [newDraft, ...prev]);
    triggerToast(`Draft ${newDraft.id} saved successfully!`);
  };

  const handleLoadDraft = (draft) => {
    setMasterText(draft.masterText);
    setPlatformOverrides(draft.platformOverrides || {});
    setSelectedPlatforms(draft.activePlatforms || ['twitter']);
    setMediaList(draft.mediaList || []);
    triggerToast(`Draft ${draft.id} loaded into composer`);
  };

  const handleDeleteDraft = (id) => setDrafts((prev) => prev.filter((d) => d.id !== id));

  const handleSchedulePost = (scheduleData) => {
    const newScheduled = {
      id: generateId('sched'),
      userId: userProfile.id,
      postId: postConfig.postId,
      masterText,
      platformOverrides,
      activePlatforms: selectedPlatforms,
      mediaList,
      scheduleData,
      createdAt: Date.now()
    };
    setScheduledPosts((prev) => [newScheduled, ...prev]);
    triggerToast(`Post scheduled for ${scheduleData.date} at ${scheduleData.time}!`);
  };

  const handleDeleteScheduled = (id) => setScheduledPosts((prev) => prev.filter((s) => s.id !== id));

  const handlePublishNow = () => {
    if (!overallValidation.isValid) return;
    confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } });
    triggerToast(`🚀 Post ${postConfig.postId} published to ${selectedPlatforms.map(p => PLATFORMS[p].shortName).join(', ')}!`);
  };

  const triggerToast = (msg) => {
    setPublishSuccessBanner(msg);
    setTimeout(() => setPublishSuccessBanner(''), 4000);
  };

  const handleApplySmartText = (newText) => {
    if (activeTab === 'master') {
      setMasterText(newText);
    } else {
      setPlatformOverrides((prev) => ({ ...prev, [activeTab]: newText }));
    }
  };

  return (
    <div className="app-container">
      {publishSuccessBanner && (
        <div style={{
          position: 'fixed', top: '84px', right: '32px', zIndex: 300,
          background: 'linear-gradient(135deg, #10B981, #059669)',
          color: '#fff', padding: '12px 20px', borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-lg)', display: 'flex', alignItems: 'center',
          gap: '10px', fontWeight: 600, animation: 'modalIn 0.3s ease'
        }}>
          <CheckCircle2 size={20} />
          <span>{publishSuccessBanner}</span>
        </div>
      )}

      <Header
        theme={theme}
        setTheme={setTheme}
        onOpenDrafts={() => setIsDraftsDrawerOpen(true)}
        onOpenSchedule={() => setIsScheduleOpen(true)}
        onPublish={handlePublishNow}
        overallStatus={overallValidation}
        draftsCount={drafts.length}
        scheduledCount={scheduledPosts.length}
        onOpenSmartTools={() => setIsSmartToolsOpen(true)}
        userProfile={userProfile}
        postConfig={postConfig}
        onOpenProfileConfig={() => setIsProfileModalOpen(true)}
        onLogout={logout}
      />

      <main className="main-content">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <PlatformSelector
            selectedPlatforms={selectedPlatforms}
            togglePlatform={togglePlatform}
            selectAll={selectAllPlatforms}
            clearAll={clearAllPlatforms}
          />
          <Composer
            masterText={masterText}
            setMasterText={setMasterText}
            platformOverrides={platformOverrides}
            setPlatformOverrides={setPlatformOverrides}
            activePlatforms={selectedPlatforms}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            mediaList={mediaList}
            onAddMedia={handleAddMedia}
            onRemoveMedia={handleRemoveMedia}
            onSelectSampleMedia={handleSelectSampleMedia}
            onOpenSmartTools={() => setIsSmartToolsOpen(true)}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button className="btn btn-outline" onClick={handleSaveDraft}>
              <BookmarkPlus size={16} />
              <span>Save Current Draft</span>
            </button>
          </div>
          <ValidationPanel
            activePlatforms={selectedPlatforms}
            masterText={masterText}
            platformOverrides={platformOverrides}
            mediaList={mediaList}
          />
        </div>
        <div>
          <PlatformPreview
            activePlatforms={selectedPlatforms}
            masterText={masterText}
            platformOverrides={platformOverrides}
            mediaList={mediaList}
            userProfile={userProfile}
            postConfig={postConfig}
          />
        </div>
      </main>

      <SmartToolsModal
        isOpen={isSmartToolsOpen}
        onClose={() => setIsSmartToolsOpen(false)}
        currentText={activeTab === 'master' ? masterText : (platformOverrides[activeTab] ?? masterText)}
        onApplyText={handleApplySmartText}
        activePlatforms={selectedPlatforms}
      />
      <ScheduleModal
        isOpen={isScheduleOpen}
        onClose={() => setIsScheduleOpen(false)}
        onSchedule={handleSchedulePost}
      />
      <DraftsDrawer
        isOpen={isDraftsDrawerOpen}
        onClose={() => setIsDraftsDrawerOpen(false)}
        drafts={drafts}
        scheduledPosts={scheduledPosts}
        onLoadDraft={handleLoadDraft}
        onDeleteDraft={handleDeleteDraft}
        onDeleteScheduled={handleDeleteScheduled}
      />
      <ProfileSettingsModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        userProfile={userProfile}
        setUserProfile={setUserProfile}
        postConfig={postConfig}
        setPostConfig={setPostConfig}
      />
    </div>
  );
}

/* ─── Root: handles auth routing ────────────────────────────────── */
function AppRoutes() {
  const { currentUser } = useAuth();
  const [view, setView] = useState('login'); // 'login' | 'signup'

  if (currentUser) return <Dashboard />;

  if (view === 'signup') {
    return <SignupPage onGoToLogin={() => setView('login')} />;
  }
  return <LoginPage onGoToSignup={() => setView('signup')} />;
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
