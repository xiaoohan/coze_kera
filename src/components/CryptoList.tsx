import { useState } from 'react';
import { CryptoCurrency } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useTheme } from '@/hooks/useTheme';

interface CryptoListProps {
  cryptocurrencies: CryptoCurrency[];
  onSelectCrypto: (crypto: CryptoCurrency) => void;
  selectedCryptoId?: string;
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

// 格式化价格显示
const formatPrice = (price: number): string => {
  if (price >= 1000) {
    return `$${price.toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
  } else if (price >= 1) {
    return `$${price.toFixed(2)}`;
  } else {
    return `$${price.toFixed(4)}`;
  }
};

export function CryptoList({ cryptocurrencies, onSelectCrypto, selectedCryptoId }: CryptoListProps) {
  const { isDark } = useTheme();
  const [sortField, setSortField] = useState<keyof CryptoCurrency>('marketCap');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  
  // 排序加密货币列表
  const sortedCryptos = [...cryptocurrencies].sort((a, b) => {
    if (sortDirection === 'asc') {
      return a[sortField] > b[sortField] ? 1 : -1;
    } else {
      return a[sortField] < b[sortField] ? 1 : -1;
    }
  });
  
  // 处理排序字段变更
  const handleSort = (field: keyof CryptoCurrency) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };
  
  return (
    <div className={cn(
      "rounded-xl shadow-lg overflow-hidden transition-all duration-300",
      isDark ? "bg-gray-800/50" : "bg-white"
    )}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className={cn(
              "border-b",
              isDark ? "border-gray-700" : "border-gray-200"
            )}>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                #
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                名称
              </th>
              <th 
                className="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:text-blue-500"
                onClick={() => handleSort('price')}
              >
                <div className="flex items-center justify-end space-x-1">
                  <span>价格</span>
                  {sortField === 'price' && (
                    <i className={`fa-solid ${sortDirection === 'asc' ? 'fa-arrow-up' : 'fa-arrow-down'}`}></i>
                  )}
                </div>
              </th>
              <th 
                className="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:text-blue-500"
                onClick={() => handleSort('change24h')}
              >
                <div className="flex items-center justify-end space-x-1">
                  <span>24h %</span>
                  {sortField === 'change24h' && (
                    <i className={`fa-solid ${sortDirection === 'asc' ? 'fa-arrow-up' : 'fa-arrow-down'}`}></i>
                  )}
                </div>
              </th>
              <th 
                className="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:text-blue-500"
                onClick={() => handleSort('volume24h')}
              >
                <div className="flex items-center justify-end space-x-1">
                  <span>24h 交易量</span>
                  {sortField === 'volume24h' && (
                    <i className={`fa-solid ${sortDirection === 'asc' ? 'fa-arrow-up' : 'fa-arrow-down'}`}></i>
                  )}
                </div>
              </th>
              <th 
                className="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:text-blue-500"
                onClick={() => handleSort('marketCap')}
              >
                <div className="flex items-center justify-end space-x-1">
                  <span>市值</span>
                  {sortField === 'marketCap' && (
                    <i className={`fa-solid ${sortDirection === 'asc' ? 'fa-arrow-up' : 'fa-arrow-down'}`}></i>
                  )}
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: isDark ? '#374151' : '#e5e7eb' }}>
            {sortedCryptos.map((crypto, index) => (
              <tr 
                key={crypto.id}
                onClick={() => onSelectCrypto(crypto)}
                className={cn(
                  "hover:bg-gray-100 dark:hover:bg-gray-700/50 cursor-pointer transition-colors",
                  selectedCryptoId === crypto.id ? (isDark ? "bg-blue-900/30" : "bg-blue-50") : ""
                )}
              >
                <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-500 dark:text-gray-400">
                  {index + 1}
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <img 
                      src={crypto.logoUrl} 
                      alt={crypto.name} 
                      className="h-8 w-8 rounded-full mr-3 object-cover"
                    />
                    <div>
                      <div className="text-sm font-medium">{crypto.name}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">{crypto.symbol}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-right font-medium">
                  {formatPrice(crypto.price)}
                </td>
                <td className={`px-4 py-4 whitespace-nowrap text-sm text-right font-medium ${
                  crypto.change24h >= 0 ? 'text-green-500' : 'text-red-500'
                }`}>
                  <div className="flex items-center justify-end">
                    {crypto.change24h >= 0 ? (
                      <i className="fa-solid fa-arrow-up mr-1 text-xs"></i>
                    ) : (
                      <i className="fa-solid fa-arrow-down mr-1 text-xs"></i>
                    )}
                    {Math.abs(crypto.change24h)}%
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-right text-gray-500 dark:text-gray-400">
                  {formatLargeNumber(crypto.volume24h)}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-right font-medium">
                  {formatLargeNumber(crypto.marketCap)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}