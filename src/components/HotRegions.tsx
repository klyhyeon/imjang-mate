'use client';

import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { HotRegion } from '@/types';
import { useStore } from '@/store/useStore';

interface Props {
  regions: HotRegion[];
}

export default function HotRegions({ regions }: Props) {
  const router = useRouter();
  const { addRecentSearch } = useStore();

  const handleClick = (name: string) => {
    addRecentSearch(name);
    router.push(`/report?q=${encodeURIComponent(name)}`);
  };

  const getTrendIcon = (trend: HotRegion['trend']) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-red-500" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-blue-500" />;
      default:
        return <Minus className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto mt-8">
      <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <span className="text-xl">🔥</span>
        핫한 임장 지역 TOP 5
      </h2>
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        {regions.map((region, index) => (
          <button
            key={region.name}
            onClick={() => handleClick(region.name)}
            className={`w-full px-4 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors ${
              index !== regions.length - 1 ? 'border-b border-gray-100' : ''
            }`}
          >
            <div className="flex items-center gap-4">
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold ${
                  region.rank === 1
                    ? 'bg-yellow-100 text-yellow-700'
                    : region.rank === 2
                    ? 'bg-gray-100 text-gray-600'
                    : region.rank === 3
                    ? 'bg-orange-100 text-orange-700'
                    : 'bg-gray-50 text-gray-500'
                }`}
              >
                {region.rank}
              </span>
              <div className="text-left">
                <p className="font-medium text-gray-800">{region.name}</p>
                <p className="text-sm text-gray-500">{region.district}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">
                {region.searchCount.toLocaleString()}회
              </span>
              {getTrendIcon(region.trend)}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
