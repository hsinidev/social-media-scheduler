import React, { useState } from 'react';
import { 
  SocialAccountInfo, 
  ScheduledPost 
} from './types/ipc';
import { 
  INITIAL_ACCOUNTS, 
  INITIAL_POSTS, 
  saveScheduledPost, 
  publishPostImmediately 
} from './services/tauri';
import { TopConnectedChannelsBar } from './components/TopConnectedChannelsBar';
import { LeftCalendarQueueSidebar } from './components/LeftCalendarQueueSidebar';
import { CenterMultiPlatformComposer } from './components/CenterMultiPlatformComposer';
import { RightPerformanceDrawer } from './components/RightPerformanceDrawer';
import { AISettingsModal } from './components/AISettingsModal';
import { DeveloperFooter } from './components/DeveloperFooter';

export const App: React.FC = () => {
  const [accounts] = useState<SocialAccountInfo[]>(INITIAL_ACCOUNTS);
  const [posts, setPosts] = useState<ScheduledPost[]>(INITIAL_POSTS);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(INITIAL_POSTS[0]?.id || null);
  const [isAISettingsOpen, setIsAISettingsOpen] = useState(false);

  const activePost = posts.find((p) => p.id === selectedPostId) || posts[0] || {
    id: 'DRAFT-NEW',
    content: '',
    scheduled_for: new Date().toISOString(),
    platforms: ['twitter', 'linkedin'],
    media_paths: [],
    status: 'draft',
  };

  const handleUpdateContent = (content: string) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === activePost.id ? { ...p, content } : p))
    );
  };

  const handleTogglePlatform = (plat: 'twitter' | 'linkedin' | 'instagram' | 'bluesky') => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === activePost.id) {
          const platforms = p.platforms.includes(plat)
            ? p.platforms.filter((x) => x !== plat)
            : [...p.platforms, plat];
          return { ...p, platforms };
        }
        return p;
      })
    );
  };

  const handlePublishNow = async () => {
    await publishPostImmediately(activePost.id);
    setPosts((prev) =>
      prev.map((p) => (p.id === activePost.id ? { ...p, status: 'published' } : p))
    );
  };

  const handleSchedule = async () => {
    await saveScheduledPost({ ...activePost, status: 'scheduled' });
    setPosts((prev) =>
      prev.map((p) => (p.id === activePost.id ? { ...p, status: 'scheduled' } : p))
    );
  };

  const handleNewDraft = () => {
    const newPost: ScheduledPost = {
      id: `POST-${Date.now()}`,
      content: 'Excited to announce our newest release! 🚀',
      scheduled_for: new Date(Date.now() + 86400000).toISOString(),
      platforms: ['twitter', 'linkedin'],
      media_paths: [],
      status: 'draft',
    };
    setPosts((prev) => [newPost, ...prev]);
    setSelectedPostId(newPost.id);
  };

  const scheduledCount = posts.filter((p) => p.status === 'scheduled').length;
  const dispatchedToday = posts.filter((p) => p.status === 'published').length;

  return (
    <div className="flex flex-col h-screen w-screen bg-[#08070d] text-[#faf5ff] overflow-hidden">
      {/* Top Command Bar */}
      <TopConnectedChannelsBar
        accounts={accounts}
        scheduledCount={scheduledCount}
        dispatchedToday={dispatchedToday}
        onNewDraft={handleNewDraft}
        onOpenAISettings={() => setIsAISettingsOpen(true)}
      />

      {/* Tri-Zone Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Calendar & Queue Sidebar */}
        <LeftCalendarQueueSidebar
          posts={posts}
          selectedPostId={activePost.id}
          onSelectPost={(post) => setSelectedPostId(post.id)}
        />

        {/* Center Multi-Platform Composer & Live Preview */}
        <CenterMultiPlatformComposer
          post={activePost}
          onUpdateContent={handleUpdateContent}
          onTogglePlatform={handleTogglePlatform}
          onPublishNow={handlePublishNow}
          onSchedule={handleSchedule}
        />

        {/* Right Analytics & Exporters Drawer */}
        <RightPerformanceDrawer
          posts={posts}
          accounts={accounts}
        />
      </div>

      {/* Developer Footer */}
      <DeveloperFooter />

      {/* AI Settings Modal */}
      <AISettingsModal
        isOpen={isAISettingsOpen}
        onClose={() => setIsAISettingsOpen(false)}
      />
    </div>
  );
};
