import { useState } from 'react';
import { useCountUp } from '../hooks/useCountUp';
import { stats } from '../data/mockData';

export default function StatsCards() {
    const [profitTab, setProfitTab] = useState<'24h' | '7d' | 'all'>('24h');
    const profitValues = { '24h': stats.totalProfit24h, '7d': stats.totalProfit7d, 'all': stats.totalProfitAll };
    const profit = useCountUp(profitValues[profitTab], 1000, 2);
    const opps = useCountUp(stats.opportunitiesToday, 1200, 0);
    const rate = useCountUp(stats.successRate, 1500, 1);
    const ratio = stats.gasEarned / stats.gasSpent;
    const ratioVal = useCountUp(ratio, 1000, 1);

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Total Profit */}
            <div className="glass-card p-5">
                <div className="flex items-center justify-between mb-1">
                    <span className="text-white/40 text-xs uppercase tracking-wider">Total Profit</span>
                    <div className="flex gap-1">
                        {(['24h', '7d', 'all'] as const).map(tab => (
                            <button
                                key={tab}
                                onClick={() => setProfitTab(tab)}
                                className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-all ${profitTab === tab
                                        ? 'text-[#0a0a0a]'
                                        : 'text-white/40 hover:text-white/60'
                                    }`}
                                style={profitTab === tab ? { background: '#00ff88' } : {}}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="font-mono text-3xl font-bold mt-2" style={{ color: '#00ff88' }}>
                    ${profit.toLocaleString()}
                </div>
                <div className="text-white/30 text-xs mt-1 font-mono">+12.4% vs previous</div>
            </div>

            {/* Opportunities */}
            <div className="glass-card p-5">
                <span className="text-white/40 text-xs uppercase tracking-wider">Opportunities Today</span>
                <div className="font-mono text-3xl font-bold mt-2 text-white">
                    {opps.toLocaleString()}
                </div>
                <div className="text-white/30 text-xs mt-1">
                    <span style={{ color: '#00ff88' }}>↑ 23</span> more than yesterday
                </div>
            </div>

            {/* Success Rate */}
            <div className="glass-card p-5">
                <span className="text-white/40 text-xs uppercase tracking-wider">Success Rate</span>
                <div className="font-mono text-3xl font-bold mt-2" style={{ color: '#00ff88' }}>
                    {ratioVal > 0 ? rate : 0}%
                </div>
                <div className="w-full h-1.5 rounded-full mt-3" style={{ background: '#222' }}>
                    <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${stats.successRate}%`, background: 'linear-gradient(90deg, #00ff88, #00cc6a)' }} />
                </div>
            </div>

            {/* Gas Ratio */}
            <div className="glass-card p-5">
                <span className="text-white/40 text-xs uppercase tracking-wider">Gas Earned / Spent</span>
                <div className="font-mono text-3xl font-bold mt-2 text-white">
                    {ratioVal}x
                </div>
                <div className="flex items-center gap-3 text-xs mt-1 font-mono">
                    <span className="text-white/30">Spent: <span style={{ color: '#ff3366' }}>{stats.gasSpent} ETH</span></span>
                    <span className="text-white/30">Earned: <span style={{ color: '#00ff88' }}>{stats.gasEarned} ETH</span></span>
                </div>
            </div>
        </div>
    );
}
