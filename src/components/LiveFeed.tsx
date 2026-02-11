import { useState, useEffect } from 'react';
import { generateOpportunity, type Opportunity } from '../data/mockData';

const FILTERS = ['All', 'Arbitrage', 'Sandwich', 'Liquidation'] as const;

export default function LiveFeed() {
    const [opportunities, setOpportunities] = useState<Opportunity[]>(() =>
        Array.from({ length: 15 }, () => generateOpportunity())
    );
    const [filter, setFilter] = useState<typeof FILTERS[number]>('All');
    const [newIds, setNewIds] = useState<Set<string>>(new Set());

    useEffect(() => {
        const interval = setInterval(() => {
            const newOpp = generateOpportunity();
            newOpp.status = 'pending';
            setNewIds(prev => new Set([...prev, newOpp.id]));
            setOpportunities(prev => [newOpp, ...prev.slice(0, 24)]);
            setTimeout(() => setNewIds(prev => { const n = new Set(prev); n.delete(newOpp.id); return n; }), 2000);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const filtered = filter === 'All' ? opportunities : opportunities.filter(o => o.strategy === filter);

    const statusBadge = (status: string) => {
        const cls = status === 'pending' ? 'badge-pending' : status === 'executed' ? 'badge-executed' : 'badge-failed';
        return (
            <span className={`${cls} px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider`}>
                {status}
            </span>
        );
    };

    const strategyIcon = (s: string) => s === 'Arbitrage' ? '⚡' : s === 'Sandwich' ? '🥪' : '💧';

    return (
        <div className="glass-card p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full pulse-dot" style={{ background: '#00ff88' }} />
                    <h3 className="font-semibold text-white">Live Opportunities</h3>
                    <span className="text-white/30 text-xs font-mono">({filtered.length})</span>
                </div>
                <div className="flex gap-1">
                    {FILTERS.map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${filter === f ? 'text-[#0a0a0a] font-semibold' : 'text-white/40 hover:text-white/60 hover:bg-white/5'
                                }`}
                            style={filter === f ? { background: '#00ff88' } : {}}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1"
                style={{ scrollbarWidth: 'thin' as const }}>
                {filtered.map(opp => (
                    <div
                        key={opp.id}
                        className={`flex items-center justify-between p-3 rounded-xl transition-all duration-500 ${newIds.has(opp.id) ? 'ring-1 ring-[rgba(0,255,136,0.3)]' : ''
                            }`}
                        style={{
                            background: newIds.has(opp.id) ? 'rgba(0,255,136,0.05)' : 'rgba(255,255,255,0.02)',
                            border: '1px solid transparent',
                            borderColor: newIds.has(opp.id) ? 'rgba(0,255,136,0.15)' : 'transparent',
                        }}
                    >
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                            <span className="text-lg">{strategyIcon(opp.strategy)}</span>
                            <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                    <span className="font-medium text-sm text-white">{opp.pair}</span>
                                    <span className="text-white/30 text-xs">on {opp.dex}</span>
                                </div>
                                <span className="text-white/30 text-[10px] font-mono">{opp.strategy}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="font-mono font-bold text-sm" style={{ color: '#00ff88' }}>
                                +${opp.estimatedProfit.toFixed(2)}
                            </span>
                            {statusBadge(opp.status)}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
