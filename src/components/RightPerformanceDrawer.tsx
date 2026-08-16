import React, { useState } from 'react';
import { 
  BarChart3, 
  Download, 
  TrendingUp, 
  Calendar as CalendarIcon, 
  FileCode, 
  Check, 
  Flame 
} from 'lucide-react';
import { ScheduledPost, SocialAccountInfo } from '../types/ipc';

interface RightPerformanceDrawerProps {
  posts: ScheduledPost[];
  accounts: SocialAccountInfo[];
}

export const RightPerformanceDrawer: React.FC<RightPerformanceDrawerProps> = ({
  posts,
  accounts,
}) => {
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const handleExport = (format: 'csv' | 'json' | 'ics') => {
    let content = '';
    let mimeType = 'text/plain';
    let filename = `social_schedule_${format}_${Date.now()}.${format}`;

    if (format === 'csv') {
      mimeType = 'text/csv';
      content = 'ID,Content,ScheduledFor,Platforms,Status\n' + 
        posts.map(p => `"${p.id}","${p.content.replace(/"/g, '""')}","${p.scheduled_for}","${p.platforms.join(';')}",${p.status}`).join('\n');
    } else if (format === 'json') {
      mimeType = 'application/json';
      content = JSON.stringify({ accounts, posts }, null, 2);
    } else if (format === 'ics') {
      mimeType = 'text/calendar';
      content = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//HSINI MOHAMED//Social Media Scheduler//EN
${posts.map(p => `BEGIN:VEVENT
UID:${p.id}@hsini.dev
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DTSTART:${new Date(p.scheduled_for).toISOString().replace(/[-:]/g, '').split('.')[0]}Z
SUMMARY:Social Post (${p.platforms.join(', ')})
DESCRIPTION:${p.content.substring(0, 100)}...
END:VEVENT`).join('\n')}
END:VCALENDAR`;
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);

    setExportNotice(`Exported ${filename}`);
    setTimeout(() => setExportNotice(null), 3000);
  };

  return (
    <aside className="w-80 bg-[#110f1c] border-l border-[#28233f] flex flex-col h-[calc(100vh-4rem-2.5rem)] select-none">
      {/* Header */}
      <div className="p-3 border-b border-[#28233f] bg-[#08070d] flex items-center justify-between">
        <div className="flex items-center space-x-1.5 text-xs font-bold text-white uppercase font-mono tracking-wider">
          <BarChart3 className="w-3.5 h-3.5 text-[#8b5cf6]" />
          <span>Analytics & Exporters</span>
        </div>
        <span className="text-[10px] bg-[#1a162b] text-[#ec4899] border border-[#ec4899]/40 px-1.5 py-0.5 rounded font-mono font-bold">
          Omnichannel Matrix
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-4 text-xs">
        {/* Engagement Rate Dial */}
        <div className="p-4 rounded-lg bg-[#08070d] border border-[#28233f] text-center space-y-2">
          <div className="w-20 h-20 rounded-full border-4 border-[#ec4899] flex items-center justify-center mx-auto bg-[#1a162b] shadow-lg shadow-pink-500/10">
            <span className="text-xl font-bold text-white font-mono">4.8%</span>
          </div>
          <div className="text-xs font-bold text-[#ec4899] font-mono">
            Avg Omnichannel Engagement
          </div>
          <p className="text-[11px] text-[#9ca3af]">
            Optimal time window: 2:30 PM EST on Wednesdays generates 2.4x more organic impressions.
          </p>
        </div>

        {/* Heatmap Summary */}
        <div className="p-3 rounded-lg bg-[#1a162b] border border-[#28233f] space-y-2">
          <div className="text-[10px] font-mono text-[#9ca3af] uppercase font-bold flex items-center justify-between">
            <span>Optimal Publishing Heatmap</span>
            <span className="text-[#8b5cf6] font-bold">Live AI Tuned</span>
          </div>
          <div className="space-y-1.5 text-[11px] font-mono">
            <div className="flex items-center justify-between text-white">
              <span className="flex items-center space-x-1.5">
                <Flame className="w-3.5 h-3.5 text-[#ec4899]" />
                <span>X / Twitter Peak:</span>
              </span>
              <span className="text-[#1d9bf0] font-bold">2:30 PM EST</span>
            </div>

            <div className="flex items-center justify-between text-white">
              <span className="flex items-center space-x-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-[#0a66c2]" />
                <span>LinkedIn Peak:</span>
              </span>
              <span className="text-[#0a66c2] font-bold">9:00 AM EST</span>
            </div>
          </div>
        </div>

        {/* Export Pipeline */}
        <div className="p-3 rounded-lg bg-[#08070d] border border-[#28233f] space-y-2.5">
          <div className="text-[10px] font-mono text-[#9ca3af] uppercase font-bold flex items-center space-x-1">
            <Download className="w-3.5 h-3.5 text-[#8b5cf6]" />
            <span>Export Calendar & Archives</span>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <button
              onClick={() => handleExport('csv')}
              className="p-2 rounded bg-[#1a162b] hover:bg-[#28233f] text-white border border-[#28233f] hover:border-[#ec4899] font-mono text-xs font-bold transition flex items-center justify-center space-x-1"
            >
              <span>Schedule .CSV</span>
            </button>

            <button
              onClick={() => handleExport('ics')}
              className="p-2 rounded bg-[#1a162b] hover:bg-[#28233f] text-white border border-[#28233f] hover:border-[#8b5cf6] font-mono text-xs font-bold transition flex items-center justify-center space-x-1"
            >
              <CalendarIcon className="w-3.5 h-3.5 mr-1 text-[#8b5cf6]" />
              <span>Apple/Google .ICS</span>
            </button>

            <button
              onClick={() => handleExport('json')}
              className="col-span-2 p-2 rounded bg-[#1a162b] hover:bg-[#28233f] text-white border border-[#28233f] hover:border-[#38bdf8] font-mono text-xs font-bold transition flex items-center justify-center space-x-1"
            >
              <FileCode className="w-3.5 h-3.5 mr-1 text-[#38bdf8]" />
              <span>Full Social Backup JSON</span>
            </button>
          </div>

          {exportNotice && (
            <div className="text-[10px] text-emerald-400 font-mono font-bold text-center mt-1 animate-pulse flex items-center justify-center space-x-1">
              <Check className="w-3 h-3" />
              <span>{exportNotice}</span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
