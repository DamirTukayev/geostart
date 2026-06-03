import * as React from 'react';
import { createRootRoute, Link, Outlet } from '@tanstack/react-router';

export const Route = createRootRoute({
  component: () => (
    <div className="flex flex-col h-screen w-screen bg-zinc-950 text-zinc-50 overflow-hidden">
      <header className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-md z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20">
            G
          </div>
          <span className="font-semibold text-lg tracking-wider bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            GeoStart
          </span>
        </div>
        <nav className="flex gap-4">
          <Link
            to="/"
            className="text-zinc-400 hover:text-zinc-100 px-3 py-1.5 rounded-md text-sm font-medium transition-colors [&.active]:text-white [&.active]:bg-zinc-800"
          >
            Панель управления
          </Link>
          <Link
            to="/about"
            className="text-zinc-400 hover:text-zinc-100 px-3 py-1.5 rounded-md text-sm font-medium transition-colors [&.active]:text-white [&.active]:bg-zinc-800"
          >
            О системе
          </Link>
        </nav>
      </header>
      <main className="flex-1 min-h-0 relative">
        <Outlet />
      </main>
    </div>
  ),
});
