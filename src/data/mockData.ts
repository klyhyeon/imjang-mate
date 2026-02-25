import {
  RegionData,
  ThreeScore,
  InfraScore,
  NewsItem,
  ChecklistItem,
  HotRegion,
} from '@/types';

// 핫한 지역 TOP 5
export const hotRegions: HotRegion[] = [
  { rank: 1, name: '옥수동', district: '성동구', searchCount: 2847, trend: 'up' },
  { rank: 2, name: '마곡동', district: '강서구', searchCount: 2134, trend: 'up' },
  { rank: 3, name: '위례', district: '송파구', searchCount: 1892, trend: 'same' },
  { rank: 4, name: '청라동', district: '인천 서구', searchCount: 1654, trend: 'up' },
  { rank: 5, name: '동탄2신도시', district: '화성시', searchCount: 1523, trend: 'down' },
];

// 지역 데이터
export const regions: Record<string, RegionData> = {
  '옥수동': {
    id: 'oksu',
    name: '옥수동',
    district: '성동구',
    city: '서울시',
    description: '평지는 적지만 한강 접근성이 뛰어난 직주근접 지역',
    coordinates: { lat: 37.5407, lng: 127.0177 },
  },
  '마곡동': {
    id: 'magok',
    name: '마곡동',
    district: '강서구',
    city: '서울시',
    description: '마곡산업단지와 함께 성장하는 서울 서남부 신도시',
    coordinates: { lat: 37.5665, lng: 126.8284 },
  },
  '위례': {
    id: 'wirye',
    name: '위례',
    district: '송파구',
    city: '서울시',
    description: '계획도시의 정주환경과 강남 접근성을 갖춘 신도시',
    coordinates: { lat: 37.4764, lng: 127.1453 },
  },
};

// 3-Score 데이터
export const scores: Record<string, ThreeScore> = {
  '옥수동': {
    price: {
      avgPrice: 158000, // 15.8억
      priceChange: 5.2,
      transactionCount: 42,
      priceHistory: [
        { date: '2025-03', price: 152000, count: 8 },
        { date: '2025-04', price: 153500, count: 12 },
        { date: '2025-05', price: 155000, count: 9 },
        { date: '2025-06', price: 154200, count: 7 },
        { date: '2025-07', price: 156800, count: 11 },
        { date: '2025-08', price: 157500, count: 6 },
        { date: '2025-09', price: 156000, count: 8 },
        { date: '2025-10', price: 158200, count: 10 },
        { date: '2025-11', price: 157800, count: 9 },
        { date: '2025-12', price: 159000, count: 7 },
        { date: '2026-01', price: 158500, count: 5 },
        { date: '2026-02', price: 158000, count: 3 },
      ],
    },
    commerce: {
      score: 78,
      starbucks: 4,
      hospital: 12,
      mart: 2,
      pharmacy: 8,
      convenience: 23,
      subway: 2,
    },
    safety: {
      score: 82,
      cctvCount: 156,
      crimeGrade: 'B',
      policeStation: 1,
      streetLightDensity: 85,
    },
  },
  '마곡동': {
    price: {
      avgPrice: 125000,
      priceChange: 8.7,
      transactionCount: 67,
      priceHistory: [
        { date: '2025-03', price: 112000, count: 15 },
        { date: '2025-04', price: 114500, count: 18 },
        { date: '2025-05', price: 116000, count: 12 },
        { date: '2025-06', price: 118200, count: 14 },
        { date: '2025-07', price: 119800, count: 16 },
        { date: '2025-08', price: 120500, count: 11 },
        { date: '2025-09', price: 121000, count: 13 },
        { date: '2025-10', price: 122200, count: 15 },
        { date: '2025-11', price: 123800, count: 10 },
        { date: '2025-12', price: 124000, count: 8 },
        { date: '2026-01', price: 124500, count: 6 },
        { date: '2026-02', price: 125000, count: 4 },
      ],
    },
    commerce: {
      score: 72,
      starbucks: 6,
      hospital: 8,
      mart: 3,
      pharmacy: 12,
      convenience: 31,
      subway: 3,
    },
    safety: {
      score: 88,
      cctvCount: 234,
      crimeGrade: 'A',
      policeStation: 2,
      streetLightDensity: 92,
    },
  },
  '위례': {
    price: {
      avgPrice: 142000,
      priceChange: 3.1,
      transactionCount: 35,
      priceHistory: [
        { date: '2025-03', price: 138000, count: 10 },
        { date: '2025-04', price: 138500, count: 8 },
        { date: '2025-05', price: 139000, count: 9 },
        { date: '2025-06', price: 139500, count: 7 },
        { date: '2025-07', price: 140000, count: 11 },
        { date: '2025-08', price: 140200, count: 6 },
        { date: '2025-09', price: 140800, count: 8 },
        { date: '2025-10', price: 141000, count: 5 },
        { date: '2025-11', price: 141500, count: 7 },
        { date: '2025-12', price: 141800, count: 4 },
        { date: '2026-01', price: 142000, count: 3 },
        { date: '2026-02', price: 142000, count: 2 },
      ],
    },
    commerce: {
      score: 85,
      starbucks: 5,
      hospital: 15,
      mart: 4,
      pharmacy: 14,
      convenience: 28,
      subway: 1,
    },
    safety: {
      score: 91,
      cctvCount: 289,
      crimeGrade: 'A',
      policeStation: 2,
      streetLightDensity: 95,
    },
  },
};

// 인프라 점수 (방사형 차트)
export const infraScores: Record<string, InfraScore[]> = {
  '옥수동': [
    { category: '교통', score: 85, fullMark: 100 },
    { category: '교육', score: 72, fullMark: 100 },
    { category: '상권', score: 78, fullMark: 100 },
    { category: '의료', score: 80, fullMark: 100 },
    { category: '자연', score: 92, fullMark: 100 },
  ],
  '마곡동': [
    { category: '교통', score: 82, fullMark: 100 },
    { category: '교육', score: 68, fullMark: 100 },
    { category: '상권', score: 72, fullMark: 100 },
    { category: '의료', score: 75, fullMark: 100 },
    { category: '자연', score: 78, fullMark: 100 },
  ],
  '위례': [
    { category: '교통', score: 70, fullMark: 100 },
    { category: '교육', score: 88, fullMark: 100 },
    { category: '상권', score: 85, fullMark: 100 },
    { category: '의료', score: 82, fullMark: 100 },
    { category: '자연', score: 80, fullMark: 100 },
  ],
};

// 뉴스 데이터
export const newsData: Record<string, NewsItem[]> = {
  '옥수동': [
    {
      id: '1',
      title: '성동구 옥수동 일대 재개발 정비구역 지정 추진',
      description: '서울시 성동구가 옥수동 일대 노후 주거지역에 대한 재개발 정비구역 지정을 본격 추진한다.',
      link: '#',
      pubDate: '2026-02-24',
      sentiment: 'positive',
      keywords: ['재개발', '정비구역'],
    },
    {
      id: '2',
      title: '옥수역 인근 GTX-C 환승역 확정',
      description: 'GTX-C 노선의 옥수역 환승 연결이 최종 확정되어 교통 편의성이 크게 개선될 전망이다.',
      link: '#',
      pubDate: '2026-02-20',
      sentiment: 'positive',
      keywords: ['GTX', '교통'],
    },
    {
      id: '3',
      title: '한강변 고도제한 완화 검토... 옥수동 재건축 기대감',
      description: '서울시가 한강변 고도제한 완화를 검토 중이며, 옥수동 일대 재건축 사업에 긍정적 영향 예상.',
      link: '#',
      pubDate: '2026-02-18',
      sentiment: 'positive',
      keywords: ['고도제한', '재건축'],
    },
    {
      id: '4',
      title: '성동구 전세가율 60% 돌파... 매매 전환 수요 증가',
      description: '성동구 전세가율이 60%를 돌파하며 전세에서 매매로 전환하려는 수요가 늘고 있다.',
      link: '#',
      pubDate: '2026-02-15',
      sentiment: 'neutral',
      keywords: ['전세가율', '매매전환'],
    },
    {
      id: '5',
      title: '옥수동 일부 단지 주차난 심각... 주민 불편 호소',
      description: '옥수동 일부 구축 아파트의 주차 공간 부족 문제가 지속되고 있어 주민들의 불편이 가중되고 있다.',
      link: '#',
      pubDate: '2026-02-10',
      sentiment: 'negative',
      keywords: ['주차난', '주민불편'],
    },
  ],
  '마곡동': [
    {
      id: '1',
      title: '마곡산업단지 대기업 입주 러시... 일자리 1만개 창출',
      description: '마곡산업단지에 대기업들의 입주가 이어지며 향후 3년간 1만개 이상의 일자리가 창출될 전망이다.',
      link: '#',
      pubDate: '2026-02-23',
      sentiment: 'positive',
      keywords: ['마곡산업단지', '일자리'],
    },
    {
      id: '2',
      title: '마곡지구 상업시설 확충... 생활 인프라 개선',
      description: '마곡지구 내 대형 상업시설 추가 개발이 확정되어 주민들의 생활 편의성이 높아질 전망.',
      link: '#',
      pubDate: '2026-02-19',
      sentiment: 'positive',
      keywords: ['상업시설', '인프라'],
    },
    {
      id: '3',
      title: '마곡~여의도 간 급행버스 노선 신설',
      description: '마곡동에서 여의도까지 급행버스 노선이 신설되어 출퇴근 시간이 단축될 예정이다.',
      link: '#',
      pubDate: '2026-02-14',
      sentiment: 'positive',
      keywords: ['급행버스', '교통'],
    },
    {
      id: '4',
      title: '마곡동 아파트값 상승세 지속... 1년 새 10% 올라',
      description: '마곡동 아파트 매매가가 1년 새 평균 10% 상승하며 서울 서남부 대표 상승 지역으로 부상.',
      link: '#',
      pubDate: '2026-02-08',
      sentiment: 'neutral',
      keywords: ['집값상승', '시세'],
    },
    {
      id: '5',
      title: '마곡 일부 단지 층간소음 민원 급증',
      description: '마곡동 일부 신축 아파트에서 층간소음 관련 민원이 급증하고 있어 관리사무소가 대책 마련에 나섰다.',
      link: '#',
      pubDate: '2026-02-05',
      sentiment: 'negative',
      keywords: ['층간소음', '민원'],
    },
  ],
  '위례': [
    {
      id: '1',
      title: '위례신사선 착공 임박... 강남 접근성 대폭 개선',
      description: '위례신사선 착공이 임박하며 위례에서 강남까지 20분대 이동이 가능해질 전망이다.',
      link: '#',
      pubDate: '2026-02-22',
      sentiment: 'positive',
      keywords: ['위례신사선', '교통'],
    },
    {
      id: '2',
      title: '위례 학군 강세... 특목고 진학률 송파구 1위',
      description: '위례 지역 학군이 강세를 보이며 특목고 진학률이 송파구에서 가장 높은 것으로 나타났다.',
      link: '#',
      pubDate: '2026-02-17',
      sentiment: 'positive',
      keywords: ['학군', '교육'],
    },
    {
      id: '3',
      title: '위례 중심상업지구 활성화... 유명 맛집 입점 잇따라',
      description: '위례 중심상업지구에 유명 맛집과 프랜차이즈가 연이어 입점하며 상권이 활성화되고 있다.',
      link: '#',
      pubDate: '2026-02-12',
      sentiment: 'positive',
      keywords: ['상권', '상업지구'],
    },
    {
      id: '4',
      title: '위례신도시 가격 상승 둔화... 관망세 지속',
      description: '위례신도시 아파트값 상승세가 둔화되며 매수자들의 관망세가 지속되고 있다.',
      link: '#',
      pubDate: '2026-02-07',
      sentiment: 'neutral',
      keywords: ['가격', '관망세'],
    },
    {
      id: '5',
      title: '위례 트램 공사 지연... 개통 시기 불투명',
      description: '위례 트램 공사가 예정보다 지연되면서 개통 시기가 불투명해졌다.',
      link: '#',
      pubDate: '2026-02-03',
      sentiment: 'negative',
      keywords: ['트램', '공사지연'],
    },
  ],
};

// 기본 체크리스트
export const defaultChecklist: ChecklistItem[] = [
  { id: '1', category: '외부환경', label: '주변 소음 수준 (도로, 공사 등)', checked: false, memo: '' },
  { id: '2', category: '외부환경', label: '주차 공간 및 주차 편의성', checked: false, memo: '' },
  { id: '3', category: '외부환경', label: '단지 내 조경 및 관리 상태', checked: false, memo: '' },
  { id: '4', category: '외부환경', label: '주변 편의시설 (마트, 병원 등)', checked: false, memo: '' },
  { id: '5', category: '내부환경', label: '채광 및 통풍 상태', checked: false, memo: '' },
  { id: '6', category: '내부환경', label: '층간소음 (위층 거주 여부 확인)', checked: false, memo: '' },
  { id: '7', category: '내부환경', label: '수압 및 배수 상태', checked: false, memo: '' },
  { id: '8', category: '내부환경', label: '곰팡이, 결로 흔적', checked: false, memo: '' },
  { id: '9', category: '내부환경', label: '전기 콘센트 위치 및 개수', checked: false, memo: '' },
  { id: '10', category: '교통', label: '대중교통 접근성 (도보 시간)', checked: false, memo: '' },
  { id: '11', category: '교통', label: '출퇴근 시간대 교통 상황', checked: false, memo: '' },
  { id: '12', category: '커뮤니티', label: '관리비 수준 확인', checked: false, memo: '' },
  { id: '13', category: '커뮤니티', label: '커뮤니티 시설 (헬스장, 독서실 등)', checked: false, memo: '' },
  { id: '14', category: '커뮤니티', label: '입주민 연령대 및 분위기', checked: false, memo: '' },
];

// 검색어로 지역 찾기
export function findRegion(query: string): RegionData | null {
  const normalizedQuery = query.trim();
  return regions[normalizedQuery] || null;
}

// 지역 데이터 가져오기
export function getRegionData(regionName: string) {
  return {
    region: regions[regionName],
    scores: scores[regionName],
    infraScores: infraScores[regionName],
    news: newsData[regionName],
    checklist: [...defaultChecklist],
  };
}
