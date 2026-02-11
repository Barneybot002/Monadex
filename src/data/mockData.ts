// ===== TYPES =====
export interface Trade {
    id: string;
    timestamp: number;
    strategy: 'Arbitrage' | 'Sandwich' | 'Liquidation';
    dex: string;
    pair: string;
    profit: number;
    txHash: string;
    status: 'executed' | 'failed' | 'pending';
    gasUsed: number;
}

export interface Opportunity {
    id: string;
    pair: string;
    dex: string;
    strategy: 'Arbitrage' | 'Sandwich' | 'Liquidation';
    estimatedProfit: number;
    status: 'pending' | 'executed' | 'failed';
    timestamp: number;
}

export interface BotSettings {
    isRunning: boolean;
    enableArbitrage: boolean;
    enableSandwich: boolean;
    enableLiquidation: boolean;
    maxGas: number;
    minProfit: number;
    slippage: number;
}

// ===== MOCK GENERATORS =====
const dexes = ['Uniswap V3', 'SushiSwap', 'Curve', 'Balancer', 'PancakeSwap', '1inch', 'dYdX', 'Monad DEX'];
const pairs = ['ETH/USDC', 'WBTC/ETH', 'ARB/USDC', 'LINK/ETH', 'UNI/USDC', 'AAVE/ETH', 'MON/USDC', 'SOL/USDC', 'MATIC/ETH', 'OP/ETH'];
const strategies: ('Arbitrage' | 'Sandwich' | 'Liquidation')[] = ['Arbitrage', 'Sandwich', 'Liquidation'];

function randomFrom<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
}

function randomHash(): string {
    const chars = '0123456789abcdef';
    let hash = '0x';
    for (let i = 0; i < 64; i++) hash += chars[Math.floor(Math.random() * 16)];
    return hash;
}

export function generateTrade(overrides?: Partial<Trade>): Trade {
    const strategy = randomFrom(strategies);
    const success = Math.random() > 0.15;
    const profit = success ? +(Math.random() * 500 + 5).toFixed(2) : -(Math.random() * 50 + 1).toFixed(2) as unknown as number;
    return {
        id: Math.random().toString(36).slice(2, 10),
        timestamp: Date.now() - Math.floor(Math.random() * 86400000 * 7),
        strategy,
        dex: randomFrom(dexes),
        pair: randomFrom(pairs),
        profit: +profit,
        txHash: randomHash(),
        status: success ? 'executed' : 'failed',
        gasUsed: +(Math.random() * 0.05 + 0.001).toFixed(4),
        ...overrides,
    };
}

export function generateOpportunity(): Opportunity {
    return {
        id: Math.random().toString(36).slice(2, 10),
        pair: randomFrom(pairs),
        dex: randomFrom(dexes),
        strategy: randomFrom(strategies),
        estimatedProfit: +(Math.random() * 300 + 10).toFixed(2),
        status: randomFrom(['pending', 'pending', 'pending', 'executed', 'failed'] as const),
        timestamp: Date.now() - Math.floor(Math.random() * 60000),
    };
}

// ===== STATIC DATA =====
export const recentTrades: Trade[] = Array.from({ length: 50 }, () => generateTrade());
recentTrades.sort((a, b) => b.timestamp - a.timestamp);

export const tickerTrades: Trade[] = Array.from({ length: 20 }, () =>
    generateTrade({ status: 'executed', profit: +(Math.random() * 200 + 10).toFixed(2) })
);

// ===== CHART DATA =====
export const profitOverTime = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return {
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        profit: +(Math.random() * 2000 + 500).toFixed(2),
        gas: +(Math.random() * 200 + 50).toFixed(2),
    };
});

export const strategyBreakdown = [
    { name: 'Arbitrage', value: 45, profit: 12450, color: '#00ff88' },
    { name: 'Sandwich', value: 35, profit: 9800, color: '#00aaff' },
    { name: 'Liquidation', value: 20, profit: 5600, color: '#ffaa00' },
];

export const dexPerformance = [
    { name: 'Uniswap V3', profit: 8200, trades: 145 },
    { name: 'SushiSwap', profit: 5400, trades: 98 },
    { name: 'Curve', profit: 4100, trades: 76 },
    { name: 'Balancer', profit: 3200, trades: 54 },
    { name: 'PancakeSwap', profit: 2800, trades: 43 },
    { name: 'Monad DEX', profit: 4900, trades: 87 },
];

export const hourlyHeatmap: number[][] = Array.from({ length: 7 }, () =>
    Array.from({ length: 24 }, () => +(Math.random() * 100).toFixed(0))
);

// ===== STATS =====
export const stats = {
    totalProfit24h: 3847.52,
    totalProfit7d: 24392.18,
    totalProfitAll: 187453.91,
    opportunitiesToday: 342,
    successRate: 87.3,
    gasSpent: 2.847,
    gasEarned: 24.392,
};

// ===== TOKEN DATA =====
export const tokenData = {
    price: 2.47,
    change24h: 12.5,
    holdings: 15000,
    holdingsUsd: 37050,
    staked: 10000,
    stakedUsd: 24700,
    unclaimedRewards: 245.8,
    unclaimedUsd: 607.13,
    revenuePoolShare: 0.034,
    totalStaked: 44000000,
};
