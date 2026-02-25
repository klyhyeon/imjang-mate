import SearchBar from '@/components/SearchBar';
import HotRegions from '@/components/HotRegions';
import { hotRegions } from '@/data/mockData';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="px-6 py-4">
        <div className="max-w-xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-800">
            <span className="text-blue-500">임장</span>메이트
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 py-12">
        {/* Hero */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
            오늘 어디로 임장 가시나요?
          </h2>
          <p className="text-gray-500">
            주소를 입력하면 상권·안전·뉴스를 한눈에 보여드려요
          </p>
        </div>

        {/* Search */}
        <SearchBar />

        {/* Hot Regions */}
        <HotRegions regions={hotRegions} />

        {/* Features Preview */}
        <div className="max-w-xl mx-auto mt-12">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">
            임장 메이트가 알려드리는 것들
          </h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-4 text-center shadow-md border border-gray-100">
              <div className="text-2xl mb-2">💰</div>
              <p className="text-sm font-medium text-gray-700">실거래가</p>
              <p className="text-xs text-gray-500 mt-1">1년 추이 분석</p>
            </div>
            <div className="bg-white rounded-xl p-4 text-center shadow-md border border-gray-100">
              <div className="text-2xl mb-2">🏪</div>
              <p className="text-sm font-medium text-gray-700">상권 점수</p>
              <p className="text-xs text-gray-500 mt-1">주요 인프라 분석</p>
            </div>
            <div className="bg-white rounded-xl p-4 text-center shadow-md border border-gray-100">
              <div className="text-2xl mb-2">🛡️</div>
              <p className="text-sm font-medium text-gray-700">안전 점수</p>
              <p className="text-xs text-gray-500 mt-1">CCTV·치안 등급</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="bg-white rounded-xl p-4 text-center shadow-md border border-gray-100">
              <div className="text-2xl mb-2">📰</div>
              <p className="text-sm font-medium text-gray-700">지역 뉴스</p>
              <p className="text-xs text-gray-500 mt-1">호재/악재 AI 분석</p>
            </div>
            <div className="bg-white rounded-xl p-4 text-center shadow-md border border-gray-100">
              <div className="text-2xl mb-2">✅</div>
              <p className="text-sm font-medium text-gray-700">체크리스트</p>
              <p className="text-xs text-gray-500 mt-1">현장 점검 항목</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 py-8 mt-12 border-t border-gray-200">
        <div className="max-w-xl mx-auto text-center text-sm text-gray-500">
          <p>임장 메이트 MVP v1.0</p>
          <p className="mt-1">데이터는 참고용이며, 실제 투자 결정 시 전문가와 상담하세요.</p>
        </div>
      </footer>
    </div>
  );
}
