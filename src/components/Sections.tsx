import { useEffect, useRef, useState } from 'react';
import { Brain, Zap, Bot, Sparkles } from 'lucide-react';

interface SectionProps {
  children: React.ReactNode;
  id: string;
  label: string;
  title: string;
  icon: React.ReactNode;
}

export function Section({ children, id, label, title, icon }: SectionProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      className={`relative py-20 px-6 reveal ${visible ? 'visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 flex items-center gap-4">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{
              background: 'rgba(0,212,255,0.08)',
              border: '1px solid rgba(0,212,255,0.2)',
            }}
          >
            {icon}
          </div>
          <div>
            <p className="section-label">{label}</p>
            <h2 className="section-title text-2xl md:text-3xl text-white">{title}</h2>
          </div>
          <div
            className="flex-1 h-px ml-4"
            style={{ background: 'linear-gradient(to right, rgba(0,212,255,0.3), transparent)' }}
          />
        </div>
        {children}
      </div>
    </section>
  );
}

export function AboutSection() {
  const items = [
    'AI powered tools',
    'Automation',
    'Developer utilities',
    'Local LLMs',
    'GitHub',
    'Open Source',
    'Creative Interfaces',
    'Experimental Projects',
  ];

  return (
    <Section id="about" label="// 01 — IDENTITY" title="About Me" icon={<Brain size={18} className="text-cyan-400" />}>
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="glass rounded-xl p-6 glass-hover">
          <p className="text-gray-300 leading-relaxed mb-4">
            I'm <span className="glow-text-cyan font-semibold">Mr Tarek</span>, a Computer Engineer and
            AI Developer from Bangladesh. I build intelligent tools that push the boundary of what's
            possible with local AI, automation, and creative interfaces.
          </p>
          <p className="text-gray-400 leading-relaxed">
            My focus is on creating practical, open-source utilities that leverage the power of LLMs
            and automation to make development faster, smarter, and more enjoyable.
          </p>
        </div>

        <div className="glass rounded-xl p-6">
          <p className="font-mono text-xs text-gray-500 mb-4">// FOCUS_AREAS</p>
          <div className="grid grid-cols-2 gap-3">
            {items.map((item, i) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm text-gray-300"
                style={{ animation: `fade-in-up 0.5s ease forwards`, animationDelay: `${i * 0.08}s`, opacity: 0 }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: i % 2 === 0 ? '#00d4ff' : '#00ff41', boxShadow: '0 0 4px currentColor' }}
                />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

export function AIStackSection() {
  const stack = [
    { name: 'ChatGPT', color: '#00d4ff' },
    { name: 'Claude', color: '#ff6b35' },
    { name: 'Gemini', color: '#4285f4' },
    { name: 'Ollama', color: '#00ff41' },
    { name: 'GitHub Copilot', color: '#00d4ff' },
    { name: 'Local LLM', color: '#00ff41' },
    { name: 'Qwen', color: '#7c3aed' },
    { name: 'Continue', color: '#00d4ff' },
    { name: 'LM Studio', color: '#ff6b35' },
  ];

  return (
    <Section id="stack" label="// 02 — AI STACK" title="AI Arsenal" icon={<Bot size={18} className="text-cyan-400" />}>
      <div className="flex flex-wrap gap-4">
        {stack.map((item, i) => (
          <div
            key={item.name}
            className="glass rounded-lg px-5 py-3 glass-hover cursor-default"
            style={{ animation: `fade-in-up 0.5s ease forwards`, animationDelay: `${i * 0.06}s`, opacity: 0 }}
          >
            <div className="flex items-center gap-3">
              <span
                className="w-2 h-2 rounded-full"
                style={{ background: item.color, boxShadow: `0 0 8px ${item.color}` }}
              />
              <span className="font-mono text-sm text-gray-200">{item.name}</span>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function ProgrammingSection() {
  const langs = [
    { name: 'Python', level: 90, color: '#3776ab' },
    { name: 'JavaScript', level: 85, color: '#f7df1e' },
    { name: 'TypeScript', level: 80, color: '#3178c6' },
    { name: 'Node.js', level: 82, color: '#339933' },
    { name: 'HTML', level: 88, color: '#e34f26' },
    { name: 'CSS', level: 85, color: '#1572b6' },
    { name: 'Tailwind CSS', level: 87, color: '#06b6d4' },
    { name: 'Bash', level: 75, color: '#4eaa25' },
    { name: 'JSON', level: 90, color: '#00d4ff' },
    { name: 'YAML', level: 80, color: '#cb171e' },
    { name: 'Markdown', level: 88, color: '#00ff41' },
  ];

  return (
    <Section id="programming" label="// 03 — LANGUAGES" title="Programming" icon={<Zap size={18} className="text-cyan-400" />}>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {langs.map((lang, i) => (
          <div
            key={lang.name}
            className="glass rounded-lg p-4 glass-hover"
            style={{ animation: `fade-in-up 0.5s ease forwards`, animationDelay: `${i * 0.05}s`, opacity: 0 }}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-mono text-sm text-gray-200">{lang.name}</span>
              <span className="font-mono text-xs text-gray-500">{lang.level}%</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${lang.level}%`, background: `linear-gradient(90deg, ${lang.color}, #00d4ff)` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function ToolsSection() {
  const editors = ['VS Code', 'Codex', 'Claude Code', 'OpenCode', 'Antigravity'];
  const oses = [
    { name: 'macOS', icon: '🍎' },
    { name: 'Windows', icon: '🪟' },
    { name: 'Android', icon: '🤖' },
  ];
  const platforms = ['GitHub', 'GitHub Actions', 'Docker', 'Railway', 'Vercel'];
  const device = { name: 'MacBook Air M1 (2020)', chip: 'Apple M1', ram: '8GB RAM' };

  return (
    <Section id="tools" label="// 04 — ENVIRONMENT" title="Developer Tools" icon={<Sparkles size={18} className="text-cyan-400" />}>
      <div className="grid md:grid-cols-2 gap-6">
        {/* Editors */}
        <div className="glass rounded-xl p-6">
          <p className="font-mono text-xs text-gray-500 mb-4">// EDITORS</p>
          <div className="flex flex-wrap gap-3">
            {editors.map((e) => (
              <span key={e} className="tag-cyan">{e}</span>
            ))}
          </div>
        </div>

        {/* OS */}
        <div className="glass rounded-xl p-6">
          <p className="font-mono text-xs text-gray-500 mb-4">// OPERATING_SYSTEMS</p>
          <div className="flex flex-wrap gap-3">
            {oses.map((o) => (
              <div key={o.name} className="flex items-center gap-2 px-4 py-2 rounded-lg glass glass-hover">
                <span className="text-lg">{o.icon}</span>
                <span className="font-mono text-sm text-gray-200">{o.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Platforms */}
        <div className="glass rounded-xl p-6">
          <p className="font-mono text-xs text-gray-500 mb-4">// PLATFORMS</p>
          <div className="flex flex-wrap gap-3">
            {platforms.map((p) => (
              <span key={p} className="tag-green">{p}</span>
            ))}
          </div>
        </div>

        {/* Device */}
        <div className="glass rounded-xl p-6">
          <p className="font-mono text-xs text-gray-500 mb-4">// DEVICE</p>
          <div className="space-y-2">
            <div className="font-mono text-sm text-gray-200">{device.name}</div>
            <div className="flex gap-4">
              <span className="tag-cyan">{device.chip}</span>
              <span className="tag-green">{device.ram}</span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function ProjectsSection() {
  const projects = [
    {
      name: 'Project X Downloader',
      desc: 'Advanced media downloader with AI-assisted metadata extraction and batch processing.',
      tags: ['Python', 'Automation', 'AI'],
      icon: '⬇️',
    },
    {
      name: 'AI Experiments',
      desc: 'Collection of experimental AI projects — local LLMs, prompt engineering, and neural interfaces.',
      tags: ['AI', 'LLM', 'Python'],
      icon: '🧠',
    },
    {
      name: 'Automation Scripts',
      desc: 'Workflow automation utilities that eliminate repetitive tasks and boost productivity.',
      tags: ['Bash', 'Python', 'Automation'],
      icon: '⚙️',
    },
    {
      name: 'Developer Utilities',
      desc: 'Open-source CLI tools and developer utilities designed to streamline the coding experience.',
      tags: ['Node.js', 'TypeScript', 'CLI'],
      icon: '🔧',
    },
  ];

  return (
    <Section id="projects" label="// 05 — BUILDS" title="Projects" icon={<Brain size={18} className="text-cyan-400" />}>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <div
            key={p.name}
            className="glass rounded-xl p-6 glass-hover group"
            style={{ animation: `fade-in-up 0.5s ease forwards`, animationDelay: `${i * 0.1}s`, opacity: 0 }}
          >
            <div className="flex items-start gap-4">
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl"
                style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.15)' }}
              >
                {p.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-orbitron text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition">
                  {p.name}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-3">{p.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="tag-cyan">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
