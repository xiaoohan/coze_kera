import { MarketData } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useTheme } from '@/hooks/useTheme';

interface MarketOverviewProps {
  data: MarketData;
}

// 格式化大数字显示
const formatLargeNumber = (num: number): string => {
  if (num >= 1e12) {
    return `$${(num / 1e12).toFixed(2)}T`;
  } else if (num >= 1e9) {
    return `$${(num / 1e9).toFixed(2)}B`;
  } else if (num >= 1e6) {
    return `$${(num / 1e6).toFixed(2)}M`;
  } else if (num >= 1e3) {
    return `$${(num / 1e3).toFixed(2)}K`;
  }
  return `$${num.toFixed(2)}`;
};

export function MarketOverview({ data }: MarketOverviewProps) {
  const { isDark } = useTheme();
  
  return (
    <div className={cn(
      "grid grid-cols-1 md:grid-cols-3 gap-4 my-6",
      "rounded-xl p-4 shadow-lg transition-all duration-300",
      isDark ? "bg-gray-800/50" : "bg-white"
    )}>
      <div className="p-4 rounded-lg border" style={{ borderColor: isDark ? '#374151' : '#e5e7eb' }}>
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">总市值</p>
        <h3 className="text-2xl font-bold">{formatLargeNumber(data.totalMarketCap)}</h3>
        <div className="flex items-center mt-1 text-sm text-green-500">
          <i className="fa-solid fa-arrow-up mr-1"></i>
          <span>2.4%</span>
          <span className="text-gray-500 dark:text-gray-400 ml-1">过去24小时</span>
        </div>
      </div>
      
      <div className="p-4 rounded-lg border" style={{ borderColor: isDark ? '#374151' : '#e5e7eb' }}>
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">24小时交易量</p>
        <h3 className="text-2xl font-bold">{formatLargeNumber(data.totalVolume)}</h3>
        <div className="flex items-center mt-1 text-sm text-red-500">
          <i className="fa-solid fa-arrow-down mr-1"></i>
          <span>1.2%</span>
          <span className="text-gray-500 dark:text-gray-400 ml-1">过去24小时</span>
        </div>
      </div>
      
      <div className="p-4 rounded-lg border" style={{ borderColor: isDark ? '#374151' : '#e5e7eb' }}>
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">比特币 Dominance</p>
        <h3 className="text-2xl font-bold">{data.btcDominance}%</h3>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2">
          <div 
            className="bg-blue-600 h-2 rounded-full" 
            style={{ width: `${data.btcDominance}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
          <span>BTC</span>
          <span>Altcoins</span>
        </div>
      </div>
    </div>
  );
}