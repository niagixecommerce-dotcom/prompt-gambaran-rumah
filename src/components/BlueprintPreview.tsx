'use client';

import React from 'react';
import { ArchitecturalSpec } from '@/types/model';
import { Maximize2, Layers, Box } from 'lucide-react';

interface BlueprintPreviewProps {
  spec: ArchitecturalSpec;
}

export function BlueprintPreview({ spec }: BlueprintPreviewProps) {
  const panjang = Math.max(Number(spec.panjang) || 1, 1);
  const lebar = Math.max(Number(spec.lebar) || 1, 1);
  const tinggi = Math.max(Number(spec.tinggi) || 1, 1);
  const tingkat = spec.kategori === 'ruangan' ? 1 : Math.max(spec.bilanganTingkat || 1, 1);

  const luasTapak = panjang * lebar;
  const luasKeseluruhan = luasTapak * tingkat;
  const unitLabel = spec.unit === 'ft' ? 'ka' : 'm';
  const areaUnit = spec.unit === 'ft' ? 'ka²' : 'm²';

  // Calculate SVG box proportions
  const maxW = 190;
  const maxH = 110;
  const ratio = panjang / lebar;
  let drawW = maxW;
  let drawH = maxW / Math.max(ratio, 0.25);
  if (drawH > maxH) {
    drawH = maxH;
    drawW = maxH * ratio;
  }
  const offsetX = (240 - drawW) / 2;
  const offsetY = (140 - drawH) / 2;

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-cyan-400" />
          <h3 className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
            Pratonon Nisbah Dimensi Langsung
          </h3>
        </div>
        <span className="font-mono text-xs text-slate-400">
          {panjang} × {lebar} × {tinggi} {unitLabel}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
        {/* Mini Blueprint SVG */}
        <div className="flex justify-center rounded-lg border border-slate-800 bg-[#07192b] p-2 sm:col-span-5">
          <svg viewBox="0 0 240 140" className="h-32 w-full max-w-[240px]">
            <defs>
              <pattern id="miniGrid" width="16" height="16" patternUnits="userSpaceOnUse">
                <path
                  d="M 16 0 L 0 0 0 16"
                  fill="none"
                  stroke="#0f2d4a"
                  strokeWidth="0.7"
                />
              </pattern>
            </defs>
            <rect width="240" height="140" fill="url(#miniGrid)" rx="4" />

            {/* Footprint box */}
            <rect
              x={offsetX}
              y={offsetY}
              width={drawW}
              height={drawH}
              fill="#0ea5e9"
              fillOpacity="0.16"
              stroke="#38bdf8"
              strokeWidth="1.8"
            />
            {/* Inner wall */}
            <rect
              x={offsetX + 4}
              y={offsetY + 4}
              width={Math.max(drawW - 8, 4)}
              height={Math.max(drawH - 8, 4)}
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="0.8"
              strokeDasharray="3 2"
            />

            {/* Length label */}
            <text
              x={offsetX + drawW / 2}
              y={Math.max(offsetY - 5, 11)}
              textAnchor="middle"
              fill="#fbbf24"
              fontSize="9"
              fontFamily="monospace"
            >
              P: {panjang}
              {unitLabel}
            </text>

            {/* Width label */}
            <text
              x={Math.max(offsetX - 6, 10)}
              y={offsetY + drawH / 2}
              textAnchor="middle"
              fill="#fbbf24"
              fontSize="9"
              fontFamily="monospace"
              transform={`rotate(-90 ${Math.max(offsetX - 6, 10)} ${offsetY + drawH / 2})`}
            >
              L: {lebar}
              {unitLabel}
            </text>
          </svg>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-2.5 sm:col-span-7">
          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Maximize2 className="h-3.5 w-3.5 text-cyan-400" />
              <span>Luas Tapak</span>
            </div>
            <p className="mt-1 font-mono text-base font-bold text-slate-100">
              {luasTapak.toLocaleString('en-US', { maximumFractionDigits: 1 })}
              <span className="ml-1 text-xs font-normal text-slate-400">{areaUnit}</span>
            </p>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Layers className="h-3.5 w-3.5 text-amber-400" />
              <span>Jumlah Luas</span>
            </div>
            <p className="mt-1 font-mono text-base font-bold text-slate-100">
              {luasKeseluruhan.toLocaleString('en-US', { maximumFractionDigits: 1 })}
              <span className="ml-1 text-xs font-normal text-slate-400">{areaUnit}</span>
            </p>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Box className="h-3.5 w-3.5 text-emerald-400" />
              <span>Bahagian</span>
            </div>
            <p className="mt-1 font-mono text-base font-bold text-slate-100">
              {spec.bahagianList.length}
              <span className="ml-1 text-xs font-normal text-slate-400">item</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
