 import { clsx, type ClassValue } from "clsx"
 import { twMerge } from "tailwind-merge"
 
 export function cn(...inputs: ClassValue[]) {
   return twMerge(clsx(inputs))
 }
 
 // 格式化价格显示
 export function formatPrice(price: number): string {
   if (price >= 1000) {
     return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
   } else if (price >= 1) {
     return `$${price.toFixed(2)}`;
   } else if (price >= 0.001) {
     return `$${price.toFixed(4)}`;
   } else {
     return `$${price.toExponential(4)}`;
   }
 }
 
 // 格式化大数字显示
 export function formatLargeNumber(num: number): string {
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
 }
 
 // 生成随机颜色
 export function generateRandomColor(index: number): string {
   const colors = [
     '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', 
     '#06b6d4', '#6366f1', '#14b8a6', '#f97316', '#84cc16', '#a855f7'
   ];
   return colors[index % colors.length];
 }
