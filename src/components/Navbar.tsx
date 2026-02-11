import { useState } from 'react';

interface NavbarProps {
    soundEnabled: boolean;
    onToggleSound: () => void;
    onGoHome: () => void;
}

export default function Navbar({ soundEnabled, onToggleSound, onGoHome }: NavbarProps) {
    const [networkOpen, setNetworkOpen] = useState(false);
    const [network, setNetwork] = useState('Ethereum');
    const walletAddr = '0x7a3b...f92e';
    const balance = '4.218 ETH';

    const networks = ['Ethereum', 'Arbitrum', 'Polygon', 'Monad', 'Base', 'Optimism'];

    return (
        <nav className="sticky top-0 z-50 flex items-center justify-between px-4 md:px-8 py-3"
            style={{ background: 'rgba(10,10,10,0.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>

            {/* LOGO */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={onGoHome}>
                <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg font-black"
                    style={{ background: 'linear-gradient(135deg, #00ff88, #00aa55)', color: '#0a0a0a' }}>
                    M
                </div>
                <span className="text-lg font-bold tracking-tight hidden sm:block">
                    MEV<span style={{ color: '#00ff88' }}>Hunter</span>
                </span>
            </div>

            {/* RIGHT SIDE */}
            <div className="flex items-center gap-3">
                {/* Sound Toggle */}
                <button onClick={onToggleSound} className="p-2 rounded-lg transition-colors hover:bg-white/5 text-lg"
                    title={soundEnabled ? 'Mute notifications' : 'Enable sound'}>
                    {soundEnabled ? '🔔' : '🔕'}
                </button>

                {/* Network Selector */}
                <div className="relative">
                    <button
                        onClick={() => setNetworkOpen(!networkOpen)}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-white/5"
                        style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                    >
                        <span className="w-2 h-2 rounded-full" style={{ background: '#00ff88' }} />
                        <span className="hidden sm:inline">{network}</span>
                        <span className="text-white/40">▾</span>
                    </button>
                    {networkOpen && (
                        <>
                            <div className="fixed inset-0 z-40" onClick={() => setNetworkOpen(false)} />
                            <div className="absolute right-0 top-full mt-2 z-50 glass-card py-2 min-w-[180px]">
                                {networks.map(n => (
                                    <button
                                        key={n}
                                        className={`w-full text-left px-4 py-2 text-sm hover:bg-white/5 transition-colors flex items-center gap-2 ${n === network ? 'text-[#00ff88]' : 'text-white/70'}`}
                                        onClick={() => { setNetwork(n); setNetworkOpen(false); }}
                                    >
                                        <span className="w-2 h-2 rounded-full" style={{ background: n === network ? '#00ff88' : '#444' }} />
                                        {n}
                                    </button>
                                ))}
                            </div>
                        </>
                    )}
                </div>

                {/* Wallet */}
                <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all hover:bg-white/5"
                    style={{ background: 'rgba(0,255,136,0.08)', border: '1px solid rgba(0,255,136,0.2)' }}>
                    <span className="w-2 h-2 rounded-full pulse-dot" style={{ background: '#00ff88' }} />
                    <span className="font-mono text-xs text-white/80 hidden sm:inline">{walletAddr}</span>
                    <span className="text-white/40 hidden md:inline">|</span>
                    <span className="font-mono text-xs hidden md:inline" style={{ color: '#00ff88' }}>{balance}</span>
                </button>
            </div>
        </nav>
    );
}
