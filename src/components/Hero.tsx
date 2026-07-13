import { useState, useEffect, useRef } from 'react';
import { MapPin, Cpu, Github } from 'lucide-react';

const TYPING_TEXTS = [
  'AI Developer',
  'Automation Engineer',
  'Open Source',
  'Building The Future',
  'Vibe Coder 💀',
];

const ORBITING_ICONS = ['🤖', '⚙️', '🧠', '⚡', '🔮', '💻'];

export default function Hero() {
  const [displayed, setDisplayed] = useState('');
  const [textIdx, setTextIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [bootLines, setBootLines] = useState<string[]>([]);
  const portraitRef = useRef<HTMLDivElement>(null);

  // Typing animation
  useEffect(() => {
    const fullText = TYPING_TEXTS[textIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && displayed === fullText) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed === '') {
      setDeleting(false);
      setTextIdx((prev) => (prev + 1) % TYPING_TEXTS.length);
    } else {
      timeout = setTimeout(
        () => {
          setDisplayed((prev) =>
            deleting ? fullText.slice(0, prev.length - 1) : fullText.slice(0, prev.length + 1)
          );
        },
        deleting ? 50 : 100
      );
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, textIdx]);

  // Boot sequence
  useEffect(() => {
    const lines = [
      '> Initializing AI Core...',
      '> Loading neural pathways...',
      '> Connecting to GitHub API...',
      '> Fetching live stats...',
      '> System ready.',
    ];
    let i = 0;
    const interval = setInterval(() => {
      if (i < lines.length) {
        setBootLines((prev) => [...prev, lines[i]]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 600);
    return () => clearInterval(interval);
  }, []);

  // Floating particles around avatar
  useEffect(() => {
    const container = portraitRef.current;
    if (!container) return;
    const particles = container.querySelectorAll('.avatar-particle');
    particles.forEach((p, i) => {
      const angle = (i / particles.length) * Math.PI * 2;
      const radius = 120 + Math.random() * 30;
      const el = p as HTMLElement;
      el.style.left = `calc(50% + ${Math.cos(angle) * radius}px - 3px)`;
      el.style.top = `calc(50% + ${Math.sin(angle) * radius}px - 3px)`;
      el.style.animationDelay = `${i * 0.3}s`;
    });
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Portrait */}
        <div className="flex justify-center lg:justify-start order-2 lg:order-1">
          <div ref={portraitRef} className="relative" style={{ width: '320px', height: '320px' }}>
            {/* Orbiting rings */}
            <div
              className="absolute inset-0 rounded-full"
              style={{ border: '1px dashed rgba(0,212,255,0.15)', animation: 'border-spin 20s linear infinite' }}
            />
            <div
              className="absolute rounded-full"
              style={{
                inset: '20px',
                border: '1px dashed rgba(0,255,65,0.1)',
                animation: 'border-spin 15s linear infinite reverse',
              }}
            />

            {/* Orbiting icons */}
            {ORBITING_ICONS.map((icon, i) => (
              <div
                key={i}
                className="absolute text-lg"
                style={{
                  left: '50%',
                  top: '50%',
                  transformOrigin: 'center',
                  animation: `${i % 2 === 0 ? 'orbit' : 'orbit-reverse'} ${15 + i * 2}s linear infinite`,
                  animationDelay: `${i * 0.5}s`,
                }}
              >
                <span style={{ display: 'block', transform: 'translate(-50%,-50%)' }}>{icon}</span>
              </div>
            ))}

            {/* Floating particles */}
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={`p-${i}`}
                className="avatar-particle absolute w-1.5 h-1.5 rounded-full"
                style={{
                  background: i % 2 === 0 ? '#00d4ff' : '#00ff41',
                  boxShadow: '0 0 6px currentColor',
                  color: i % 2 === 0 ? '#00d4ff' : '#00ff41',
                  animation: 'float 3s ease-in-out infinite',
                }}
              />
            ))}

            {/* Avatar with glowing ring */}
            <div className="avatar-ring absolute inset-0" style={{ width: '280px', height: '280px', margin: 'auto' }}>
              <img
                src="/images/WhatsApp_Image_2026-07-11_at_22.46.32.jpeg"
                alt="Mr Tarek"
                className="avatar-img w-full h-full object-cover"
                style={{
                  width: '270px',
                  height: '270px',
                  margin: '5px',
                  filter: 'contrast(1.1) saturate(1.1) brightness(0.95)',
                }}
              />
            </div>

            {/* Glow behind avatar */}
            <div
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(0,212,255,0.15) 0%, transparent 70%)',
                filter: 'blur(20px)',
                animation: 'glow-pulse 3s ease-in-out infinite',
              }}
            />
          </div>
        </div>

        {/* Right: Info */}
        <div className="order-1 lg:order-2 space-y-6">
          {/* Boot terminal */}
          <div className="terminal max-w-md animate-fade-in">
            <div className="terminal-header">
              <div className="terminal-dot" style={{ background: '#ff5f56' }} />
              <div className="terminal-dot" style={{ background: '#ffbd2e' }} />
              <div className="terminal-dot" style={{ background: '#27c93f' }} />
              <span className="font-mono text-xs text-gray-500 ml-2">tarek@ai-core: ~</span>
            </div>
            <div className="p-4 h-28 overflow-hidden">
              {bootLines.map((line, i) => (
                <div
                  key={i}
                  className="font-mono text-xs leading-relaxed"
                  style={{ color: line.includes('ready') ? '#00ff41' : '#00d4ff' }}
                >
                  {line}
                </div>
              ))}
              <span className="font-mono text-xs cursor-blink" style={{ color: '#00d4ff' }}>
                _
              </span>
            </div>
          </div>

          {/* Name */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
            <p className="section-label mb-2">// AI OPERATING SYSTEM v2.026</p>
            <h1 className="font-orbitron text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
              <span className="gradient-text-white">MR </span>
              <span className="gradient-text-cyan">TAREK</span>
            </h1>
          </div>

          {/* Typing text */}
          <div
            className="animate-fade-in-up"
            style={{ animationDelay: '0.5s', animationFillMode: 'both' }}
          >
            <div className="font-mono text-xl md:text-2xl h-8">
              <span style={{ color: '#666' }}>$ </span>
              <span className="glow-text-cyan">{displayed}</span>
              <span className="cursor-blink" />
            </div>
          </div>

          {/* Tags */}
          <div
            className="flex flex-wrap gap-3 animate-fade-in-up"
            style={{ animationDelay: '0.7s', animationFillMode: 'both' }}
          >
            <span className="tag-cyan">Computer Engineer</span>
            <span className="tag-green">AI Developer</span>
            <span className="tag-cyan">Automation Engineer</span>
            <span className="tag-green">Open Source Enthusiast</span>
          </div>

          {/* Meta info */}
          <div
            className="flex flex-wrap gap-6 text-sm text-gray-400 animate-fade-in-up"
            style={{ animationDelay: '0.9s', animationFillMode: 'both' }}
          >
            <span className="flex items-center gap-2">
              <MapPin size={14} style={{ color: '#00d4ff' }} />
              Bangladesh
            </span>
            <span className="flex items-center gap-2">
              <Cpu size={14} style={{ color: '#00ff41' }} />
              MacBook Air M1
            </span>
            <a
              href="https://github.com/codex52"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-cyan-400 transition"
            >
              <Github size={14} style={{ color: '#00d4ff' }} />
              @codex52
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block">
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-xs text-gray-600 tracking-widest">SCROLL</span>
          <div
            className="w-px h-12"
            style={{
              background: 'linear-gradient(to bottom, #00d4ff, transparent)',
              animation: 'fade-in 1s ease infinite alternate',
            }}
          />
        </div>
      </div>
    </section>
  );
}
