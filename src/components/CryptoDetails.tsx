import { CryptoCurrency } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useTheme } from '@/hooks/useTheme';

interface CryptoDetailsProps {
  crypto: CryptoCurrency;
}

// 格式化大数字显示
const formatLargeNumber = (num: number): string => {
  if (num >= 1e9) {
    return `$${(num / 1e9).toFixed(2)}B`;
  } else if (num >= 1e6) {
    return `$${(num / 1e6).toFixed(2)}M`;
  } else if (num >= 1e3) {
    return `$${(num / 1e3).toFixed(2)}K`;
  }
  return `$${num.toFixed(2)}`;
};

export function CryptoDetails({ crypto }: CryptoDetailsProps) {
  const { isDark } = useTheme();
  
  return (
    <div className={cn(
      "rounded-xl p-6 shadow-lg transition-all duration-300",
      isDark ? "bg-gray-800/50" : "bg-white"
    )}>
      <div className="flex items-center mb-6">
        <img 
          src={crypto.logoUrl} 
          alt={crypto.name} 
          className="h-16 w-16 rounded-full mr-4 object-cover border-2 border-blue-500"
        />
        <div>
          <h2 className="text-2xl font-bold">{crypto.name}</h2>
          <div className="flex items-center">
            <span className="text-lg text-gray-500 dark:text-gray-400 mr-4">{crypto.symbol}</span>
            <span className={`text-lg font-semibold ${crypto.change24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
              {crypto.change24h >= 0 ? '+' : ''}{crypto.change24h}%
            </span>
          </div>
        </div>
      </div>
      
      <div className="text-3xl font-bold mb-6 text-right">
        ${crypto.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="p-4 rounded-lg border" style={{ borderColor: isDark ? '#374151' : '#e5e7eb' }}>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">市值</p>
          <p className="text-lg font-semibold">{formatLargeNumber(crypto.marketCap)}</p>
        </div>
        <div className="p-4 rounded-lg border" style={{ borderColor: isDark ? '#374151' : '#e5e7eb' }}>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">24小时交易量</p>
          <p className="text-lg font-semibold">{formatLargeNumber(crypto.volume24h)}</p>
        </div>
        <div className="p-4 rounded-lg border" style={{ borderColor: isDark ? '#374151' : '#e5e7eb' }}>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">流通供应量</p>
          <p className="text-lg font-semibold">{crypto.circulatingSupply.toLocaleString()}</p>
        </div>
        <div className="p-4 rounded-lg border" style={{ borderColor: isDark ? '#374151' : '#e5e7eb' }}>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">市值排名</p>
          <p className="text-lg font-semibold">#1</p>
        </div>
      </div>
      
      <div className="flex justify-end space-x-3">
        <button className={cn(
          "px-4 py-2 rounded-lg border font-medium transition-colors",
          isDark 
            ? "bg-gray-700 border-gray-600 hover:bg-gray-600" 
            : "bg-gray-100 border-gray-200 hover:bg-gray-200"
        )}>
          <i className="fa-solid fa-arrow-down mr-1"></i> 卖出
        </button>
        <button className={cn(
          "px-4 py-2 rounded-lg bg-blue-600 text-white font-medium transition-colors hover:bg-blue-700"
        )}>
          <i className="fa-solid fa-arrow-up mr-1"></i> 买入
        </button>
      </div>
    </div>
  );
}