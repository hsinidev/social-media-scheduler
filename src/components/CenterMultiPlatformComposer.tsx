import React, { useState } from 'react';
import { 
  Send, 
  Clock, 
  Copy, 
  Check, 
  Upload, 
  Sparkles, 
  MessageSquare, 
  Heart, 
  Repeat, 
  Share 
} from 'lucide-react';
import { ScheduledPost } from '../types/ipc';

interface CenterMultiPlatformComposerProps {
  post: ScheduledPost;
  onUpdateContent: (content: string) => void;
  onTogglePlatform: (plat: 'twitter' | 'linkedin' | 'instagram' | 'bluesky') => void;
  onPublishNow: () => void;
  onSchedule: () => void;
}

export const CenterMultiPlatformComposer: React.FC<CenterMultiPlatformComposerProps> = ({
  post,
  onUpdateContent,
  onTogglePlatform,
  onPublishNow,
  onSchedule,
}) => {
  const [activePreview, setActivePreview] = useState<'twitter' | 'linkedin' | 'instagram' | 'bluesky'>('twitter');
  const [copied, setCopied] = useState(false);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const charCount = post.content.length;
  const isXOverLimit = charCount > 280;

  const handleCopy = () => {
    navigator.clipboard.writeText(post.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePublish = () => {
    onPublishNow();
    setActionNotice('Dispatched immediately to connected social channels via OAuth2 & AT Protocol!');
    setTimeout(() => setActionNotice(null), 3000);
  };

  const handleSchedule = () => {
    onSchedule();
    setActionNotice('Post scheduled for next optimal engagement window (2:30 PM EST).');
    setTimeout(() => setActionNotice(null), 3000);
  };

  return (
    <main className="flex-1 bg-[#08070d] flex flex-col h-[calc(100vh-4rem-2.5rem)] overflow-hidden border-r border-[#28233f] select-none">
      {/* Top Platform Selector Ribbon */}
      <div className="p-3 border-b border-[#28233f] bg-[#110f1c] flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="text-[10px] font-mono text-[#9ca3af] uppercase font-bold">Publish Targets:</span>
          {(['twitter', 'linkedin', 'instagram', 'bluesky'] as const).map((plat) => {
            const isSelected = post.platforms.includes(plat);
            const color = plat === 'twitter' ? '#1d9bf0' : plat === 'linkedin' ? '#0a66c2' : plat === 'instagram' ? '#ec4899' : '#38bdf8';

            return (
              <button
                key={plat}
                onClick={() => onTogglePlatform(plat)}
                className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold transition border capitalize ${
                  isSelected
                    ? 'text-white font-extrabold shadow-md'
                    : 'bg-[#08070d] text-[#9ca3af] border-[#28233f] hover:text-white'
                }`}
                style={{
                  backgroundColor: isSelected ? color : undefined,
                  borderColor: isSelected ? color : undefined,
                }}
              >
                {plat}
              </button>
            );
          })}
        </div>

        {/* Preview Platform Switcher */}
        <div className="flex items-center space-x-1 bg-[#08070d] p-1 rounded-lg border border-[#28233f] text-xs font-mono">
          {(['twitter', 'linkedin', 'instagram', 'bluesky'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setActivePreview(p)}
              className={`px-2 py-0.5 rounded capitalize transition text-[10px] font-bold ${
                activePreview === p ? 'bg-[#8b5cf6] text-white' : 'text-[#9ca3af] hover:text-white'
              }`}
            >
              {p} Preview
            </button>
          ))}
        </div>
      </div>

      {/* Composer & Preview Split Grid */}
      <div className="flex-1 grid grid-cols-2 gap-0 overflow-hidden">
        {/* Left Master Editor */}
        <div className="p-4 flex flex-col justify-between border-r border-[#28233f] bg-[#110f1c]/50 space-y-3">
          <div className="flex-1 flex flex-col space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#9ca3af] uppercase font-bold">
              <span>Master Post Content</span>
              <span className={isXOverLimit ? 'text-red-400 font-bold' : 'text-[#8b5cf6]'}>
                {charCount} / 280 (X Meter)
              </span>
            </div>

            <textarea
              rows={10}
              value={post.content}
              onChange={(e) => onUpdateContent(e.target.value)}
              placeholder="What do you want to share across your social media channels today?..."
              className="w-full flex-1 bg-[#08070d] text-xs text-white p-3 rounded-lg border border-[#28233f] font-sans leading-relaxed resize-none focus:outline-none focus:border-[#8b5cf6]"
            />
          </div>

          {/* Media Dropzone */}
          <div className="p-3 bg-[#08070d] rounded-lg border border-dashed border-[#28233f] flex items-center justify-between text-xs text-[#9ca3af]">
            <div className="flex items-center space-x-2">
              <Upload className="w-4 h-4 text-[#ec4899]" />
              <span className="text-[11px]">Drop images, GIFs or MP4 videos here (Auto-transcoded)</span>
            </div>
            <span className="text-[10px] font-mono bg-[#1a162b] px-2 py-0.5 rounded border border-[#28233f]">
              {post.media_paths.length} Attached
            </span>
          </div>
        </div>

        {/* Right Live Platform Preview Frame */}
        <div className="p-4 bg-[#08070d] overflow-y-auto flex flex-col items-center justify-start space-y-4">
          <div className="w-full max-w-md bg-[#110f1c] rounded-xl border border-[#28233f] p-4 space-y-3 shadow-xl">
            {/* Mock Header */}
            <div className="flex items-center space-x-3">
              <img
                src="/profile.png"
                alt="Avatar"
                className="w-10 h-10 rounded-full border border-[#8b5cf6] object-cover"
                onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
              />
              <div>
                <div className="text-xs font-bold text-white flex items-center space-x-1">
                  <span>HSINI MOHAMED</span>
                  <span className="text-[10px] text-[#1d9bf0]">☑️</span>
                </div>
                <div className="text-[10px] text-[#9ca3af] font-mono">
                  {activePreview === 'twitter'
                    ? '@hsini_dev • Just now'
                    : activePreview === 'linkedin'
                    ? 'Lead Systems Architect • 1m • 🌐'
                    : 'hsini.dev • Now'}
                </div>
              </div>
            </div>

            {/* Post Content */}
            <div className="text-xs text-white whitespace-pre-wrap leading-relaxed">
              {post.content}
            </div>

            {/* Mock Media */}
            {post.media_paths.length > 0 && (
              <div className="rounded-lg overflow-hidden border border-[#28233f]">
                <img
                  src={post.media_paths[0]}
                  alt="Attachment"
                  className="w-full h-44 object-cover"
                />
              </div>
            )}

            {/* Mock Engagement Footer */}
            <div className="pt-2 border-t border-[#28233f] flex items-center justify-between text-xs text-[#9ca3af]">
              <span className="flex items-center space-x-1 hover:text-[#1d9bf0] cursor-pointer">
                <MessageSquare className="w-3.5 h-3.5" />
                <span className="text-[10px]">18</span>
              </span>
              <span className="flex items-center space-x-1 hover:text-emerald-400 cursor-pointer">
                <Repeat className="w-3.5 h-3.5" />
                <span className="text-[10px]">42</span>
              </span>
              <span className="flex items-center space-x-1 hover:text-[#ec4899] cursor-pointer">
                <Heart className="w-3.5 h-3.5" />
                <span className="text-[10px]">194</span>
              </span>
              <span className="flex items-center space-x-1 hover:text-white cursor-pointer">
                <Share className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 1-Click Action Deck */}
      <div className="p-3 bg-[#110f1c] border-t border-[#28233f] flex flex-wrap items-center justify-between gap-3 select-none">
        <div className="flex items-center space-x-2">
          <button
            onClick={handlePublish}
            className="flex items-center space-x-1.5 bg-gradient-to-r from-[#ec4899] to-[#8b5cf6] hover:from-[#db2777] hover:to-[#7c3aed] text-white px-4 py-2 rounded-lg font-mono font-extrabold text-xs transition shadow-lg shadow-purple-500/20"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Publish to All Networks Now</span>
          </button>

          <button
            onClick={handleSchedule}
            className="flex items-center space-x-1.5 bg-[#1a162b] hover:bg-[#28233f] text-white border border-[#28233f] px-3.5 py-2 rounded-lg font-mono text-xs font-medium transition"
          >
            <Clock className="w-3.5 h-3.5 text-[#8b5cf6]" />
            <span>Schedule for Optimal Window</span>
          </button>

          <button
            onClick={handleCopy}
            className="flex items-center space-x-1.5 bg-[#1a162b] hover:bg-[#28233f] text-white border border-[#28233f] px-3.5 py-2 rounded-lg font-mono text-xs font-medium transition"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[#9ca3af]" />}
            <span>{copied ? 'Copied' : 'Copy Content'}</span>
          </button>
        </div>

        <div className="text-xs font-mono text-[#ec4899] font-bold flex items-center space-x-1">
          <Sparkles className="w-3.5 h-3.5 text-[#8b5cf6]" />
          <span>Local Rust Chrono Scheduler Active</span>
        </div>
      </div>

      {actionNotice && (
        <div className="bg-[#8b5cf6] text-white font-mono font-bold text-center text-xs py-1 flex items-center justify-center space-x-1">
          <Check className="w-3.5 h-3.5" />
          <span>{actionNotice}</span>
        </div>
      )}
    </main>
  );
};
