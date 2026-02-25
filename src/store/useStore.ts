import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ChecklistItem, SearchResult } from '@/types';

interface AppState {
  // 검색
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // 현재 리포트 데이터
  currentReport: SearchResult | null;
  setCurrentReport: (report: SearchResult | null) => void;

  // 체크리스트 (지역별로 저장)
  checklists: Record<string, ChecklistItem[]>;
  updateChecklist: (regionId: string, checklist: ChecklistItem[]) => void;
  toggleCheckItem: (regionId: string, itemId: string) => void;
  updateCheckMemo: (regionId: string, itemId: string, memo: string) => void;

  // 최근 검색
  recentSearches: string[];
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // 검색
      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),

      // 현재 리포트
      currentReport: null,
      setCurrentReport: (report) => set({ currentReport: report }),

      // 체크리스트
      checklists: {},
      updateChecklist: (regionId, checklist) =>
        set((state) => ({
          checklists: { ...state.checklists, [regionId]: checklist },
        })),
      toggleCheckItem: (regionId, itemId) =>
        set((state) => {
          const checklist = state.checklists[regionId] || [];
          return {
            checklists: {
              ...state.checklists,
              [regionId]: checklist.map((item) =>
                item.id === itemId ? { ...item, checked: !item.checked } : item
              ),
            },
          };
        }),
      updateCheckMemo: (regionId, itemId, memo) =>
        set((state) => {
          const checklist = state.checklists[regionId] || [];
          return {
            checklists: {
              ...state.checklists,
              [regionId]: checklist.map((item) =>
                item.id === itemId ? { ...item, memo } : item
              ),
            },
          };
        }),

      // 최근 검색
      recentSearches: [],
      addRecentSearch: (query) =>
        set((state) => {
          const filtered = state.recentSearches.filter((q) => q !== query);
          return {
            recentSearches: [query, ...filtered].slice(0, 10),
          };
        }),
      clearRecentSearches: () => set({ recentSearches: [] }),
    }),
    {
      name: 'imjang-mate-storage',
      partialize: (state) => ({
        checklists: state.checklists,
        recentSearches: state.recentSearches,
      }),
    }
  )
);
