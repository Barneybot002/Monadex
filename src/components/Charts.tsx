import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { profitOverTime, strategyBreakdown, dexPerformance, hourlyHeatmap } from '../data/mockData';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function getHeatColor(val: number): string {
    if (val < 20) return 'rgba(0,255,136,0.05)';
    if (val < 40) return 'rgba(0,255,136,0.15)';
    if (val < 60) return 'rgba(0,255,136,0.3)';
    if (val < 80) return 'rgba(0,255,136,0.5)';
    return 'rgba(0,255,136,0.8)';
}

const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="glass-card p-3 text-xs" style={{ border: '1px solid rgba(0,255,136,0.2)' }}>
            <div className="text-white/60 mb-1">{label}</div>
            {payload.map((p: any, i: number) => (
                <div key={i} className="font-mono font-medium" style={{ color: p.color }}>
                    {p.name}: ${p.value.toLocaleString()}
                </div>
            ))}
        </div>
    );
};

export default function Charts() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Profit Over Time */}
            <div className="glass-card p-5">
                <h3 className="font-semibold text-white mb-4 text-sm">📈 Profit Over Time (7d)</h3>
                <ResponsiveContainer width="100%" height={220}>
                    <LineChart data={profitOverTime}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                        <XAxis dataKey="date" stroke="#555" tick={{ fontSize: 11 }} />
                        <YAxis stroke="#555" tick={{ fontSize: 11 }} tickFormatter={v => `$${v}`} />
                        <Tooltip content={<CustomTooltip />} />
                        <Line type="monotone" dataKey="profit" stroke="#00ff88" strokeWidth={2.5} dot={{ fill: '#00ff88', r: 4 }} activeDot={{ r: 6, fill: '#00ff88', stroke: '#0a0a0a', strokeWidth: 2 }} name="Profit" />
                        <Line type="monotone" dataKey="gas" stroke="#ff3366" strokeWidth={1.5} dot={{ fill: '#ff3366', r: 3 }} strokeDasharray="4 4" name="Gas Cost" />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* Strategy Breakdown */}
            <div className="glass-card p-5">
                <h3 className="font-semibold text-white mb-4 text-sm">🎯 Strategy Breakdown</h3>
                <div className="flex items-center gap-6">
                    <ResponsiveContainer width="50%" height={200}>
                        <PieChart>
                            <Pie data={strategyBreakdown} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
                                {strategyBreakdown.map((entry, i) => (
                                    <Cell key={i} fill={entry.color} stroke="transparent" />
                                ))}
                            </Pie>
                            <Tooltip content={({ active, payload }) => {
                                if (!active || !payload?.length) return null;
                                const d = payload[0].payload;
                                return (
                                    <div className="glass-card p-3 text-xs" style={{ border: '1px solid rgba(0,255,136,0.2)' }}>
                                        <div className="font-medium text-white">{d.name}</div>
                                        <div className="font-mono" style={{ color: d.color }}>{d.value}% — ${d.profit.toLocaleString()}</div>
                                    </div>
                                );
                            }} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="flex flex-col gap-3 flex-1">
                        {strategyBreakdown.map(s => (
                            <div key={s.name} className="flex items-center gap-3">
                                <div className="w-3 h-3 rounded-sm" style={{ background: s.color }} />
                                <div className="flex-1">
                                    <div className="text-xs text-white/70">{s.name}</div>
                                    <div className="text-xs font-mono" style={{ color: s.color }}>${s.profit.toLocaleString()}</div>
                                </div>
                                <div className="text-xs font-mono text-white/40">{s.value}%</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* DEX Performance */}
            <div className="glass-card p-5">
                <h3 className="font-semibold text-white mb-4 text-sm">🏆 Best Performing DEXes</h3>
                <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={dexPerformance} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
                        <XAxis type="number" stroke="#555" tick={{ fontSize: 11 }} tickFormatter={v => `$${v}`} />
                        <YAxis type="category" dataKey="name" stroke="#555" tick={{ fontSize: 10 }} width={90} />
                        <Tooltip content={({ active, payload }) => {
                            if (!active || !payload?.length) return null;
                            const d = payload[0].payload;
                            return (
                                <div className="glass-card p-3 text-xs" style={{ border: '1px solid rgba(0,255,136,0.2)' }}>
                                    <div className="font-medium text-white">{d.name}</div>
                                    <div className="font-mono text-[#00ff88]">${d.profit.toLocaleString()}</div>
                                    <div className="text-white/40">{d.trades} trades</div>
                                </div>
                            );
                        }} />
                        <Bar dataKey="profit" fill="#00ff88" radius={[0, 6, 6, 0]} barSize={16} />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Heatmap */}
            <div className="glass-card p-5">
                <h3 className="font-semibold text-white mb-4 text-sm">🔥 Hourly Profitability</h3>
                <div className="overflow-x-auto">
                    <div className="min-w-[500px]">
                        {/* Hour labels */}
                        <div className="flex mb-1 ml-10">
                            {Array.from({ length: 24 }, (_, i) => (
                                <div key={i} className="flex-1 text-center text-[8px] text-white/20 font-mono">
                                    {i.toString().padStart(2, '0')}
                                </div>
                            ))}
                        </div>
                        {/* Rows */}
                        {hourlyHeatmap.map((row, dayIdx) => (
                            <div key={dayIdx} className="flex items-center gap-1 mb-1">
                                <span className="text-[10px] text-white/30 w-8 text-right font-mono">{days[dayIdx]}</span>
                                <div className="flex gap-[2px] flex-1">
                                    {row.map((val, hourIdx) => (
                                        <div
                                            key={hourIdx}
                                            className="heatmap-cell flex-1 aspect-square"
                                            style={{ background: getHeatColor(val) }}
                                            title={`${days[dayIdx]} ${hourIdx}:00 — $${val}`}
                                        />
                                    ))}
                                </div>
                            </div>
                        ))}
                        {/* Legend */}
                        <div className="flex items-center justify-end gap-1 mt-2">
                            <span className="text-[9px] text-white/20">Less</span>
                            {[0.05, 0.15, 0.3, 0.5, 0.8].map((o, i) => (
                                <div key={i} className="w-3 h-3 rounded-sm" style={{ background: `rgba(0,255,136,${o})` }} />
                            ))}
                            <span className="text-[9px] text-white/20">More</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
