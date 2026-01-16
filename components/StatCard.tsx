
import React from 'react';
import { LucideIcon } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

interface StatCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  colorClass: string;
  secondaryInfo?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, colorClass, secondaryInfo }) => {
  return (
    <div className={`bg-white rounded-2xl shadow-sm border-l-4 ${colorClass} p-6 transition-all hover:shadow-md`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-500 font-medium text-sm uppercase tracking-wider">{title}</h3>
        <div className={`p-2 rounded-lg bg-opacity-10 ${colorClass.replace('border-', 'bg-')}`}>
          <Icon className={`w-5 h-5 ${colorClass.replace('border-', 'text-')}`} />
        </div>
      </div>
      <div className="flex flex-col">
        <span className="text-2xl font-bold text-gray-800">{formatCurrency(value)}</span>
        {secondaryInfo && (
          <span className="text-xs font-semibold text-gray-400 mt-1">
            {secondaryInfo}
          </span>
        )}
      </div>
    </div>
  );
};

export default StatCard;
