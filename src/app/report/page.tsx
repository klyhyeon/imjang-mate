'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import { ArrowLeft, MapPin, Share2 } from 'lucide-react';
import ScoreCard from '@/components/ScoreCard';
import NewsTimeline from '@/components/NewsTimeline';
import PriceChart from '@/components/PriceChart';
import InfraRadar from '@/components/InfraRadar';
import Checklist from '@/components/Checklist';
import { useStore } from '@/store/useStore';
import { getRegionData } from '@/data/mockData';
import type { RegionData, ThreeScore, InfraScore, NewsItem, ChecklistItem } from '@/types';

function ReportContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get('q') || '';
  const { checklists, updateChecklist, toggleCheckItem, updateCheckMemo } = useStore();

  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [region, setRegion] = useState<RegionData | null>(null);
  const [scores, setScores] = useState<ThreeScore | null>(null);
  const [infraScores, setInfraScores] = useState<InfraScore[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [checklist, setChecklist] = useState<ChecklistItem[]>([]);

  useEffect(() => {
    if (!query) {
      router.push('/');
      return;
    }
    const data = getRegionData(query);
    if (!data.region) {
      setNotFound(true);
      setLoading(false);
      return;
    }
    setRegion(data.region);
    setScores(data.scores);
    setInfraScores(data.infraScores);
    setNews(data.news);
    const saved = checklists[data.region.id];
    if (saved) {
      setChecklist(saved);
    } else {
      setChecklist(data.checklist);
      updateChecklist(data.region.id, data.checklist);
    }
    setLoading(false);
  }, [query, router, checklists, updateChecklist]);

  const handleToggleCheck = (itemId: string) => {
    if (!region) return;
    toggleCheckItem(region.id, itemId);
    setChecklist((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const handleMemoUpdate = (itemId: string, memo: string) => {
    if (!region) return;
    updateCheckMemo(region.id, itemId, memo);
    setChecklist((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, memo } : item))
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            &apos;{query}&apos; 검색 결과가 없습니다
          </h2>
          <p className="text-gray-500 mb-6">
            현재 MVP에서는 옥수동, 마곡동, 위례만 지원합니다.
          </p>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-3 bg-blue-500 text-white rounded-xl font-medium"
          >
            다시 검색하기
          </button>
        </div>
      </div>
    );
  }

  if (!region || !scores) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => router.push('/')}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="font-semibold text-gray-800">임장 리포트</h1>
          <button
            onClick={() => navigator.clipboard.writeText(window.location.href)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <Share2 className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 py-6 space-y-6">
        {/* Region Header */}
        <div>
          <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
            <MapPin className="w-4 h-4" />
            {region.city} {region.district}
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">{region.name}</h2>
          <p className="text-gray-600 bg-blue-50 px-4 py-2 rounded-xl inline-block">
            &ldquo;{region.description}&rdquo;
          </p>
        </div>

        {/* 3-Score Cards */}
        <ScoreCard scores={scores} />

        {/* Price Chart */}
        <PriceChart data={scores.price.priceHistory} />

        {/* Charts Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InfraRadar data={infraScores} />
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span className="text-lg">🏪</span>
              반경 500m 내 주요 시설
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">스타벅스</span>
                <span className="font-semibold">{scores.commerce.starbucks}개</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">병원/의원</span>
                <span className="font-semibold">{scores.commerce.hospital}개</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">대형마트</span>
                <span className="font-semibold">{scores.commerce.mart}개</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">약국</span>
                <span className="font-semibold">{scores.commerce.pharmacy}개</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">편의점</span>
                <span className="font-semibold">{scores.commerce.convenience}개</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">지하철역</span>
                <span className="font-semibold">{scores.commerce.subway}개</span>
              </div>
            </div>
          </div>
        </div>

        {/* News Timeline */}
        <NewsTimeline news={news} />

        {/* Checklist */}
        <Checklist
          items={checklist}
          regionId={region.id}
          onToggle={handleToggleCheck}
          onMemoUpdate={handleMemoUpdate}
        />

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 text-white text-center">
          <h3 className="font-bold text-lg mb-2">이 지역 전문 공인중개사 찾기</h3>
          <p className="text-blue-100 text-sm mb-4">
            {region.name} 전문 중개사를 연결해 드립니다
          </p>
          <button className="px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold">
            중개사 연결하기 (준비중)
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 py-8 mt-6 border-t border-gray-200 bg-white">
        <div className="max-w-3xl mx-auto text-center text-sm text-gray-500">
          <p>임장 메이트 MVP v1.0</p>
          <p className="mt-1">
            데이터는 참고용이며, 실제 투자 결정 시 전문가와 상담하세요.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function ReportPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      }
    >
      <ReportContent />
    </Suspense>
  );
}
