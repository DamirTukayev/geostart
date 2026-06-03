import * as React from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { MapContainer } from '@geostart/map-kit';
import { Button } from '@geostart/ui-kit';

export const Route = createFileRoute('/')({
  component: DashboardPage,
});

function DashboardPage() {
  const [layers, setLayers] = React.useState<any[]>([]);

  const handleClearLayers = () => {
    setLayers([]);
  };

  return (
    <div className="w-full h-full flex relative overflow-hidden">
      {/* Карта */}
      <div className="flex-1 h-full relative">
        <MapContainer layers={layers} />
      </div>

      {/* Панель управления (Sidebar) */}
      <aside className="w-80 h-full bg-zinc-900 border-l border-zinc-800 p-6 flex flex-col justify-between z-10">
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-white">Гео-Слои</h2>
            <p className="text-xs text-zinc-500 mt-1">Управление интерактивными слоями карты</p>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold text-zinc-300">
              Активные слои: {layers.length}
            </div>
            <div className="p-4 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-zinc-400">
              Нажмите кнопку ниже, чтобы сбросить гео-данные или добавить тестовые слои.
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Button variant="primary" className="w-full" onClick={() => alert('Слой добавлен!')}>
            Добавить слой
          </Button>
          <Button variant="outline" className="w-full" onClick={handleClearLayers}>
            Очистить карту
          </Button>
        </div>
      </aside>
    </div>
  );
}
