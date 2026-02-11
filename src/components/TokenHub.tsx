import { useState } from 'react';
import { useToast } from './Toast';
import { useCountUp } from '../hooks/useCountUp';
import { tokenData } from '../data/mockData';

export default function TokenHub() {
    const { addToast } = useToast();
    const [stakeAmount, setStakeAmount] = useState('');
    const price = useCountUp(tokenData.price, 1000, 2);
    const rewards = useCountUp(tokenData.unclaimedRewards, 1200, 1);

    const handleClaim = () => {
        addToast(`🎉 Claimed ${tokenData.unclaimedRewards} $MEV ($${tokenData.unclaimedUsd.toFixed(2)})!`, 'success');
    };

    const handleStake = () => {
        if (!stakeAmount || +stakeAmount <= 0) {
            addToast('Enter an amount to stake', 'error');
            return;
        }
        addToast(`📌 Staked ${stakeAmount} $MEV tokens`, 'success');
        setStakeAmount('');
    };

    return (
        <div className="glass-card p-6">
            <h3 className="font-bold text-lg text-white mb-5 flex items-center gap-2">
                🪙 Token Hub
                <span className="text-xs font-normal text-white/30">$MEV</span>
            </h3>

            {/* Price */}
            <div className="flex items-center justify-between p-4 rounded-xl mb-4" style={{ background: 'rgba(255,255,255,0.02)' }}>
                <div>
                    <div className="text-white/40 text-xs mb-1">Price</div>
                    <div className="font-mono text-2xl font-bold text-white">${price}</div>
                </div>
                <div className="text-right">
                    <div className="text-white/40 text-xs mb-1">24h Change</div>
                    <div className="font-mono font-bold" style={{ color: tokenData.change24h >= 0 ? '#00ff88' : '#ff3366' }}>
                        {tokenData.change24h >= 0 ? '+' : ''}{tokenData.change24h}%
                    </div>
                </div>
            </div>

            {/* Holdings */}
            <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.02)' }}>
                    <div className="text-white/40 text-[10px] uppercase tracking-wider">Your Holdings</div>
                    <div className="font-mono text-lg font-bold text-white mt-1">{tokenData.holdings.toLocaleString()}</div>
                    <div className="font-mono text-xs text-white/30">${tokenData.holdingsUsd.toLocaleString()}</div>
                </div>
                <div className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.02)' }}>
                    <div className="text-white/40 text-[10px] uppercase tracking-wider">Staked</div>
                    <div className="font-mono text-lg font-bold text-white mt-1">{tokenData.staked.toLocaleString()}</div>
                    <div className="font-mono text-xs text-white/30">${tokenData.stakedUsd.toLocaleString()}</div>
                </div>
            </div>

            {/* Staking */}
            <div className="p-4 rounded-xl mb-4" style={{ background: 'rgba(0,255,136,0.03)', border: '1px solid rgba(0,255,136,0.1)' }}>
                <div className="text-sm font-medium text-white mb-3">Stake to Earn Revenue Share</div>
                <div className="flex gap-2 mb-3">
                    <input
                        type="number"
                        value={stakeAmount}
                        onChange={e => setStakeAmount(e.target.value)}
                        placeholder="Amount to stake"
                        className="flex-1 px-3 py-2 rounded-lg text-sm font-mono text-white placeholder-white/20 outline-none"
                        style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.08)' }}
                    />
                    <button onClick={handleStake} className="btn-neon !py-2 !px-4 text-xs">
                        Stake
                    </button>
                </div>

                {/* Revenue Pool */}
                <div className="text-white/30 text-[10px] uppercase tracking-wider mb-2">Your Pool Share</div>
                <div className="w-full h-2 rounded-full" style={{ background: '#1a1a1a' }}>
                    <div
                        className="h-full rounded-full transition-all duration-1000"
                        style={{ width: `${tokenData.revenuePoolShare * 100}%`, background: 'linear-gradient(90deg, #00ff88, #00aaff)', minWidth: '4px' }}
                    />
                </div>
                <div className="flex justify-between mt-1">
                    <span className="text-[10px] font-mono text-white/30">{(tokenData.revenuePoolShare * 100).toFixed(2)}%</span>
                    <span className="text-[10px] font-mono text-white/30">{(tokenData.totalStaked / 1000000).toFixed(0)}M staked total</span>
                </div>
            </div>

            {/* Rewards */}
            <div className="flex items-center justify-between p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.02)' }}>
                <div>
                    <div className="text-white/40 text-[10px] uppercase tracking-wider">Unclaimed Rewards</div>
                    <div className="font-mono text-xl font-bold mt-1" style={{ color: '#00ff88' }}>
                        {rewards} MEV
                    </div>
                    <div className="font-mono text-xs text-white/30">${tokenData.unclaimedUsd.toFixed(2)}</div>
                </div>
                <button onClick={handleClaim} className="btn-neon !py-2 !px-5 text-sm">
                    Claim
                </button>
            </div>
        </div>
    );
}
