import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { cn } from '@/lib/utils';
import { useTheme } from '@/hooks/useTheme';

interface MarketShareChartProps {
  data: { name: string; value: number }[];
}

// 生成不同的颜色
const generateColors = (count: number): string[] => {
  const colors = [
    '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', 
    '#06b6d4', '#6366f1', '#14b8a6', '#f97316', '#84cc16', '#a855f7'
  ];
  
  // 如果需要更多颜色，循环使用
  return Array.from({ length: count }, (_, i) => colors[i % colors.length]);
};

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

export function MarketShareChart({ data }: MarketShareChartProps) {
  const { isDark } = useTheme();
  const colors = generateColors(data.length);
  
  // 计算总价值用于百分比计算
  const totalValue = data.reduce((sum, item) => sum + item.value, 0);
  
  return (
    <div className={cn(
      "rounded-xl p-4 shadow-lg transition-all duration-300",
      isDark ? "bg-gray-800/50" : "bg-white"
    )}>
      <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
        市场占比分布
      </h3>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={2}
              dataKey="value"
              animationDuration={1500}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              labelLine={false}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => [formatLargeNumber(Number(value)), '市值']}
              contentStyle={{
                backgroundColor: isDark ? '#1f2937' : '#ffffff',
                borderColor: isDark ? '#374151' : '#e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                color: isDark ? '#f9fafb' : '#111827'
              }}
              formatter={(value, name) => [
                `${formatLargeNumber(Number(value))} (${((Number(value) / totalValue) * 100).toFixed(1)}%)`, 
                `${name} 市值`
              ]}
            />
            <Legend 
              layout="vertical" 
              verticalAlign="middle" 
              align="right"
              wrapperStyle={{ paddingLeft: '20px' }}
              iconType="circle"
              iconSize={8}
              formatter={(value) => <span style={{ fontSize: '12px' }}>{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}