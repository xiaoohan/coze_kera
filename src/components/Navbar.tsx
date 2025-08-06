import { useTheme } from '@/hooks/useTheme';
import { cn } from '@/lib/utils';

export function Navbar() {
  const { theme, toggleTheme, isDark } = useTheme();
  
  return (
    <nav className={cn(
      "sticky top-0 z-50 w-full backdrop-blur-lg border-b",
      isDark ? "bg-gray-900/80 border-gray-800" : "bg-white/80 border-gray-200"
    )}>
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <i className="fa-solid fa-chart-line text-blue-500 text-2xl"></i>
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            CryptoVision
          </h1>
        </div>
        
        <div className="hidden md:flex items-center space-x-6">
          <a href="#" className="font-medium text-blue-600 hover:text-blue-700 transition-colors">
            市场
          </a>
          <a href="#" className="font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            投资组合
          </a>
          <a href="#" className="font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            新闻
          </a>
          <a href="#" className="font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            学习
          </a>
        </div>
        
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleTheme}
            className={cn(
              "p-2 rounded-full transition-colors",
              isDark ? "bg-gray-800 text-yellow-400 hover:bg-gray-700" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            )}
            aria-label={theme === 'light' ? '切换到深色模式' : '切换到浅色模式'}
          >
            {isDark ? (
              <i className="fa-solid fa-sun"></i>
            ) : (
              <i className="fa-solid fa-moon"></i>
            )}
          </button>
          
          <button className="hidden md:flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full transition-all transform hover:scale-105">
            <i className="fa-solid fa-user-circle"></i>
            <span>登录</span>
          </button>
          
          <button className="md:hidden p-2 rounded-full" aria-label="菜单">
            <i className="fa-solid fa-bars"></i>
          </button>
        </div>
      </div>
    </nav>
  );
}