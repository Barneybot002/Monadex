import { useEffect, useState } from 'react';
import { useToast } from '../components/Toast';
import { generateTrade } from '../data/mockData';
import Navbar from '../components/Navbar';
import StatsCards from '../components/StatsCards';
import LiveFeed from '../components/LiveFeed';
import BotControl from '../components/BotControl';
import Charts from '../components/Charts';
import TokenHub from '../components/TokenHub';
import TradesTable from '../components/TradesTable';

interface DashboardProps {
    onGoHome: () => void;
    godMode: boolean;
}

export default function Dashboard({ onGoHome, godMode }: DashboardProps) {
    const { addToast } = useToast();
    const [soundEnabled, setSoundEnabled] = useState(false);
    const [loaded, setLoaded] = useState(false);
    const [mobileTab, setMobileTab] = useState<'dashboard' | 'trades' | 'token' | 'settings'>('dashboard');

    useEffect(() => {
        setLoaded(true);
    }, []);

    // Simulate live trade notifications
    useEffect(() => {
        const interval = setInterval(() => {
            const trade = generateTrade();
            if (trade.status === 'executed') {
                addToast(`⚡ ${trade.strategy} on ${trade.pair}: +$${trade.profit.toFixed(2)}`, 'success');
            }
        }, 8000);
        return () => clearInterval(interval);
    }, [addToast]);

    // God mode notification
    useEffect(() => {
        if (godMode) {
            addToast('🌈 GOD MODE ACTIVATED! Konami code unlocked!', 'success');
        }
    }, [godMode, addToast]);

    const sections = {
        dashboard: (
            <>
                <div className={`transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                    <StatsCards />
                </div>

                <div className={`grid grid-cols-1 xl:grid-cols-3 gap-4 transition-all duration-700 delay-100 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                    <div className="xl:col-span-2">
                        <LiveFeed />
                    </div>
                    <BotControl />
                </div>

                <div className={`transition-all duration-700 delay-200 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                    <Charts />
                </div>
            </>
        ),
        trades: <TradesTable />,
        token: <TokenHub />,
        settings: <BotControl />,
    };

    return (
        <div className={`min-h-screen grid-bg ${godMode ? 'god-mode' : ''}`} style={{ background: '#0a0a0a' }}>
            <Navbar soundEnabled={soundEnabled} onToggleSound={() => setSoundEnabled(s => !s)} onGoHome={onGoHome} />

            <main className="px-4 md:px-8 py-6 pb-24 md:pb-8 space-y-4 max-w-[1600px] mx-auto">
                {/* Desktop: show all at once */}
                <div className="hidden md:block space-y-4">
                    <div className={`transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                        <StatsCards />
                    </div>

                    <div className={`grid grid-cols-1 xl:grid-cols-3 gap-4 transition-all duration-700 delay-100 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                        <div className="xl:col-span-2">
                            <LiveFeed />
                        </div>
                        <BotControl />
                    </div>

                    <div className={`transition-all duration-700 delay-200 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                        <Charts />
                    </div>

                    <div className={`grid grid-cols-1 xl:grid-cols-3 gap-4 transition-all duration-700 delay-300 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                        <div className="xl:col-span-2">
                            <TradesTable />
                        </div>
                        <TokenHub />
                    </div>
                </div>

                {/* Mobile: tabbed */}
                <div className="md:hidden">
                    {sections[mobileTab]}
                </div>
            </main>

            {/* Mobile Bottom Nav */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around py-2"
                style={{ background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(20px)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                {[
                    { key: 'dashboard' as const, icon: '📊', label: 'Dashboard' },
                    { key: 'trades' as const, icon: '📋', label: 'Trades' },
                    { key: 'token' as const, icon: '🪙', label: 'Token' },
                    { key: 'settings' as const, icon: '⚙️', label: 'Settings' },
                ].map(tab => (
                    <button
                        key={tab.key}
                        onClick={() => setMobileTab(tab.key)}
                        className={`flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg transition-all ${mobileTab === tab.key ? 'text-white' : 'text-white/30'
                            }`}
                        style={mobileTab === tab.key ? { color: '#00ff88' } : {}}
                    >
                        <span className="text-lg">{tab.icon}</span>
                        <span className="text-[10px] font-medium">{tab.label}</span>
                    </button>
                ))}
            </nav>
        </div>
    );
}
