import React from 'react';
import { Globe, Github, Mail, ShieldCheck } from 'lucide-react';

export const DeveloperFooter: React.FC = () => {
  return (
    <footer className="h-10 bg-[#08070d] border-t border-[#28233f] px-4 flex items-center justify-between text-xs text-[#9ca3af] select-none relative z-20">
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-1.5">
          <img 
            src="/profile.png" 
            alt="HSINI MOHAMED" 
            className="w-5 h-5 rounded-full border border-[#8b5cf6] object-cover"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
          <span className="font-semibold text-white tracking-wide">HSINI MOHAMED</span>
        </div>
        <span className="text-[#28233f]">|</span>
        <span className="hidden sm:inline text-[11px] text-[#9ca3af]">Lead Systems Architect</span>
        <span className="text-[#28233f]">|</span>
        <div className="flex items-center space-x-1 text-[#8b5cf6] text-[11px]">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Vibrant Social Glow v0.1.0 • Offline Ready</span>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <a
          href="https://hsini.dev"
          target="_blank"
          rel="noreferrer"
          className="flex items-center space-x-1 text-white hover:text-[#ec4899] transition font-mono text-[11px]"
        >
          <Globe className="w-3.5 h-3.5 text-[#ec4899]" />
          <span>hsini.dev</span>
        </a>
        <a
          href="https://github.com/hsinidev"
          target="_blank"
          rel="noreferrer"
          className="text-[#9ca3af] hover:text-white transition"
          title="GitHub @hsinidev"
        >
          <Github className="w-3.5 h-3.5" />
        </a>
        <a
          href="mailto:contact@hsini.dev"
          className="text-[#9ca3af] hover:text-white transition"
          title="contact@hsini.dev"
        >
          <Mail className="w-3.5 h-3.5" />
        </a>
      </div>
    </footer>
  );
};
