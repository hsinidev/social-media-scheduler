import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  Image as ImageIcon 
} from 'lucide-react';
import { ScheduledPost } from '../types/ipc';

interface LeftCalendarQueueSidebarProps {
  posts: ScheduledPost[];
  selectedPostId: string | null;
  onSelectPost: (post: ScheduledPost) => void;
}

export const LeftCalendarQueueSidebar: React.FC<LeftCalendarQueueSidebarProps> = ({
  posts,
  selectedPostId,
  onSelectPost,
}) => {
  const [viewMode, setViewMode] = useState<'timeline' | 'kanban'>('timeline');
  const [statusFilter, setStatusFilter] = useState<'all' | 'scheduled' | 'published'>('all');

  const filteredPosts = posts.filter((p) => {
    if (statusFilter === 'scheduled') return p.status === 'scheduled';
    if (statusFilter === 'published') return p.status === 'published';
    return true;
  });

  return (
    <aside className="w-96 bg-[#110f1c] border-r border-[#28233f] flex flex-col h-[calc(100vh-4rem-2.5rem)] select-none">
      {/* Header & View Mode Switcher */}
      <div className="p-3 border-b border-[#28233f] bg-[#08070d] space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1.5 text-xs font-bold text-white uppercase font-mono tracking-wider">
            <Calendar className="w-3.5 h-3.5 text-[#ec4899]" />
            <span>Publishing Calendar</span>
          </div>
          <span className="text-[10px] bg-[#1a162b] text-[#8b5cf6] border border-[#8b5cf6]/40 px-1.5 py-0.5 rounded font-mono font-bold">
            {posts.length} Total
          </span>
        </div>

        {/* View Mode Pills */}
        <div className="grid grid-cols-2 gap-1 bg-[#110f1c] p-1 rounded-lg border border-[#28233f] text-xs font-mono">
          <button
            onClick={() => setViewMode('timeline')}
            className={`py-1 text-center rounded capitalize transition text-[11px] font-bold ${
              viewMode === 'timeline' ? 'bg-[#8b5cf6] text-white' : 'text-[#9ca3af] hover:text-white'
            }`}
          >
            Week Timeline
          </button>
          <button
            onClick={() => setViewMode('kanban')}
            className={`py-1 text-center rounded capitalize transition text-[11px] font-bold ${
              viewMode === 'kanban' ? 'bg-[#8b5cf6] text-white' : 'text-[#9ca3af] hover:text-white'
            }`}
          >
            Kanban Queue
          </button>
        </div>

        {/* Status Filter */}
        <div className="flex gap-1 text-[10px] font-mono">
          {(['all', 'scheduled', 'published'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-2 py-0.5 rounded capitalize transition border ${
                statusFilter === s
                  ? 'bg-[#ec4899]/20 text-[#ec4899] border-[#ec4899]/50 font-bold'
                  : 'bg-[#1a162b] text-[#9ca3af] border-[#28233f] hover:text-white'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Post Cards Queue */}
      <div className="flex-1 overflow-y-auto p-2.5 space-y-2 text-xs">
        {filteredPosts.map((post) => {
          const isSelected = selectedPostId === post.id;
          const dateStr = new Date(post.scheduled_for).toLocaleString([], {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          });

          return (
            <div
              key={post.id}
              onClick={() => onSelectPost(post)}
              className={`p-3 rounded-lg border cursor-pointer transition space-y-2 ${
                isSelected
                  ? 'bg-[#1a162b] border-[#ec4899] shadow-lg shadow-pink-500/10'
                  : 'bg-[#08070d] border-[#28233f] hover:border-[#8b5cf6]/50 hover:bg-[#1a162b]/50'
              }`}
            >
              {/* Card Header: Timestamp & Status */}
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="flex items-center space-x-1 text-[#9ca3af]">
                  <Clock className="w-3 h-3 text-[#8b5cf6]" />
                  <span>{dateStr}</span>
                </span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ${
                    post.status === 'published'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                      : post.status === 'scheduled'
                      ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  }`}
                >
                  {post.status}
                </span>
              </div>

              {/* Card Snippet */}
              <p className="text-xs text-white line-clamp-2 leading-relaxed">
                {post.content}
              </p>

              {/* Target Platforms & Media Indicator */}
              <div className="flex items-center justify-between pt-1 border-t border-[#28233f]/60 text-[10px] font-mono">
                <div className="flex gap-1">
                  {post.platforms.map((plat) => (
                    <span
                      key={plat}
                      className="px-1.5 py-0.5 rounded uppercase text-[9px] font-bold"
                      style={{
                        backgroundColor: '#110f1c',
                        color: plat === 'twitter' ? '#1d9bf0' : plat === 'linkedin' ? '#0a66c2' : plat === 'instagram' ? '#ec4899' : '#38bdf8',
                        border: `1px solid ${plat === 'twitter' ? '#1d9bf0' : plat === 'linkedin' ? '#0a66c2' : plat === 'instagram' ? '#ec4899' : '#38bdf8'}40`,
                      }}
                    >
                      {plat}
                    </span>
                  ))}
                </div>

                {post.media_paths.length > 0 && (
                  <span className="flex items-center space-x-1 text-[#9ca3af]">
                    <ImageIcon className="w-3 h-3 text-[#ec4899]" />
                    <span>{post.media_paths.length} media</span>
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
};
