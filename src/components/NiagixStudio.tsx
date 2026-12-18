'use client';

import React, { useMemo, useState } from 'react';
import {
  ArchitecturalSpec,
  ModelCategory,
  SectionItem,
} from '@/types/model';
import {
  CATEGORY_OPTIONS,
  LIGHTING_OPTIONS,
  SECTION_TEMPLATES,
  SKETCH_TYPE_OPTIONS,
  STYLE_OPTIONS,
  buildArchitecturalPrompt,
  buildMalayPrompt,
  buildMidjourneyPrompt,
  createDefaultSpec,
} from '@/lib/presets';
import { BlueprintPreview } from '@/components/BlueprintPreview';
import {
  BookmarkPlus,
  Building2,
  Check,
  Compass,
  Copy,
  ExternalLink,
  Home,
  Plus,
  RotateCcw,
  Ruler,
  Sofa,
  Sparkles,
  Terminal,
  Trash2,
} from 'lucide-react';

type PromptFormat = 'standard' | 'midjourney' | 'malay';

interface SavedPromptItem {
  id: string;
  timestamp: string;
  namaProjek: string;
  summary: string;
  promptStandard: string;
  promptMidjourney: string;
  promptMalay: string;
}

const CATEGORY_ICONS: Record<ModelCategory, React.ReactNode> = {
  rumah: <Home className="h-4 w-4" />,
  bangunan: <Building2 className="h-4 w-4" />,
  ruangan: <Sofa className="h-4 w-4" />,
};

export function NiagixStudio() {
  const [spec, setSpec] = useState<ArchitecturalSpec>(() => createDefaultSpec('rumah'));
  const [promptFormat, setPromptFormat] = useState<PromptFormat>('standard');
  const [copied, setCopied] = useState(false);
  const [savedHistory, setSavedHistory] = useState<SavedPromptItem[]>([]);

  const promptStandard = useMemo(() => buildArchitecturalPrompt(spec), [spec]);
  const promptMidjourney = useMemo(() => buildMidjourneyPrompt(spec), [spec]);
  const promptMalay = useMemo(() => buildMalayPrompt(spec), [spec]);

  const activePrompt =
    promptFormat === 'standard'
      ? promptStandard
      : promptFormat === 'midjourney'
        ? promptMidjourney
        : promptMalay;

  const handleCategoryChange = (kategori: ModelCategory) => {
    setSpec(createDefaultSpec(kategori));
  };

  const handleAddSection = () => {
    const newItem: SectionItem = {
      id: `sec-${Date.now()}`,
      bahagian: '',
      jenisBarangan: '',
      kemasanWarna: '',
      ukuranKhusus: '',
    };
    setSpec((prev) => ({
      ...prev,
      bahagianList: [...prev.bahagianList, newItem],
    }));
  };

  const handleUpdateSection = (
    id: string,
    field: keyof SectionItem,
    value: string
  ) => {
    setSpec((prev) => ({
      ...prev,
      bahagianList: prev.bahagianList.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const handleRemoveSection = (id: string) => {
    setSpec((prev) => ({
      ...prev,
      bahagianList: prev.bahagianList.filter((item) => item.id !== id),
    }));
  };

  const handleResetSections = () => {
    setSpec((prev) => ({
      ...prev,
      bahagianList: SECTION_TEMPLATES[prev.kategori].map((item, idx) => ({
        ...item,
        id: `${prev.kategori}-reset-${idx}-${Date.now()}`,
      })),
    }));
  };

  const handleCopyPrompt = async (textToCopy: string = activePrompt) => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for non-HTTPS contexts
      const textarea = document.createElement('textarea');
      textarea.value = textToCopy;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSaveToHistory = () => {
    const item: SavedPromptItem = {
      id: `prm-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString('ms-MY', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      namaProjek: spec.namaProjek || spec.subKategori,
      summary: `${spec.panjang}×${spec.lebar}×${spec.tinggi} ${spec.unit} · ${spec.bahagianList.length} bahagian`,
      promptStandard,
      promptMidjourney,
      promptMalay,
    };
    setSavedHistory((prev) => [item, ...prev].slice(0, 10));
    handleCopyPrompt(activePrompt);
  };

  const currentCategoryObj =
    CATEGORY_OPTIONS.find((c) => c.value === spec.kategori) ?? CATEGORY_OPTIONS[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 font-black text-slate-950 shadow-lg shadow-cyan-500/20">
              NX
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-bold tracking-tight text-white">
                  NIAGIX
                </span>
                <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-cyan-300 uppercase">
                  Penjana Prompt AI
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Bina Prompt Seni Bina Tepat untuk Rumah, Bangunan &amp; Ruangan
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <a
              href="https://gemini.google.com/app"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-500/50 hover:text-cyan-300"
            >
              Buka Gemini
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href="https://chatgpt.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-emerald-500/50 hover:text-emerald-300"
            >
              Buka ChatGPT
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        {/* LEFT COLUMN: Configuration & Sections */}
        <div className="space-y-5 lg:col-span-5">
          {/* 1. Kategori & Projek */}
          <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <div className="mb-4 flex items-center gap-2">
              <Compass className="h-4 w-4 text-cyan-400" />
              <h2 className="text-sm font-semibold tracking-wide text-white uppercase">
                1. Kategori &amp; Jenis Model
              </h2>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {CATEGORY_OPTIONS.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => handleCategoryChange(cat.value)}
                  className={`flex flex-col items-center gap-1.5 rounded-xl border p-3 text-center transition ${
                    spec.kategori === cat.value
                      ? 'border-cyan-500 bg-cyan-500/15 text-cyan-300'
                      : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  {CATEGORY_ICONS[cat.value]}
                  <span className="text-xs font-semibold leading-tight">
                    {cat.label}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-400">
                  Sub-Kategori
                </label>
                <select
                  value={spec.subKategori}
                  onChange={(e) =>
                    setSpec((prev) => ({ ...prev, subKategori: e.target.value }))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-cyan-500 focus:outline-none"
                >
                  {currentCategoryObj.subCategories.map((sub) => (
                    <option key={sub} value={sub}>
                      {sub}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-400">
                  Nama Projek
                </label>
                <input
                  type="text"
                  value={spec.namaProjek}
                  onChange={(e) =>
                    setSpec((prev) => ({ ...prev, namaProjek: e.target.value }))
                  }
                  placeholder="cth: Banglo Moden Shah Alam"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* 2. Ukuran & Dimensi */}
          <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Ruler className="h-4 w-4 text-amber-400" />
                <h2 className="text-sm font-semibold tracking-wide text-white uppercase">
                  2. Ukuran &amp; Dimensi
                </h2>
              </div>

              <div className="inline-flex rounded-lg border border-slate-700 bg-slate-950 p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setSpec((prev) => ({ ...prev, unit: 'ft' }))}
                  className={`rounded-md px-2.5 py-1 font-medium transition ${
                    spec.unit === 'ft'
                      ? 'bg-amber-500 text-slate-950'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Kaki (ft)
                </button>
                <button
                  type="button"
                  onClick={() => setSpec((prev) => ({ ...prev, unit: 'm' }))}
                  className={`rounded-md px-2.5 py-1 font-medium transition ${
                    spec.unit === 'm'
                      ? 'bg-amber-500 text-slate-950'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Meter (m)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="mb-1 block text-xs text-slate-400">
                  Panjang ({spec.unit})
                </label>
                <input
                  type="number"
                  min={1}
                  value={spec.panjang}
                  onChange={(e) =>
                    setSpec((prev) => ({
                      ...prev,
                      panjang: Number(e.target.value) || 0,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-slate-400">
                  Lebar ({spec.unit})
                </label>
                <input
                  type="number"
                  min={1}
                  value={spec.lebar}
                  onChange={(e) =>
                    setSpec((prev) => ({
                      ...prev,
                      lebar: Number(e.target.value) || 0,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-slate-400">
                  Tinggi ({spec.unit})
                </label>
                <input
                  type="number"
                  min={1}
                  value={spec.tinggi}
                  onChange={(e) =>
                    setSpec((prev) => ({
                      ...prev,
                      tinggi: Number(e.target.value) || 0,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            {spec.kategori !== 'ruangan' && (
              <div className="mt-3">
                <label className="mb-1 block text-xs text-slate-400">
                  Bilangan Tingkat
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() =>
                        setSpec((prev) => ({ ...prev, bilanganTingkat: lvl }))
                      }
                      className={`flex-1 rounded-lg border py-1.5 text-xs font-medium transition ${
                        spec.bilanganTingkat === lvl
                          ? 'border-amber-500 bg-amber-500/15 text-amber-300'
                          : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {lvl} Tingkat
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* 3. Bahagian & Jenis Barangan / Material */}
          <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-400" />
                <h2 className="text-sm font-semibold tracking-wide text-white uppercase">
                  3. Bahagian &amp; Jenis Barangan
                </h2>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleResetSections}
                  title="Muat semula contoh bahagian"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-800"
                >
                  <RotateCcw className="h-3 w-3" />
                  Preset
                </button>
                <button
                  type="button"
                  onClick={handleAddSection}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Tambah
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {spec.bahagianList.map((item, idx) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-emerald-400 uppercase">
                      Bahagian #{idx + 1}
                    </span>
                    {spec.bahagianList.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveSection(item.id)}
                        className="rounded p-1 text-slate-500 hover:bg-red-500/10 hover:text-red-400"
                        aria-label="Buang bahagian"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <input
                      type="text"
                      value={item.bahagian}
                      onChange={(e) =>
                        handleUpdateSection(item.id, 'bahagian', e.target.value)
                      }
                      placeholder="Nama bahagian (cth: Bumbung, Pagar)"
                      className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={item.jenisBarangan}
                      onChange={(e) =>
                        handleUpdateSection(item.id, 'jenisBarangan', e.target.value)
                      }
                      placeholder="Jenis barangan / material"
                      className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={item.kemasanWarna}
                      onChange={(e) =>
                        handleUpdateSection(item.id, 'kemasanWarna', e.target.value)
                      }
                      placeholder="Warna / kemasan (cth: Matte Putih)"
                      className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={item.ukuranKhusus}
                      onChange={(e) =>
                        handleUpdateSection(item.id, 'ukuranKhusus', e.target.value)
                      }
                      placeholder="Ukuran khusus (cth: Tinggi 8 kaki)"
                      className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Gaya & Visual */}
          <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <h2 className="mb-3 text-sm font-semibold tracking-wide text-white uppercase">
              4. Gaya &amp; Tetapan Visual
            </h2>

            <div className="space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs text-slate-400">
                    Gaya Seni Bina
                  </label>
                  <select
                    value={spec.gaya}
                    onChange={(e) =>
                      setSpec((prev) => ({ ...prev, gaya: e.target.value }))
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white focus:border-cyan-500 focus:outline-none"
                  >
                    {STYLE_OPTIONS.map((style) => (
                      <option key={style} value={style}>
                        {style}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs text-slate-400">
                    Pencahayaan
                  </label>
                  <select
                    value={spec.pencahayaan}
                    onChange={(e) =>
                      setSpec((prev) => ({ ...prev, pencahayaan: e.target.value }))
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white focus:border-cyan-500 focus:outline-none"
                  >
                    {LIGHTING_OPTIONS.map((light) => (
                      <option key={light.value} value={light.value}>
                        {light.value}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs text-slate-400">
                  Format Lakaran / Render
                </label>
                <select
                  value={spec.jenisLakaran}
                  onChange={(e) =>
                    setSpec((prev) => ({ ...prev, jenisLakaran: e.target.value }))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white focus:border-cyan-500 focus:outline-none"
                >
                  {SKETCH_TYPE_OPTIONS.map((sk) => (
                    <option key={sk.value} value={sk.value}>
                      {sk.value}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs text-slate-400">
                  Catatan Tambahan (Pilihan)
                </label>
                <textarea
                  rows={2}
                  value={spec.catatanTambahan}
                  onChange={(e) =>
                    setSpec((prev) => ({ ...prev, catatanTambahan: e.target.value }))
                  }
                  placeholder="cth: Pagar stainless steel + kayu, nombor rumah 9292 dengan lampu LED..."
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
                />
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: Live Blueprint + Prompt Generator Output */}
        <div className="space-y-5 lg:col-span-7">
          {/* Live Dimension Preview */}
          <BlueprintPreview spec={spec} />

          {/* Prompt Output Card */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-cyan-400" />
                <h2 className="text-sm font-semibold tracking-wide text-white uppercase">
                  Prompt AI Siap Untuk Disalin
                </h2>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                  Auto-Kemas Kini
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSaveToHistory}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800"
                >
                  <BookmarkPlus className="h-3.5 w-3.5 text-amber-400" />
                  Simpan &amp; Salin
                </button>
                <button
                  type="button"
                  onClick={() => handleCopyPrompt(activePrompt)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition ${
                    copied
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      Prompt Disalin!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Salin Prompt
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Format Tabs */}
            <div className="mb-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setPromptFormat('standard')}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  promptFormat === 'standard'
                    ? 'border-cyan-500 bg-cyan-500/15 text-cyan-300'
                    : 'border-slate-800 bg-slate-950 text-slate-400 hover:text-white'
                }`}
              >
                Prompt Lengkap (Gemini / ChatGPT / Flux)
              </button>
              <button
                type="button"
                onClick={() => setPromptFormat('midjourney')}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  promptFormat === 'midjourney'
                    ? 'border-cyan-500 bg-cyan-500/15 text-cyan-300'
                    : 'border-slate-800 bg-slate-950 text-slate-400 hover:text-white'
                }`}
              >
                Ringkas (Midjourney / SD)
              </button>
              <button
                type="button"
                onClick={() => setPromptFormat('malay')}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  promptFormat === 'malay'
                    ? 'border-cyan-500 bg-cyan-500/15 text-cyan-300'
                    : 'border-slate-800 bg-slate-950 text-slate-400 hover:text-white'
                }`}
              >
                Bahasa Melayu
              </button>
            </div>

            {/* Prompt Textarea / Box */}
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
              <pre className="max-h-[420px] overflow-y-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-slate-200 select-all">
                {activePrompt}
              </pre>
            </div>

            {/* Quick Tip */}
            <p className="mt-3 text-xs text-slate-400">
              Tip: Klik <strong className="text-cyan-300">Salin Prompt</strong> di atas,
              kemudian tampal (*paste*) terus ke dalam{' '}
              <strong className="text-slate-200">Google Gemini</strong>,{' '}
              <strong className="text-slate-200">ChatGPT</strong>, atau{' '}
              <strong className="text-slate-200">Midjourney</strong> untuk menjana
              gambar model rumah atau ruangan anda.
            </p>
          </div>

          {/* Saved Prompts History */}
          {savedHistory.length > 0 && (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <h3 className="mb-3 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Sejarah Prompt Disimpan ({savedHistory.length})
              </h3>
              <div className="space-y-2.5">
                {savedHistory.map((item) => {
                  const text =
                    promptFormat === 'standard'
                      ? item.promptStandard
                      : promptFormat === 'midjourney'
                        ? item.promptMidjourney
                        : item.promptMalay;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-100">
                          {item.namaProjek}
                        </p>
                        <p className="font-mono text-xs text-slate-400">
                          {item.summary} · {item.timestamp}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyPrompt(text)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-cyan-300 hover:bg-slate-800"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        Salin
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
