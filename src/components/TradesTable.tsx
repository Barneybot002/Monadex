import { useState, useMemo } from 'react';
import { recentTrades } from '../data/mockData';

const PAGE_SIZE = 10;

export default function TradesTable() {
    const [page, setPage] = useState(0);

    const totalPages = Math.ceil(recentTrades.length / PAGE_SIZE);
    const paginated = useMemo(
        () => recentTrades.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE),
        [page]
    );

    const handleExport = () => {
        const headers = 'Timestamp,Strategy,DEX,Pair,Profit,TX Hash,Status,Gas Used\n';
        const rows = recentTrades.map(t =>
            `${new Date(t.timestamp).toISOString()},${t.strategy},${t.dex},${t.pair},${t.profit},${t.txHash},${t.status},${t.gasUsed}`
        ).join('\n');
        const blob = new Blob([headers + rows], { type: 'text/csv' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'mev-trades.csv';
        a.click();
    };

    const formatTime = (ts: number) => {
        const d = new Date(ts);
        return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' ' +
            d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    };

    return (
        <div className="glass-card p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <h3 className="font-semibold text-white text-sm">📋 Recent Trades</h3>
                <button onClick={handleExport}
                    className="text-xs px-3 py-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition-all flex items-center gap-1.5"
                    style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
                    📥 Export CSV
                </button>
            </div>

            {/* Desktop Table */}
            <div className="overflow-x-auto hidden md:block">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="text-white/30 text-xs uppercase tracking-wider">
                            <th className="text-left pb-3 font-medium">Time</th>
                            <th className="text-left pb-3 font-medium">Strategy</th>
                            <th className="text-left pb-3 font-medium">DEX</th>
                            <th className="text-left pb-3 font-medium">Pair</th>
                            <th className="text-right pb-3 font-medium">P&L</th>
                            <th className="text-right pb-3 font-medium">Gas</th>
                            <th className="text-left pb-3 font-medium">TX</th>
                            <th className="text-right pb-3 font-medium">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginated.map(t => (
                            <tr key={t.id} className="border-t border-white/5 hover:bg-white/[0.02] transition-colors">
                                <td className="py-3 font-mono text-xs text-white/50">{formatTime(t.timestamp)}</td>
                                <td className="py-3">
                                    <span className="text-xs">{t.strategy === 'Arbitrage' ? '⚡' : t.strategy === 'Sandwich' ? '🥪' : '💧'} {t.strategy}</span>
                                </td>
                                <td className="py-3 text-white/60 text-xs">{t.dex}</td>
                                <td className="py-3 font-mono text-xs">{t.pair}</td>
                                <td className="py-3 text-right font-mono font-bold text-xs"
                                    style={{ color: t.profit >= 0 ? '#00ff88' : '#ff3366' }}>
                                    {t.profit >= 0 ? '+' : ''}{t.profit.toFixed(2)}
                                </td>
                                <td className="py-3 text-right font-mono text-xs text-white/30">{t.gasUsed} ETH</td>
                                <td className="py-3">
                                    <a
                                        href={`https://etherscan.io/tx/${t.txHash}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-mono text-[10px] hover:underline transition-colors"
                                        style={{ color: '#00aaff' }}
                                    >
                                        {t.txHash.slice(0, 8)}...{t.txHash.slice(-4)}
                                    </a>
                                </td>
                                <td className="py-3 text-right">
                                    <span className={`${t.status === 'executed' ? 'badge-executed' : 'badge-failed'} px-2 py-0.5 rounded text-[10px] font-semibold uppercase`}>
                                        {t.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-2">
                {paginated.map(t => (
                    <div key={t.id} className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.02)' }}>
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-white/40 font-mono">{formatTime(t.timestamp)}</span>
                            <span className={`${t.status === 'executed' ? 'badge-executed' : 'badge-failed'} px-2 py-0.5 rounded text-[10px] font-semibold uppercase`}>
                                {t.status}
                            </span>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="text-sm font-medium">{t.strategy === 'Arbitrage' ? '⚡' : t.strategy === 'Sandwich' ? '🥪' : '💧'} {t.pair}</div>
                                <div className="text-[10px] text-white/30">{t.dex}</div>
                            </div>
                            <div className="text-right">
                                <div className="font-mono font-bold text-sm" style={{ color: t.profit >= 0 ? '#00ff88' : '#ff3366' }}>
                                    {t.profit >= 0 ? '+' : ''}${t.profit.toFixed(2)}
                                </div>
                                <a href={`https://etherscan.io/tx/${t.txHash}`} target="_blank" rel="noopener noreferrer"
                                    className="text-[10px] font-mono" style={{ color: '#00aaff' }}>
                                    {t.txHash.slice(0, 6)}...
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/5">
                <span className="text-xs text-white/30">
                    Showing {page * PAGE_SIZE + 1}–{Math.min((page + 1) * PAGE_SIZE, recentTrades.length)} of {recentTrades.length}
                </span>
                <div className="flex gap-1">
                    <button
                        onClick={() => setPage(p => Math.max(0, p - 1))}
                        disabled={page === 0}
                        className="px-3 py-1 rounded-lg text-xs transition-all disabled:opacity-20"
                        style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                    >
                        ← Prev
                    </button>
                    {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => (
                        <button
                            key={i}
                            onClick={() => setPage(i)}
                            className={`w-8 h-8 rounded-lg text-xs font-medium transition-all ${page === i ? 'text-[#0a0a0a] font-bold' : 'text-white/40 hover:bg-white/5'
                                }`}
                            style={page === i ? { background: '#00ff88' } : { border: '1px solid rgba(255,255,255,0.05)' }}
                        >
                            {i + 1}
                        </button>
                    ))}
                    <button
                        onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
                        disabled={page >= totalPages - 1}
                        className="px-3 py-1 rounded-lg text-xs transition-all disabled:opacity-20"
                        style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                    >
                        Next →
                    </button>
                </div>
            </div>
        </div>
    );
}
