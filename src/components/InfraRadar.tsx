'use client';

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';
import { InfraScore } from '@/types';

interface Props {
  data: InfraScore[];
}

export default function InfraRadar({ data }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5">
      <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <span className="text-lg">🎯</span>
        인프라 점수
      </h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
            <PolarGrid stroke="#E5E7EB" />
            <PolarAngleAxis
              dataKey="category"
              tick={{ fontSize: 13, fill: '#4B5563' }}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={{ fontSize: 10, fill: '#9CA3AF' }}
            />
            <Radar
              name="점수"
              dataKey="score"
              stroke="#8B5CF6"
              fill="#8B5CF6"
              fillOpacity={0.3}
              strokeWidth={2}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-5 gap-2 mt-2">
        {data.map((item) => (
          <div key={item.category} className="text-center">
            <p className="text-xs text-gray-500">{item.category}</p>
            <p className="text-sm font-semibold text-gray-800">{item.score}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
