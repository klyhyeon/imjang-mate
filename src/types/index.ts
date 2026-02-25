// 지역 데이터 타입
export interface RegionData {
  id: string;
  name: string; // 예: "옥수동"
  district: string; // 예: "성동구"
  city: string; // 예: "서울시"
  description: string; // 한 줄 평
  coordinates: {
    lat: number;
    lng: number;
  };
}

// 3-Score 타입
export interface ThreeScore {
  price: PriceScore;
  commerce: CommerceScore;
  safety: SafetyScore;
}

export interface PriceScore {
  avgPrice: number; // 평균 실거래가 (만원)
  priceChange: number; // 전년 대비 변동률 (%)
  transactionCount: number; // 최근 거래 건수
  priceHistory: PriceHistory[];
}

export interface PriceHistory {
  date: string; // YYYY-MM
  price: number; // 만원
  count: number; // 거래 건수
}

export interface CommerceScore {
  score: number; // 0-100
  starbucks: number;
  hospital: number;
  mart: number;
  pharmacy: number;
  convenience: number;
  subway: number;
}

export interface SafetyScore {
  score: number; // 0-100
  cctvCount: number;
  crimeGrade: string; // A, B, C, D
  policeStation: number; // 반경 내 경찰서/파출소
  streetLightDensity: number; // 가로등 밀도
}

// 인프라 점수 (방사형 차트용)
export interface InfraScore {
  category: string;
  score: number;
  fullMark: number;
}

// 뉴스 데이터
export interface NewsItem {
  id: string;
  title: string;
  description: string;
  link: string;
  pubDate: string;
  sentiment: 'positive' | 'negative' | 'neutral'; // 호재/악재/중립
  keywords: string[];
}

// 임장 체크리스트
export interface ChecklistItem {
  id: string;
  category: string;
  label: string;
  checked: boolean;
  memo: string;
}

// 핫한 지역
export interface HotRegion {
  rank: number;
  name: string;
  district: string;
  searchCount: number;
  trend: 'up' | 'down' | 'same';
}

// 검색 결과
export interface SearchResult {
  region: RegionData;
  scores: ThreeScore;
  infraScores: InfraScore[];
  news: NewsItem[];
  checklist: ChecklistItem[];
}
