import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { PriceHistory } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useTheme } from '@/hooks/useTheme';

interface PriceChartProps {
  data: PriceHistory[];
  title: string;
  color?: string;
  height?: number;
}

export function PriceChart({ data, title, color = '#3b82f6', height = 300 }: PriceChartProps) {
  const { isDark } = useTheme();
  const textColor = isDark ? 'text-gray-300' : 'text-gray-700';
  
  // 格式化价格显示
  const formatPrice = (value: number) => {
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(1)}k`;
    }
    return `$${value.toFixed(2)}`;
  };
  
  // 格式化日期显示
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };
  
  return (
    <div className={cn(
      "rounded-xl p-4 shadow-lg transition-all duration-300",
      isDark ? "bg-gray-800/50" : "bg-white"
    )}>
      <h3 className={`text-lg font-semibold mb-4 ${textColor}`}>{title}</h3>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
          >
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.8}/>
                <stop offset="95%" stopColor={color} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#374151" : "#e5e7eb"} vertical={false} />
            <XAxis 
              dataKey="date" 
              tickFormatter={formatDate}
              tick={{ fontSize: 12, fill: isDark ? "#9ca3af" : "#6b7280" }}
              axisLine={{ stroke: isDark ? "#374151" : "#e5e7eb" }}
              tickLine={false}
            />
            <YAxis 
              tickFormatter={formatPrice}
              tick={{ fontSize: 12, fill: isDark ? "#9ca3af" : "#6b7280" }}
              axisLine={false}
              tickLine={false}
              orientation="right"
            />
            <Tooltip
              formatter={(value) => [`$${Number(value).toFixed(2)}`, '价格']}
              contentStyle={{
                backgroundColor: isDark ? '#1f2937' : '#ffffff',
                borderColor: isDark ? '#374151' : '#e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                color: isDark ? '#f9fafb' : '#111827'
              }}
              labelStyle={{ fontWeight: 'bold', marginBottom: '4px' }}
            />
            <Line
              type="monotone"
              dataKey="price"
              stroke={color}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 6, strokeWidth: 0 }}
              name="价格 (USD)"
              animationDuration={1500}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}