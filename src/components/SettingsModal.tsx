'use client';

import React, { useState } from 'react';
import { AIModelOption } from '@/types/model';
import { KeyRound, X, Check, Sparkles } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  apiKey: string;
  model: AIModelOption;
  onSave: (apiKey: string, model: AIModelOption) => void;
}

const MODELS: { value: AIModelOption; label: string; desc: string }[] = [
  {
    value: 'pollinations-flux',
    label: 'Flux AI Percuma (Tanpa Billing / Tanpa API Key)',
    desc: 'Disyorkan untuk terus menjana gambar rumah, bangunan & ruangan fotorealistik secara percuma.',
  },
  {
    value: 'gemini-2.5-flash-image',
    label: 'Gemini 2.5 Flash Image (Google AI Studio)',
    desc: 'Gunakan Google Gemini API Key anda (memerlukan billing aktif pada Google AI Studio).',
  },
  {
    value: 'imagen-3.0-generate-002',
    label: 'Imagen 3 (imagen-3.0-generate-002)',
    desc: 'Untuk Vertex AI / Gemini Enterprise (auto-fallback ke Gemini 2.5 jika tidak disokong).',
  },
  {
    value: 'imagen-4.0-generate-001',
    label: 'Imagen 4 (imagen-4.0-generate-001)',
    desc: 'Untuk Vertex AI / Gemini Enterprise (auto-fallback ke Gemini 2.5 jika tidak disokong).',
  },
];

export function SettingsModal({
  isOpen,
  onClose,
  apiKey,
  model,
  onSave,
}: SettingsModalProps) {
  const [draftKey, setDraftKey] = useState(apiKey);
  const [draftModel, setDraftModel] = useState<AIModelOption>(model);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-400">
              <KeyRound className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">
                Tetapan Enjin AI NIAGIX
              </h2>
              <p className="text-xs text-slate-400">
                Sambungkan Google Gemini / Imagen API Key anda
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
            aria-label="Tutup"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-200">
              Google Gemini API Key
            </label>
            <input
              type="password"
              value={draftKey}
              onChange={(e) => setDraftKey(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
            />
            <p className="mt-1.5 text-xs text-slate-400">
              Disimpan dalam pelayar anda sahaja (localStorage). Kosongkan jika anda
              mahu guna mod pratonton pelan demo atau <code className="text-cyan-400">.env.local</code> di pelayan.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">
              Pilihan Model Penjana Gambar
            </label>
            <div className="space-y-2">
              {MODELS.map((m) => (
                <button
                  key={m.value}
                  type="button"
                  onClick={() => setDraftModel(m.value)}
                  className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition ${
                    draftModel === m.value
                      ? 'border-cyan-500 bg-cyan-500/10'
                      : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                  }`}
                >
                  <Sparkles
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      draftModel === m.value ? 'text-cyan-400' : 'text-slate-500'
                    }`}
                  />
                  <div>
                    <p className="text-sm font-medium text-slate-100">{m.label}</p>
                    <p className="text-xs text-slate-400">{m.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-2.5 border-t border-slate-800 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => {
              onSave(draftKey.trim(), draftModel);
              onClose();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
          >
            <Check className="h-4 w-4" />
            Simpan Tetapan
          </button>
        </div>
      </div>
    </div>
  );
}
