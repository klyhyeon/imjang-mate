'use client';

import { TrendingUp, TrendingDown, Minus, ExternalLink } from 'lucide-react';
import { NewsItem } from '@/types';
import { format, parseISO } from 'date-fns';
import { ko } from 'date-fns/locale';

interface Props {
  news: NewsItem[];
}

export default function NewsTimeline({ news }: Props) {
  const getSentimentBadge = (sentiment: NewsItem['sentiment']) => {
    switch (sentiment) {
      case 'positive':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-100 text-red-600 rounded-full text-xs font-medium">
            <TrendingUp className="w-3 h-3" />
            호재
          </span>
        );
      case 'negative':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-100 text-blue-600 rounded-full text-xs font-medium">
            <TrendingDown className="w-3 h-3" />
            악재
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
            <Minus className="w-3 h-3" />
            중립
          </span>
        );
    }
  };

  const positiveCount = news.filter((n) => n.sentiment === 'positive').length;
  const negativeCount = news.filter((n) => n.sentiment === 'negative').length;

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-800 flex items-center gap-2">
            <span className="text-lg">📰</span>
            지역 부동산 뉴스
          </h3>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-red-500 font-medium">호재 {positiveCount}</span>
            <span className="text-gray-300">|</span>
            <span className="text-blue-500 font-medium">악재 {negativeCount}</span>
          </div>
        </div>
      </div>

      <div className="divide-y divide-gray-100">
        {news.map((item) => (
          <div key={item.id} className="p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  {getSentimentBadge(item.sentiment)}
                  <span className="text-xs text-gray-400">
                    {format(parseISO(item.pubDate), 'M월 d일', { locale: ko })}
                  </span>
                </div>
                <h4 className="font-medium text-gray-800 mb-1 leading-snug">
                  {item.title}
                </h4>
                <p className="text-sm text-gray-500 line-clamp-2">
                  {item.description}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  {item.keywords.map((keyword) => (
                    <span
                      key={keyword}
                      className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs"
                    >
                      #{keyword}
                    </span>
                  ))}
                </div>
              </div>
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
