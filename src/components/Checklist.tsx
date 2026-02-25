'use client';

import { useState } from 'react';
import { Check, ChevronDown, ChevronUp, MessageSquare } from 'lucide-react';
import { ChecklistItem } from '@/types';

interface Props {
  items: ChecklistItem[];
  regionId: string;
  onToggle: (itemId: string) => void;
  onMemoUpdate: (itemId: string, memo: string) => void;
}

export default function Checklist({ items, regionId, onToggle, onMemoUpdate }: Props) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const categories = [...new Set(items.map((item) => item.category))];
  const checkedCount = items.filter((item) => item.checked).length;

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-800 flex items-center gap-2">
            <span className="text-lg">✅</span>
            임장 체크리스트
          </h3>
          <span className="text-sm text-gray-500">
            {checkedCount}/{items.length} 완료
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
          <div
            className="bg-green-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(checkedCount / items.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {categories.map((category) => (
        <div key={category} className="border-b border-gray-100 last:border-b-0">
          <div className="px-5 py-3 bg-gray-50">
            <span className="text-sm font-medium text-gray-600">{category}</span>
          </div>
          <div className="divide-y divide-gray-100">
            {items
              .filter((item) => item.category === category)
              .map((item) => (
                <div key={item.id} className="px-5">
                  <div
                    className="flex items-center py-3 cursor-pointer"
                    onClick={() => onToggle(item.id)}
                  >
                    <div
                      className={`w-5 h-5 rounded-md border-2 flex items-center justify-center mr-3 transition-colors ${
                        item.checked
                          ? 'bg-green-500 border-green-500'
                          : 'border-gray-300'
                      }`}
                    >
                      {item.checked && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <span
                      className={`flex-1 text-sm ${
                        item.checked ? 'text-gray-400 line-through' : 'text-gray-700'
                      }`}
                    >
                      {item.label}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedId(expandedId === item.id ? null : item.id);
                      }}
                      className="p-1 text-gray-400 hover:text-gray-600"
                    >
                      {expandedId === item.id ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {expandedId === item.id && (
                    <div className="pb-3 pl-8">
                      <div className="flex items-start gap-2">
                        <MessageSquare className="w-4 h-4 text-gray-400 mt-2" />
                        <textarea
                          value={item.memo}
                          onChange={(e) => onMemoUpdate(item.id, e.target.value)}
                          placeholder="메모를 입력하세요..."
                          className="flex-1 p-2 text-sm border border-gray-200 rounded-lg resize-none focus:outline-none focus:border-blue-500"
                          rows={2}
                        />
                      </div>
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
