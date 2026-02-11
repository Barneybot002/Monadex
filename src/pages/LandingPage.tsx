import { useState, useEffect } from 'react';
import { useCountUp } from '../hooks/useCountUp';
import { tickerTrades } from '../data/mockData';

// ===== PARTICLE BACKGROUND =====
function ParticleBackground() {
    const particles = Array.from({ length: 40 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 10,
        duration: 8 + Math.random() * 12,
        size: 1 + Math.random() * 3,
        opacity: 0.1 + Math.random() * 0.3,
    }));

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {particles.map(p => (
                <div
                    key={p.id}
                    className="absolute rounded-full"
                    style={{
                        left: `${p.left}%`,
                        bottom: '-10px',
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        background: '#00ff88',
                        opacity: p.opacity,
                        animation: `float-particle ${p.duration}s linear ${p.delay}s infinite`,
                    }}
                />
            ))}
        </div>
    );
}

// ===== LIVE TICKER =====
function LiveTicker() {
    return (
        <div className="w-full overflow-hidden py-4 border-y border-white/5" style={{ background: 'rgba(0,255,136,0.02)' }}>
            <div className="ticker-track flex gap-8 whitespace-nowrap" style={{ width: 'max-content' }}>
                {[...tickerTrades, ...tickerTrades].map((t, i) => (
                    <div key={i} className="flex items-center gap-3 px-4 text-sm">
                        <span className="text-white/40 font-mono text-xs">{t.strategy}</span>
                        <span className="text-white font-medium">{t.pair}</span>
                        <span className="text-white/40">on</span>
                        <span className="text-white/70">{t.dex}</span>
                        <span className="font-mono font-bold" style={{ color: '#00ff88' }}>
                            +${t.profit.toFixed(2)}
                        </span>
                        <span className="text-white/20">|</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

// ===== LANDING PAGE =====
export default function LandingPage({ onLaunch }: { onLaunch: () => void }) {
    const totalProfit = useCountUp(187453.91, 3000, 2);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        setLoaded(true);
    }, []);

    return (
        <div className="min-h-screen grid-bg relative flex flex-col" style={{ background: '#0a0a0a' }}>
            <ParticleBackground />

            {/* NAV */}
            <nav className="relative z-10 flex items-center justify-between px-6 md:px-12 py-5">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl font-black"
                        style={{ background: 'linear-gradient(135deg, #00ff88, #00aa55)', color: '#0a0a0a' }}>
                        M
                    </div>
                    <span className="text-xl font-bold tracking-tight">
                        MEV<span style={{ color: '#00ff88' }}>Hunter</span>
                    </span>
                </div>
                <div className="flex items-center gap-4">
                    <a href="#" className="text-white/50 hover:text-white/80 transition-colors text-sm hidden md:block">Docs</a>
                    <a href="#" className="text-white/50 hover:text-white/80 transition-colors text-sm hidden md:block">Community</a>
                    <button onClick={onLaunch} className="btn-neon text-sm !py-2 !px-6">Launch App</button>
                </div>
            </nav>

            {/* HERO */}
            <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 pb-8">
                <div className={`transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium mb-8"
                        style={{ background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.2)', color: '#00ff88' }}>
                        <span className="w-2 h-2 rounded-full pulse-dot" style={{ background: '#00ff88' }} />
                        Bot Active — Earning 24/7
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-black leading-tight max-w-4xl mx-auto mb-6">
                        Your AI MEV Hunter—
                        <br />
                        <span style={{
                            background: 'linear-gradient(135deg, #00ff88, #00aaff)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}>
                            Earn While You Sleep
                        </span>
                    </h1>

                    <p className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
                        Deploy an AI-powered MEV bot that detects and executes profitable on-chain opportunities across multiple DEXes in real-time.
                    </p>

                    {/* PROFIT COUNTER */}
                    <div className={`mb-10 transition-all duration-1000 delay-300 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                        <div className="text-white/40 text-sm uppercase tracking-widest mb-2">Total Profits Extracted</div>
                        <div className="text-5xl md:text-7xl font-black font-mono count-animate" style={{ color: '#00ff88', textShadow: '0 0 40px rgba(0,255,136,0.3)' }}>
                            ${totalProfit.toLocaleString()}
                        </div>
                    </div>

                    {/* 3 BULLETS */}
                    <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-12 transition-all duration-1000 delay-500 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                        {[
                            { icon: '⚡', title: 'Lightning Fast', desc: 'Detects MEV opportunities in <100ms across all major DEXes' },
                            { icon: '🤖', title: 'AI-Powered', desc: 'Machine learning models predict profitable trades with 87% accuracy' },
                            { icon: '🔒', title: 'Non-Custodial', desc: 'Your keys, your profits. Bot runs on your behalf, never holds funds' },
                        ].map((item, i) => (
                            <div key={i} className="glass-card p-6 text-left">
                                <div className="text-2xl mb-3">{item.icon}</div>
                                <div className="font-semibold text-white mb-1">{item.title}</div>
                                <div className="text-white/40 text-sm leading-relaxed">{item.desc}</div>
                            </div>
                        ))}
                    </div>

                    {/* CTA */}
                    <button onClick={onLaunch} className="btn-neon text-lg !px-12 !py-4">
                        🚀 Launch App
                    </button>
                    <div className="text-white/30 text-xs mt-4">No signup required • Connect wallet to start</div>
                </div>
            </div>

            {/* TICKER */}
            <LiveTicker />

            {/* FOOTER */}
            <footer className="relative z-10 text-center py-6 text-white/20 text-xs">
                © 2026 MEV Hunter. Built for degens, by degens.
            </footer>
        </div>
    );
}
