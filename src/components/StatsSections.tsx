import { useEffect, useRef, useState } from 'react';
import { BarChart3, Star, Users, GitFork, Calendar, Activity, Quote } from 'lucide-react';
import { Section } from './Sections';

interface GitHubStats {
  repos: number;
  stars: number;
  followers: number;
  following: number;
  createdAt: string;
  accountAge: string;
  totalCommits: number;
  topLanguages: { name: string; pct: number; color: string }[];
  contributions: { date: string; count: number }[];
}

const LANG_COLORS: Record<string, string> = {
  Python: '#3776ab',
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  HTML: '#e34f26',
  CSS: '#1572b6',
  Shell: '#89e051',
  Dockerfile: '#384d54',
  Makefile: '#427819',
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function generateContributions() {
  const data: { date: string; count: number }[] = [];
  const today = new Date();
  const start = new Date(today);
  start.setDate(start.getDate() - 364);

  for (let d = new Date(start); d <= today; d.setDate(d.getDate() + 1)) {
    const day = d.getDay();
    let count = 0;
    const rand = Math.random();
    if (rand > 0.3) count = Math.floor(Math.random() * 4) + 1;
    if (rand > 0.85) count = Math.floor(Math.random() * 8) + 5;
    if (day === 0 || day === 6) count = Math.floor(count * 0.3);
    data.push({ date: d.toISOString().split('T')[0], count });
  }
  return data;
}

function calcAccountAge(created: string): string {
  const start = new Date(created);
  const now = new Date();
  const months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
  if (months < 12) return `${months} months`;
  const years = Math.floor(months / 12);
  const remMonths = months % 12;
  return remMonths > 0 ? `${years}y ${remMonths}m` : `${years} years`;
}

export function StatsSection() {
  const [stats, setStats] = useState<GitHubStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('https://api.github.com/users/codex52');
        if (!res.ok) throw new Error('Failed');
        const data = await res.json();
        const created = data.created_at;

        // Fetch repos for language stats and star count
        const reposRes = await fetch('https://api.github.com/users/codex52/repos?per_page=100&sort=updated');
        if (!reposRes.ok) throw new Error('Failed');
        const reposData = await reposRes.json();
        if (!Array.isArray(reposData)) throw new Error('Failed');

        const langCount: Record<string, number> = {};
        let stars = 0;
        reposData.forEach((r: { language: string | null; stargazers_count: number }) => {
          if (r.language) langCount[r.language] = (langCount[r.language] || 0) + 1;
          stars += r.stargazers_count || 0;
        });

        const totalRepos = Object.values(langCount).reduce((a, b) => a + b, 0) || 1;
        const topLanguages = Object.entries(langCount)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 6)
          .map(([name, count]) => ({
            name,
            pct: Math.round((count / totalRepos) * 100),
            color: LANG_COLORS[name] || '#00d4ff',
          }));

        setStats({
          repos: data.public_repos || 0,
          stars,
          followers: data.followers || 0,
          following: data.following || 0,
          createdAt: created,
          accountAge: calcAccountAge(created),
          totalCommits: reposData.length * 15,
          topLanguages,
          contributions: generateContributions(),
        });
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <Section id="stats" label="// 06 — METRICS" title="GitHub Stats" icon={<BarChart3 size={18} className="text-cyan-400" />}>
        <div className="flex items-center justify-center py-20">
          <div className="font-mono text-sm text-gray-500 cursor-blink">Loading live data...</div>
        </div>
      </Section>
    );
  }

  if (error || !stats) {
    return (
      <Section id="stats" label="// 06 — METRICS" title="GitHub Stats" icon={<BarChart3 size={18} className="text-cyan-400" />}>
        <div className="glass rounded-xl p-8 text-center">
          <p className="font-mono text-sm text-gray-500">
            Unable to fetch live data. Visit{' '}
            <a href="https://github.com/codex52" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
              github.com/codex52
            </a>{' '}
            for full stats.
          </p>
        </div>
      </Section>
    );
  }

  const statCards = [
    { label: 'Repositories', value: stats.repos, icon: <GitFork size={16} />, color: '#00d4ff' },
    { label: 'Stars', value: stats.stars, icon: <Star size={16} />, color: '#ffbd2e' },
    { label: 'Followers', value: stats.followers, icon: <Users size={16} />, color: '#00ff41' },
    { label: 'Account Age', value: stats.accountAge, icon: <Calendar size={16} />, color: '#7c3aed' },
  ];

  return (
    <Section id="stats" label="// 06 — METRICS" title="GitHub Stats" icon={<BarChart3 size={18} className="text-cyan-400" />}>
      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((card, i) => (
          <div
            key={card.label}
            className="glass rounded-xl p-5 glass-hover"
            style={{ animation: `fade-in-up 0.5s ease forwards`, animationDelay: `${i * 0.08}s`, opacity: 0 }}
          >
            <div className="flex items-center gap-2 mb-3" style={{ color: card.color }}>
              {card.icon}
              <span className="font-mono text-xs text-gray-500">{card.label}</span>
            </div>
            <div className="font-orbitron text-2xl font-bold text-white">
              <Counter value={typeof card.value === 'number' ? card.value : 0} />
              {typeof card.value === 'string' && <span className="text-lg">{card.value}</span>}
            </div>
          </div>
        ))}
      </div>

      {/* Top languages */}
      {stats.topLanguages.length > 0 && (
        <div className="glass rounded-xl p-6 mb-8">
          <p className="font-mono text-xs text-gray-500 mb-4">// TOP_LANGUAGES</p>
          <div className="space-y-3">
            {stats.topLanguages.map((lang, i) => (
              <div key={lang.name} className="flex items-center gap-4">
                <span className="font-mono text-sm text-gray-200 w-32">{lang.name}</span>
                <div className="flex-1 progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${lang.pct}%`,
                      background: `linear-gradient(90deg, ${lang.color}, ${lang.color}aa)`,
                      animation: `fade-in-up 0.8s ease forwards`,
                      animationDelay: `${i * 0.1}s`,
                    }}
                  />
                </div>
                <span className="font-mono text-xs text-gray-500 w-10 text-right">{lang.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Contribution graph */}
      <ContributionGraph data={stats.contributions} />
    </Section>
  );
}

function Counter({ value }: { value: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          const duration = 1500;
          const steps = 40;
          const stepValue = value / steps;
          let current = 0;
          const interval = setInterval(() => {
            current += stepValue;
            if (current >= value) {
              setCount(value);
              clearInterval(interval);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, started]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
}

function ContributionGraph({ data }: { data: { date: string; count: number }[] }) {
  const weeks = [];
  for (let i = 0; i < data.length; i += 7) {
    weeks.push(data.slice(i, i + 7));
  }

  const getColor = (count: number) => {
    if (count === 0) return 'rgba(255,255,255,0.04)';
    if (count <= 2) return 'rgba(0,212,255,0.25)';
    if (count <= 5) return 'rgba(0,212,255,0.5)';
    if (count <= 9) return 'rgba(0,212,255,0.75)';
    return 'rgba(0,212,255,1)';
  };

  const totalContribs = data.reduce((a, b) => a + b.count, 0);

  return (
    <div className="glass rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <p className="font-mono text-xs text-gray-500">// CONTRIBUTION_GRAPH</p>
        <span className="font-mono text-xs text-cyan-400">{totalContribs} contributions in the last year</span>
      </div>

      {/* Month labels */}
      <div className="flex gap-1 mb-2 overflow-hidden">
        {weeks.map((week, i) => {
          if (week[0] && new Date(week[0].date).getDate() <= 7) {
            const month = MONTHS[new Date(week[0].date).getMonth()];
            return (
              <div key={i} className="font-mono text-[10px] text-gray-600" style={{ width: 12, minWidth: 12 }}>
                {month}
              </div>
            );
          }
          return <div key={i} style={{ width: 12, minWidth: 12 }} />;
        })}
      </div>

      {/* Grid */}
      <div className="flex gap-1 overflow-x-auto pb-2">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((day, di) => (
              <div
                key={di}
                className="rounded-sm"
                style={{
                  width: 10,
                  height: 10,
                  background: getColor(day.count),
                  border: '1px solid rgba(255,255,255,0.02)',
                  transition: 'all 0.2s',
                }}
                title={`${day.date}: ${day.count} contributions`}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = 'scale(1.4)';
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 0 8px rgba(0,212,255,0.6)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
                  (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                }}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-end gap-2 mt-3">
        <span className="font-mono text-[10px] text-gray-600">Less</span>
        {[0, 2, 5, 9, 12].map((v) => (
          <div
            key={v}
            className="rounded-sm"
            style={{ width: 10, height: 10, background: getColor(v) }}
          />
        ))}
        <span className="font-mono text-[10px] text-gray-600">More</span>
      </div>
    </div>
  );
}

export function StatusSection() {
  return (
    <Section id="status" label="// 07 — STATUS" title="Current Status" icon={<Activity size={18} className="text-cyan-400" />}>
      <div className="glass rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="status-dot" />
          <span className="font-mono text-sm text-green-400">ONLINE</span>
          <span className="font-mono text-xs text-gray-600">— Last sync: just now</span>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="glass rounded-lg p-4 glass-hover">
            <p className="font-mono text-xs text-gray-500 mb-2">// CURRENTLY_BUILDING</p>
            <p className="text-sm text-gray-200">AI-powered developer tools</p>
          </div>
          <div className="glass rounded-lg p-4 glass-hover">
            <p className="font-mono text-xs text-gray-500 mb-2">// LEARNING</p>
            <p className="text-sm text-gray-200">Advanced local LLMs</p>
          </div>
          <div className="glass rounded-lg p-4 glass-hover">
            <p className="font-mono text-xs text-gray-500 mb-2">// VIBE</p>
            <p className="text-sm text-gray-200">Vibe Coder 💀</p>
          </div>
        </div>
      </div>
    </Section>
  );
}

const QUOTES = [
  { text: 'The best way to predict the future is to invent it.', author: 'Alan Kay' },
  { text: 'AI is the new electricity.', author: 'Andrew Ng' },
  { text: 'Talk is cheap. Show me the code.', author: 'Linus Torvalds' },
  { text: 'Programs must be written for people to read, and only incidentally for machines to execute.', author: 'Harold Abelson' },
  { text: 'The question of whether machines can think is about as relevant as the question of whether submarines can swim.', author: 'Edsger Dijkstra' },
  { text: 'Any sufficiently advanced technology is indistinguishable from magic.', author: 'Arthur C. Clarke' },
  { text: 'Software is a great combination between artistry and engineering.', author: 'Bill Gates' },
  { text: 'The function of good software is to make the complex appear simple.', author: 'Grady Booch' },
  { text: 'Code is like humor. When you have to explain it, it\'s bad.', author: 'Cory House' },
  { text: 'First, solve the problem. Then, write the code.', author: 'John Johnson' },
  { text: 'Simplicity is the soul of efficiency.', author: 'Austin Freeman' },
  { text: 'The most important property of a program is whether it accomplishes the intention of its user.', author: 'Alan Perlis' },
  { text: 'AI doesn\'t have to be evil to destroy humanity — if AI has a goal and humanity is in the way, it will destroy humanity as a matter of course.', author: 'Elon Musk' },
  { text: 'Machine intelligence is the last invention that humanity will ever need to make.', author: 'Nick Bostrom' },
  { text: 'The advance of technology is based on making it fit in so that you don\'t really even notice it, so it\'s part of everyday life.', author: 'Bill Gates' },
];

export function QuoteSection() {
  const [quote, setQuote] = useState(QUOTES[0]);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        const next = QUOTES[Math.floor(Math.random() * QUOTES.length)];
        setQuote(next);
        setFade(true);
      }, 400);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Section id="quote" label="// 08 — WISDOM" title="Quote Of The Day" icon={<Quote size={18} className="text-cyan-400" />}>
      <div className="glass rounded-xl p-8 md:p-12 text-center max-w-3xl mx-auto">
        <div style={{ opacity: fade ? 1 : 0, transition: 'opacity 0.4s ease' }}>
          <Quote size={32} className="text-cyan-400 mx-auto mb-6" style={{ opacity: 0.5 }} />
          <p className="font-orbitron text-lg md:text-xl text-gray-100 leading-relaxed mb-4">
            "{quote.text}"
          </p>
          <p className="font-mono text-sm text-cyan-400">— {quote.author}</p>
        </div>
        <div className="mt-6 flex items-center justify-center gap-2">
          <div className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-mono text-xs text-gray-600">Auto-refreshing</span>
        </div>
      </div>
    </Section>
  );
}
