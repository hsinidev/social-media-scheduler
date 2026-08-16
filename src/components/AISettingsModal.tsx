import React, { useState } from 'react';
import { X, Settings, Key, Server, Check } from 'lucide-react';

interface AISettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AISettingsModal: React.FC<AISettingsModalProps> = ({ isOpen, onClose }) => {
  const [provider, setProvider] = useState<'gemini' | 'openai' | 'claude' | 'ollama'>('gemini');
  const [geminiKey, setGeminiKey] = useState('');
  const [openaiKey, setOpenaiKey] = useState('');
  const [claudeKey, setClaudeKey] = useState('');
  const [ollamaHost, setOllamaHost] = useState('http://localhost:11434');
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 select-none">
      <div className="bg-[#110f1c] border border-[#28233f] rounded-xl max-w-lg w-full p-5 space-y-4 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#28233f]">
          <div className="flex items-center space-x-2">
            <Settings className="w-5 h-5 text-[#ec4899]" />
            <h2 className="text-sm font-bold text-white font-mono uppercase tracking-wide">
              Social Media AI Schedulers & LLM Assistant
            </h2>
          </div>
          <button onClick={onClose} className="text-[#9ca3af] hover:text-white transition">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div>
            <label className="block text-[10px] text-[#9ca3af] font-mono uppercase font-bold mb-1.5">
              Primary Social Copy AI Model
            </label>
            <div className="grid grid-cols-4 gap-1 bg-[#08070d] p-1 rounded-lg border border-[#28233f] font-mono">
              {(['gemini', 'openai', 'claude', 'ollama'] as const).map((p) => (
                <button
                  type="button"
                  key={p}
                  onClick={() => setProvider(p)}
                  className={`py-1 text-center rounded capitalize transition text-[11px] font-bold ${
                    provider === p ? 'bg-[#8b5cf6] text-white' : 'text-[#9ca3af] hover:text-white'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {provider === 'gemini' && (
            <div className="space-y-1.5">
              <label className="block text-[10px] text-[#9ca3af] font-mono">
                Google Gemini API Key (gemini-1.5-flash High-Speed Viral Thread Assistant)
              </label>
              <div className="relative">
                <Key className="w-3.5 h-3.5 text-[#9ca3af] absolute left-2.5 top-2.5" />
                <input
                  type="password"
                  placeholder="AIzaSy..."
                  value={geminiKey}
                  onChange={(e) => setGeminiKey(e.target.value)}
                  className="w-full bg-[#08070d] text-xs text-white pl-8 pr-2.5 py-1.5 rounded border border-[#28233f] focus:outline-none focus:border-[#8b5cf6] font-mono"
                />
              </div>
            </div>
          )}

          {provider === 'openai' && (
            <div className="space-y-1.5">
              <label className="block text-[10px] text-[#9ca3af] font-mono">
                OpenAI API Key (gpt-4o-mini Thought-Leadership Creator)
              </label>
              <div className="relative">
                <Key className="w-3.5 h-3.5 text-[#9ca3af] absolute left-2.5 top-2.5" />
                <input
                  type="password"
                  placeholder="sk-proj-..."
                  value={openaiKey}
                  onChange={(e) => setOpenaiKey(e.target.value)}
                  className="w-full bg-[#08070d] text-xs text-white pl-8 pr-2.5 py-1.5 rounded border border-[#28233f] focus:outline-none focus:border-[#8b5cf6] font-mono"
                />
              </div>
            </div>
          )}

          {provider === 'claude' && (
            <div className="space-y-1.5">
              <label className="block text-[10px] text-[#9ca3af] font-mono">
                Anthropic API Key (claude-3-5-sonnet Longform Thread Formatter)
              </label>
              <div className="relative">
                <Key className="w-3.5 h-3.5 text-[#9ca3af] absolute left-2.5 top-2.5" />
                <input
                  type="password"
                  placeholder="sk-ant-..."
                  value={claudeKey}
                  onChange={(e) => setClaudeKey(e.target.value)}
                  className="w-full bg-[#08070d] text-xs text-white pl-8 pr-2.5 py-1.5 rounded border border-[#28233f] focus:outline-none focus:border-[#8b5cf6] font-mono"
                />
              </div>
            </div>
          )}

          {provider === 'ollama' && (
            <div className="space-y-1.5">
              <label className="block text-[10px] text-[#9ca3af] font-mono">
                Local Air-Gapped Ollama Endpoint (deepseek-r1 / llama3.2)
              </label>
              <div className="relative">
                <Server className="w-3.5 h-3.5 text-[#9ca3af] absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  value={ollamaHost}
                  onChange={(e) => setOllamaHost(e.target.value)}
                  className="w-full bg-[#08070d] text-xs text-white pl-8 pr-2.5 py-1.5 rounded border border-[#28233f] focus:outline-none focus:border-[#8b5cf6] font-mono"
                />
              </div>
            </div>
          )}

          <div className="pt-2 flex items-center justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded text-xs text-[#9ca3af] hover:text-white border border-[#28233f] transition font-mono"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center space-x-1.5 px-4 py-1.5 rounded bg-gradient-to-r from-[#ec4899] to-[#8b5cf6] text-white font-mono font-extrabold transition text-xs shadow-md shadow-purple-500/20"
            >
              {saved ? <Check className="w-3.5 h-3.5" /> : null}
              <span>{saved ? 'Saved' : 'Apply Configuration'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
