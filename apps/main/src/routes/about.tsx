import * as React from 'react';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/about')({
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="p-8 max-w-2xl mx-auto space-y-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-white">О системе GeoStart</h1>
      <p className="text-zinc-300 leading-relaxed">
        GeoStart — это современная гео-аналитическая платформа, спроектированная с использованием
        высокопроизводительных технологий рендеринга карт (MapLibre + deck.gl) и построенная на базе
        монорепозитория.
      </p>
      <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-lg space-y-4">
        <h2 className="text-xl font-bold text-white">Характеристики стека:</h2>
        <ul className="list-disc list-inside text-zinc-400 space-y-2 text-sm">
          <li>
            <strong>Рендеринг:</strong> React 19 + Vite
          </li>
          <li>
            <strong>Линтинг:</strong> oxlint + oxfmt (сверхбыстрый анализ кода)
          </li>
          <li>
            <strong>Маршрутизация:</strong> TanStack Router
          </li>
          <li>
            <strong>Управление состоянием:</strong> Jotai
          </li>
        </ul>
      </div>
    </div>
  );
}
