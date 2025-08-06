import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { CryptoList } from '@/components/CryptoList';
import { CryptoDetails } from '@/components/CryptoDetails';
import { PriceChart } from '@/components/PriceChart';
import { MarketOverview } from '@/components/MarketOverview';
 import { MarketShareChart } from '@/components/MarketShareChart';
 import { CryptoCurrency } from '@/lib/types';
 import { marketData, cryptoCurrencies, marketShareData } from '@/lib/mockData';
 import { useTheme } from '@/hooks/useTheme';

export default function Home() {
  const [selectedCrypto, setSelectedCrypto] = useState<CryptoCurrency | null>(cryptoCurrencies[0] || null);
  const { isDark } = useTheme();
  
  const handleSelectCrypto = (crypto: CryptoCurrency) => {
    setSelectedCrypto(crypto);
    // 滚动到详情区域
    document.getElementById('crypto-details')?.scrollIntoView({ behavior: 'smooth' });
  };
  
  return (
    <div className={isDark ? 'bg-gray-900 text-white min-h-screen' : 'bg-gray-50 text-gray-900 min-h-screen'}>
      <Navbar />
      
      <main className="container mx-auto px-4 py-6">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            加密货币市场监控
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            实时追踪加密货币价格、市值和市场趋势
          </p>
        </div>
        
        {/* 市场概览 */}
        <MarketOverview data={marketData} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* 市场占比图 */}
          <div className="lg:col-span-1">
            <MarketShareChart data={marketShareData} />
          </div>
          
          {/* 比特币价格图表 */}
          <div className="lg:col-span-2">
            <PriceChart 
              data={cryptoCurrencies[0]?.priceHistory || []} 
              title="比特币 (BTC) 价格走势 (30天)" 
              color="#3b82f6" 
            />
          </div>
        </div>
        
        {/* 币种列表 */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">加密货币列表</h2>
          <CryptoList 
            cryptocurrencies={cryptoCurrencies} 
            onSelectCrypto={handleSelectCrypto}
            selectedCryptoId={selectedCrypto?.id}
          />
        </div>
        
        {/* 选中币种详情 */}
        {selectedCrypto && (
          <div id="crypto-details" className="mb-8">
            <h2 className="text-2xl font-bold mb-4">币种详情</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <CryptoDetails crypto={selectedCrypto} />
              </div>
              <div className="lg:col-span-2">
                <PriceChart 
                  data={selectedCrypto.priceHistory} 
                  title={`${selectedCrypto.name} (${selectedCrypto.symbol}) 价格走势 (30天)`} 
                  color={selectedCrypto.symbol === 'BTC' ? '#3b82f6' : '#10b981'} 
                />
              </div>
            </div>
          </div>
        )}
      </main>
      
      <footer className={`py-6 border-t ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
        <div className="container mx-auto px-4 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>CryptoVision © {new Date().getFullYear()} - 加密货币市场数据仅供参考</p>
          <p className="mt-1">数据更新时间: {new Date().toLocaleTimeString()}</p>
        </div>
      </footer>
    </div>
  );
}