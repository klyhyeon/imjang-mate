'use client';

import { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';

export default function SearchBar() {
  const router = useRouter();
  const { addRecentSearch } = useStore();
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      addRecentSearch(query.trim());
      router.push(`/report?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const suggestions = ['옥수동', '마곡동', '위례'];

  return (
    <div className="w-full max-w-xl mx-auto">
      <form onSubmit={handleSearch} className="relative">
        <div
          className={`flex items-center bg-white rounded-2xl shadow-lg border-2 transition-all ${
            isFocused ? 'border-blue-500 shadow-blue-100' : 'border-gray-100'
          }`}
        >
          <MapPin className="ml-4 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 200)}
            placeholder="주소 또는 지역명을 입력하세요"
            className="flex-1 px-4 py-4 text-gray-800 placeholder-gray-400 bg-transparent outline-none"
          />
          <button
            type="submit"
            className="m-2 p-3 bg-blue-500 hover:bg-blue-600 rounded-xl text-white transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>

        {isFocused && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-10">
            <div className="p-3 text-xs text-gray-500 border-b border-gray-100">
              추천 검색어
            </div>
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => {
                  setQuery(suggestion);
                  addRecentSearch(suggestion);
                  router.push(`/report?q=${encodeURIComponent(suggestion)}`);
                }}
                className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-2 text-gray-700"
              >
                <MapPin className="w-4 h-4 text-gray-400" />
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </form>
    </div>
  );
}
