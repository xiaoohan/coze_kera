import { CryptoCurrency, MarketData } from './types';

// 生成模拟价格历史数据
const generatePriceHistory = (days: number, volatility: number, startPrice: number): { date: string; price: number }[] => {
  const history = [];
  let currentPrice = startPrice;
  
  for (let i = days; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    // 添加一些随机波动
    const change = (Math.random() - 0.5) * 2 * volatility;
    currentPrice = Math.max(0.01, currentPrice + change);
    
    history.push({
      date: date.toISOString().split('T')[0],
      price: parseFloat(currentPrice.toFixed(4))
    });
  }
  
  return history;
};

// 模拟加密货币数据
export const cryptoCurrencies: CryptoCurrency[] = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    price: 42567.89,
    change24h: 2.34,
    volume24h: 28567000000,
    marketCap: 812560000000,
    circulatingSupply: 19085375,
    logoUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Bitcoin%20logo%2C%20digital%20currency%2C%20symbol&sign=aa637952cd3253eb836789540ef91e43',
    priceHistory: generatePriceHistory(30, 200, 42000)
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    price: 2345.67,
    change24h: -1.23,
    volume24h: 12345000000,
    marketCap: 283450000000,
    circulatingSupply: 120234567,
    logoUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Ethereum%20logo%2C%20digital%20currency%2C%20symbol&sign=84728f800cea2de8c5ebddb6fd14c75b',
    priceHistory: generatePriceHistory(30, 50, 2300)
  },
  {
    id: 'binancecoin',
    name: 'Binance Coin',
    symbol: 'BNB',
    price: 387.65,
    change24h: 4.56,
    volume24h: 1876000000,
    marketCap: 62340000000,
    circulatingSupply: 160112788,
    logoUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Binance%20Coin%20logo%2C%20digital%20currency%2C%20symbol&sign=76ac54b3d09b351f26866b8056e57f74',
    priceHistory: generatePriceHistory(30, 15, 370)
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    price: 102.34,
    change24h: -3.45,
    volume24h: 987600000,
    marketCap: 41230000000,
    circulatingSupply: 397548906,
    logoUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Solana%20logo%2C%20digital%20currency%2C%20symbol&sign=38cfe0a79e80199f879a5597710e851a',
    priceHistory: generatePriceHistory(30, 8, 105)
  },
  {
    id: 'cardano',
    name: 'Cardano',
    symbol: 'ADA',
    price: 0.4567,
    change24h: 1.89,
    volume24h: 567000000,
    marketCap: 15670000000,
    circulatingSupply: 34270000000,
    logoUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Cardano%20logo%2C%20digital%20currency%2C%20symbol&sign=98954c8f51e615f01e593d51116530a7',
    priceHistory: generatePriceHistory(30, 0.03, 0.44)
  },
  {
    id: 'ripple',
    name: 'Ripple',
    symbol: 'XRP',
    price: 0.6789,
    change24h: -0.56,
    volume24h: 456000000,
    marketCap: 34560000000,
    circulatingSupply: 50089000000,
    logoUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Ripple%20logo%2C%20digital%20currency%2C%20symbol&sign=b7c4d4ead118b432cb7e0aacde15b7a4',
    priceHistory: generatePriceHistory(30, 0.04, 0.68)
  }
];

// 模拟市场数据
export const marketData: MarketData = {
  totalMarketCap: 1876500000000,
  totalVolume: 87650000000,
  btcDominance: 42.8
};

// 生成市场占比数据
export const marketShareData = cryptoCurrencies.map(crypto => ({
  name: crypto.symbol,
  value: crypto.marketCap
}));