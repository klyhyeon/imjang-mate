'use client';

import { DollarSign, Store, Shield } from 'lucide-react';
import { ThreeScore } from '@/types';

interface Props {
  scores: ThreeScore;
}

export default function ScoreCard({ scores }: Props) {
  const formatPrice = (price: number) => {
    if (price >= 10000) {
      const uk = Math.floor(price / 10000);
      const man = price % 10000;
      return man > 0 ? `${uk}억 ${man.toLocaleString()}만` : `${uk}억`;
    }
    return `${price.toLocaleString()}만`;
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A':
        return 'text-green-600 bg-green-100';
      case 'B':
        return 'text-blue-600 bg-blue-100';
      case 'C':
        return 'text-yellow-600 bg-yellow-100';
      default:
        return 'text-red-600 bg-red-100';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* 가격 */}
      <div className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-blue-100 rounded-xl">
            <DollarSign className="w-5 h-5 text-blue-600" />
          </div>
          <span className="font-semibold text-gray-800">가격</span>
        </div>
        <p className="text-2xl font-bold text-gray-900 mb-1">
          {formatPrice(scores.price.avgPrice)}
        </p>
        <div className="flex items-center gap-2 text-sm">
          <span
            className={`font-medium ${
              scores.price.priceChange >= 0 ? 'text-red-500' : 'text-blue-500'
            }`}
          >
            {scores.price.priceChange >= 0 ? '+' : ''}
            {scores.price.priceChange}%
          </span>
          <span className="text-gray-500">전년 대비</span>
        </div>
        <p className="text-xs text-gray-400 mt-2">
          최근 거래 {scores.price.transactionCount}건
        </p>
      </div>

      {/* 상권 */}
      <div className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-purple-100 rounded-xl">
            <Store className="w-5 h-5 text-purple-600" />
          </div>
          <span className="font-semibold text-gray-800">상권</span>
        </div>
        <p className="text-2xl font-bold text-gray-900 mb-1">
          {scores.commerce.score}
          <span className="text-base font-normal text-gray-500">/100</span>
        </p>
        <div className="grid grid-cols-3 gap-2 mt-3 text-xs">
          <div className="text-center">
            <p className="text-gray-500">스타벅스</p>
            <p className="font-semibold text-gray-800">{scores.commerce.starbucks}</p>
          </div>
          <div className="text-center">
            <p className="text-gray-500">병원</p>
            <p className="font-semibold text-gray-800">{scores.commerce.hospital}</p>
          </div>
          <div className="text-center">
            <p className="text-gray-500">지하철</p>
            <p className="font-semibold text-gray-800">{scores.commerce.subway}</p>
          </div>
        </div>
      </div>

      {/* 안전 */}
      <div className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-green-100 rounded-xl">
            <Shield className="w-5 h-5 text-green-600" />
          </div>
          <span className="font-semibold text-gray-800">안전</span>
        </div>
        <div className="flex items-center gap-3 mb-1">
          <p className="text-2xl font-bold text-gray-900">
            {scores.safety.score}
            <span className="text-base font-normal text-gray-500">/100</span>
          </p>
          <span
            className={`px-2 py-1 rounded-lg text-xs font-bold ${getGradeColor(
              scores.safety.crimeGrade
            )}`}
          >
            {scores.safety.crimeGrade}등급
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
          <div>
            <p className="text-gray-500">CCTV</p>
            <p className="font-semibold text-gray-800">{scores.safety.cctvCount}대</p>
          </div>
          <div>
            <p className="text-gray-500">경찰서</p>
            <p className="font-semibold text-gray-800">{scores.safety.policeStation}개소</p>
          </div>
        </div>
      </div>
    </div>
  );
}
