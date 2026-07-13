import { Github, Mail, Globe } from 'lucide-react';
import { Section } from './Sections';

export function ContactSection() {
  const languages = ['Bangla', 'English', 'Hindi', 'Urdu', 'Arabic'];

  return (
    <Section id="contact" label="// 09 — CONNECT" title="Contact" icon={<Globe size={18} className="text-cyan-400" />}>
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Links */}
        <div className="space-y-4">
          <a
            href="https://github.com/codex52"
            target="_blank"
            rel="noopener noreferrer"
            className="glass rounded-xl p-6 glass-hover flex items-center gap-4 group"
          >
            <div
              className="w-12 h-12 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(0,212,255,0.08)', border: '1px solid rgba(0,212,255,0.2)' }}
            >
              <Github size={20} className="text-cyan-400" />
            </div>
            <div>
              <p className="font-mono text-xs text-gray-500">GITHUB</p>
              <p className="font-orbitron text-sm text-white group-hover:text-cyan-400 transition">
                github.com/codex52
              </p>
            </div>
          </a>

          <a
            href="mailto:tarek@example.com"
            className="glass rounded-xl p-6 glass-hover flex items-center gap-4 group"
          >
            <div
              className="w-12 h-12 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(0,255,65,0.08)', border: '1px solid rgba(0,255,65,0.2)' }}
            >
              <Mail size={20} className="text-green-400" />
            </div>
            <div>
              <p className="font-mono text-xs text-gray-500">EMAIL</p>
              <p className="font-orbitron text-sm text-white group-hover:text-green-400 transition">
                Get in touch
              </p>
            </div>
          </a>
        </div>

        {/* Human Languages */}
        <div className="glass rounded-xl p-6">
          <p className="font-mono text-xs text-gray-500 mb-4">// HUMAN_LANGUAGES</p>
          <div className="flex flex-wrap gap-3">
            {languages.map((lang, i) => (
              <div
                key={lang}
                className="px-4 py-2 rounded-lg glass glass-hover"
                style={{ animation: `fade-in-up 0.5s ease forwards`, animationDelay: `${i * 0.08}s`, opacity: 0 }}
              >
                <span className="font-mono text-sm text-gray-200">{lang}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-16 pt-8 border-t border-cyan-900/20 text-center">
        <p className="font-mono text-xs text-gray-600 mb-2">
          // MR.TAREK — AI OPERATING SYSTEM v2.026
        </p>
        <p className="font-mono text-xs text-gray-700">
          Built with React, TypeScript, Tailwind CSS & a lot of vibes 💀
        </p>
        <div className="mt-4 flex items-center justify-center gap-2">
          <div className="status-dot" />
          <span className="font-mono text-xs text-gray-600">System operational</span>
        </div>
      </div>
    </Section>
  );
}
