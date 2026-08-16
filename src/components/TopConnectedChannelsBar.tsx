import React from 'react';
import { 
  Share2, 
  Settings, 
  Calendar, 
  Flame, 
  Plus 
} from 'lucide-react';
import { SocialAccountInfo } from '../types/ipc';

interface TopConnectedChannelsBarProps {
  accounts: SocialAccountInfo[];
  scheduledCount: number;
  dispatchedToday: number;
  onNewDraft: () => void;
  onOpenAISettings: () => void;
}

export const TopConnectedChannelsBar: React.FC<TopConnectedChannelsBarProps> = ({
  accounts,
  scheduledCount,
  dispatchedToday,
  onNewDraft,
  onOpenAISettings,
}) => {
  return (
    <header className="h-16 bg-[#110f1c] border-b border-[#28233f] px-4 flex items-center justify-between select-none relative z-20">
      {/* Brand & Social Command Identity */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-lg bg-[#08070d] border border-[#8b5cf6] flex items-center justify-center shadow-lg shadow-purple-500/10">
          <Share2 className="w-5 h-5 text-[#ec4899]" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-sm font-bold text-white tracking-wide uppercase font-mono">
              Vibrant Social Glow
            </h1>
            <span className="text-[10px] bg-[#1a162b] text-[#ec4899] border border-[#ec4899]/40 px-1.5 py-0.5 rounded font-mono font-semibold">
              SOC-18
            </span>
          </div>
          <p className="text-[11px] text-[#9ca3af] flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6] animate-pulse"></span>
            <span>Unified Social Media Scheduler & Native Publishing Daemon</span>
          </p>
        </div>
      </div>

      {/* Connected Channel Pills & Metrics */}
      <div className="hidden lg:flex items-center space-x-4">
        {/* Connected Channels Avatars */}
        <div className="flex items-center space-x-1.5 bg-[#08070d] px-3 py-1.5 rounded-lg border border-[#28233f]">
          <span className="text-[10px] text-[#9ca3af] font-mono uppercase font-bold mr-1">Active:</span>
          {accounts.map((acc) => (
            <div
              key={acc.id}
              className="flex items-center space-x-1 px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold border"
              style={{
                borderColor: acc.platform === 'twitter' ? '#1d9bf0' : acc.platform === 'linkedin' ? '#0a66c2' : acc.platform === 'instagram' ? '#ec4899' : '#38bdf8',
                backgroundColor: '#1a162b',
                color: acc.platform === 'twitter' ? '#1d9bf0' : acc.platform === 'linkedin' ? '#0a66c2' : acc.platform === 'instagram' ? '#ec4899' : '#38bdf8',
              }}
              title={`${acc.display_name} (${acc.account_handle})`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
              <span>{acc.account_handle}</span>
            </div>
          ))}
        </div>

        {/* Best Time Window Badge */}
        <div className="flex items-center space-x-2 bg-[#1a162b] px-3 py-1.5 rounded-lg border border-[#ec4899]/30 text-xs font-mono">
          <Flame className="w-4 h-4 text-[#ec4899] animate-bounce" />
          <div>
            <div className="text-[10px] text-[#9ca3af] uppercase font-bold">Optimal Window</div>
            <div className="text-xs font-bold text-[#ec4899]">2:30 PM EST Today</div>
          </div>
        </div>

        {/* Scheduled Count */}
        <div className="flex items-center space-x-2.5 bg-[#08070d] px-3 py-1.5 rounded-lg border border-[#28233f]">
          <Calendar className="w-4 h-4 text-[#8b5cf6]" />
          <div>
            <div className="text-[10px] text-[#9ca3af] uppercase font-mono font-bold">Queue / Today</div>
            <div className="text-xs font-bold text-[#faf5ff] font-mono">
              {scheduledCount} Scheduled • {dispatchedToday} Sent
            </div>
          </div>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex items-center space-x-2.5">
        <button
          onClick={onNewDraft}
          className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold bg-gradient-to-r from-[#ec4899] to-[#8b5cf6] hover:from-[#db2777] hover:to-[#7c3aed] text-white shadow-lg shadow-purple-500/20 transition"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Post Draft</span>
        </button>

        <button
          onClick={onOpenAISettings}
          className="p-1.5 bg-[#1a162b] hover:bg-[#28233f] text-[#9ca3af] hover:text-white border border-[#28233f] rounded-lg transition shadow-sm"
          title="Configure Multimodal AI Schedulers"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
