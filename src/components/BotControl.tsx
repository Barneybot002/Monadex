import { useState } from 'react';
import { useToast } from './Toast';
import type { BotSettings } from '../data/mockData';

interface ConfirmModalProps {
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
}

function ConfirmModal({ message, onConfirm, onCancel }: ConfirmModalProps) {
    return (
        <div className="modal-overlay" onClick={onCancel}>
            <div className="glass-card p-8 max-w-md mx-4" onClick={e => e.stopPropagation()}
                style={{ border: '1px solid rgba(0,255,136,0.2)' }}>
                <h3 className="text-lg font-bold text-white mb-3">⚠️ Confirm Action</h3>
                <p className="text-white/60 text-sm mb-6">{message}</p>
                <div className="flex gap-3 justify-end">
                    <button onClick={onCancel}
                        className="px-5 py-2 rounded-lg text-sm font-medium text-white/60 hover:text-white hover:bg-white/5 transition-all"
                        style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
                        Cancel
                    </button>
                    <button onClick={onConfirm} className="btn-neon !py-2 !px-5 text-sm">
                        Confirm
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function BotControl() {
    const { addToast } = useToast();
    const [settings, setSettings] = useState<BotSettings>({
        isRunning: true,
        enableArbitrage: true,
        enableSandwich: true,
        enableLiquidation: false,
        maxGas: 50,
        minProfit: 10,
        slippage: 0.5,
    });
    const [showConfirm, setShowConfirm] = useState(false);
    const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

    const handleToggle = () => {
        const action = () => {
            setSettings(prev => {
                const next = { ...prev, isRunning: !prev.isRunning };
                addToast(next.isRunning ? '🤖 Bot started! Hunting for MEV...' : '⏸️ Bot stopped.', next.isRunning ? 'success' : 'info');
                return next;
            });
        };
        if (settings.isRunning) {
            setPendingAction(() => action);
            setShowConfirm(true);
        } else {
            action();
        }
    };

    const handleSave = () => {
        addToast('✅ Settings saved successfully!', 'success');
    };

    return (
        <>
            <div className="glass-card p-6"
                style={settings.isRunning ? { borderColor: 'rgba(0,255,136,0.15)', boxShadow: '0 0 30px rgba(0,255,136,0.05)' } : {}}>

                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="font-bold text-lg text-white flex items-center gap-2">
                            🤖 Bot Control
                            {settings.isRunning && (
                                <span className="flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-full"
                                    style={{ background: 'rgba(0,255,136,0.15)', color: '#00ff88' }}>
                                    <span className="w-1.5 h-1.5 rounded-full pulse-dot" style={{ background: '#00ff88' }} />
                                    ACTIVE
                                </span>
                            )}
                        </h3>
                        <p className="text-white/30 text-xs mt-0.5">Configure your MEV hunting strategy</p>
                    </div>

                    {/* Toggle Switch */}
                    <div
                        className={`toggle-switch ${settings.isRunning ? 'active pulse-active' : ''}`}
                        onClick={handleToggle}
                    >
                        <div className="toggle-knob" />
                    </div>
                </div>

                {/* Strategies */}
                <div className="mb-6">
                    <label className="text-white/40 text-xs uppercase tracking-wider block mb-3">Strategies</label>
                    <div className="flex flex-col gap-3">
                        {[
                            { key: 'enableArbitrage' as const, label: 'Arbitrage', icon: '⚡', desc: 'Cross-DEX price differences' },
                            { key: 'enableSandwich' as const, label: 'Sandwich Attacks', icon: '🥪', desc: 'Front & back-run large swaps' },
                            { key: 'enableLiquidation' as const, label: 'Liquidations', icon: '💧', desc: 'Under-collateralized positions' },
                        ].map(s => (
                            <label key={s.key} className="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all hover:bg-white/3"
                                style={{ background: 'rgba(255,255,255,0.02)' }}>
                                <input
                                    type="checkbox"
                                    className="custom-checkbox"
                                    checked={settings[s.key]}
                                    onChange={() => setSettings(prev => ({ ...prev, [s.key]: !prev[s.key] }))}
                                />
                                <span className="text-lg">{s.icon}</span>
                                <div>
                                    <div className="text-sm font-medium text-white">{s.label}</div>
                                    <div className="text-[10px] text-white/30">{s.desc}</div>
                                </div>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Sliders */}
                <div className="space-y-5 mb-6">
                    <div>
                        <div className="flex justify-between text-xs mb-2">
                            <span className="text-white/40">Max Gas</span>
                            <span className="font-mono text-white">{settings.maxGas} gwei</span>
                        </div>
                        <input type="range" min="10" max="200" value={settings.maxGas} className="w-full"
                            onChange={e => setSettings(prev => ({ ...prev, maxGas: +e.target.value }))} />
                    </div>
                    <div>
                        <div className="flex justify-between text-xs mb-2">
                            <span className="text-white/40">Min Profit</span>
                            <span className="font-mono" style={{ color: '#00ff88' }}>${settings.minProfit}</span>
                        </div>
                        <input type="range" min="1" max="100" value={settings.minProfit} className="w-full"
                            onChange={e => setSettings(prev => ({ ...prev, minProfit: +e.target.value }))} />
                    </div>
                    <div>
                        <div className="flex justify-between text-xs mb-2">
                            <span className="text-white/40">Slippage</span>
                            <span className="font-mono text-white">{settings.slippage}%</span>
                        </div>
                        <input type="range" min="0.1" max="5" step="0.1" value={settings.slippage} className="w-full"
                            onChange={e => setSettings(prev => ({ ...prev, slippage: +e.target.value }))} />
                    </div>
                </div>

                {/* Save */}
                <button onClick={handleSave} className="btn-neon w-full text-sm">
                    💾 Save Settings
                </button>
            </div>

            {/* Confirm Modal */}
            {showConfirm && (
                <ConfirmModal
                    message="Are you sure you want to stop the bot? You may miss profitable opportunities while the bot is offline."
                    onConfirm={() => { pendingAction?.(); setShowConfirm(false); }}
                    onCancel={() => setShowConfirm(false)}
                />
            )}
        </>
    );
}
