import { ArchitecturalSpec, ModelCategory, SectionItem } from '@/types/model';

export const CATEGORY_OPTIONS: {
  value: ModelCategory;
  label: string;
  description: string;
  subCategories: string[];
}[] = [
  {
    value: 'rumah',
    label: 'Rumah Kediaman',
    description: 'Banglo, teres, semi-D, atau rumah kampung moden',
    subCategories: [
      'Banglo Moden',
      'Rumah Teres 1 Tingkat',
      'Rumah Teres 2 Tingkat',
      'Rumah Semi-D',
      'Rumah Kampung Moden',
      'Vila Tropika',
      'Rumah Kontena / Kabin',
    ],
  },
  {
    value: 'bangunan',
    label: 'Bangunan & Komersial',
    description: 'Kafe, pejabat, butik, atau studio komersial',
    subCategories: [
      'Kafe & Ruang Kopi',
      'Pejabat Studio Kecil',
      'Kedai Butik Moden',
      'Surau / Dewan Komuniti',
      'Bangunan Komersial 2 Tingkat',
    ],
  },
  {
    value: 'ruangan',
    label: 'Ruangan Dalaman',
    description: 'Ruang tamu, dapur, bilik tidur, atau bilik air',
    subCategories: [
      'Ruang Tamu Utama',
      'Dapur & Ruang Makan',
      'Bilik Tidur Utama',
      'Bilik Air Mewah',
      'Ruang Kerja / Pejabat Rumah',
    ],
  },
];

export const STYLE_OPTIONS = [
  'Moden Minimalis',
  'Tropika Kontemporari',
  'Industri (Industrial Loft)',
  'Skandinavia',
  'Tradisional Melayu Moden',
  'Mewah Kontemporari',
  'Japandi (Jepun + Skandinavia)',
];

export const SKETCH_TYPE_OPTIONS = [
  {
    value: 'Render 3D Fotorealistik',
    promptHint: 'photorealistic 3D architectural exterior/interior visualization render, ultra-detailed, V-Ray / Unreal Engine 5 quality',
  },
  {
    value: 'Lakaran Pensel & Cat Air Arkitek',
    promptHint: 'architectural hand-drawn ink sketch with delicate watercolor wash on textured drafting paper, fine linework',
  },
  {
    value: 'Model Skala 3D (Maquette)',
    promptHint: 'physical architectural scale model maquette crafted from balsa wood, acrylic, and white foamboard on a studio table',
  },
  {
    value: 'Isometrik 3D Cutaway',
    promptHint: 'clean 3D isometric cutaway architectural diagram showing spatial layout, proportions, and materials clearly',
  },
];

export const LIGHTING_OPTIONS = [
  { value: 'Siang Cerah', promptHint: 'bright natural daylight, soft crisp shadows, clear sky' },
  { value: 'Waktu Senja (Golden Hour)', promptHint: 'warm golden hour sunset lighting, glowing interior warm lights' },
  { value: 'Malam & Pencahayaan Dalaman', promptHint: 'evening twilight atmosphere with warm architectural accent lighting and illuminated windows' },
];

export const SECTION_TEMPLATES: Record<ModelCategory, Omit<SectionItem, 'id'>[]> = {
  rumah: [
    {
      bahagian: 'Bumbung',
      jenisBarangan: 'Atap Genting Konkrit / Metal Deck',
      kemasanWarna: 'Kelabu Arang Matte',
      ukuranKhusus: 'Cerun 25 darjah',
    },
    {
      bahagian: 'Dinding & Fasad Luar',
      jenisBarangan: 'Konkrit Cat & Panel Kayu Merbau',
      kemasanWarna: 'Putih Kapur + Kayu Natural',
      ukuranKhusus: 'Ketebalan 150mm',
    },
    {
      bahagian: 'Tingkap & Pintu Utama',
      jenisBarangan: 'Bingkai Aluminium & Kaca Tempered',
      kemasanWarna: 'Hitam Anodized + Kaca Jernih',
      ukuranKhusus: 'Tinggi 8 kaki',
    },
    {
      bahagian: 'Lantai & Anjung',
      jenisBarangan: 'Jubin Porselin Anti-Licin',
      kemasanWarna: 'Kelabu Batu Semula Jadi',
      ukuranKhusus: '600mm x 600mm',
    },
  ],
  bangunan: [
    {
      bahagian: 'Fasad Hadapan',
      jenisBarangan: 'Kaca Tirai & Bata Merah Terdedah',
      kemasanWarna: 'Bata Terakota + Bingkai Hitam',
      ukuranKhusus: 'Tinggi penuh 2 tingkat',
    },
    {
      bahagian: 'Struktur & Bumbung',
      jenisBarangan: 'Keluli I-Beam & Bumbung Rata',
      kemasanWarna: 'Hitam Matte Industri',
      ukuranKhusus: 'Overhang 4 kaki',
    },
    {
      bahagian: 'Papan Tanda & Pintu Masuk',
      jenisBarangan: 'Pintu Kaca Gelangsar + Kanopi Logam',
      kemasanWarna: 'Keluli Tahan Karat & Kaca',
      ukuranKhusus: 'Lebar 8 kaki',
    },
  ],
  ruangan: [
    {
      bahagian: 'Lantai Utama',
      jenisBarangan: 'Lantai Kayu Kejuruteraan (Engineered Wood)',
      kemasanWarna: 'Oak Natural Hangat',
      ukuranKhusus: 'Papan lebar 180mm',
    },
    {
      bahagian: 'Dinding Fokus (Feature Wall)',
      jenisBarangan: 'Panel Fluted Kayu & Marmar Calacatta',
      kemasanWarna: 'Putih Marmar + Kayu Walnut',
      ukuranKhusus: 'Lebar penuh dinding',
    },
    {
      bahagian: 'Siling & Pencahayaan',
      jenisBarangan: 'Siling Plaster dengan Lampu LED Tersembunyi',
      kemasanWarna: 'Putih Matte + Cahaya Warm 3000K',
      ukuranKhusus: 'Drop ceiling 6 inci',
    },
    {
      bahagian: 'Perabot Utama',
      jenisBarangan: 'Sofa Fabrik Linen & Meja Kopi Batu Travertine',
      kemasanWarna: 'Krim Beige & Hitam Aksen',
      ukuranKhusus: 'Set 3+2 tempat duduk',
    },
  ],
};

export function createDefaultSpec(kategori: ModelCategory = 'rumah'): ArchitecturalSpec {
  const cat = CATEGORY_OPTIONS.find((c) => c.value === kategori) ?? CATEGORY_OPTIONS[0];
  const defaultsByCat: Record<ModelCategory, { p: number; l: number; t: number; tingkat: number; nama: string }> = {
    rumah: { p: 45, l: 30, t: 12, tingkat: 1, nama: 'Rumah Banglo NIAGIX 01' },
    bangunan: { p: 60, l: 35, t: 14, tingkat: 2, nama: 'Kafe & Studio NIAGIX' },
    ruangan: { p: 20, l: 15, t: 10, tingkat: 1, nama: 'Ruang Tamu Moden NIAGIX' },
  };
  const d = defaultsByCat[kategori];

  return {
    namaProjek: d.nama,
    kategori,
    subKategori: cat.subCategories[0],
    panjang: d.p,
    lebar: d.l,
    tinggi: d.t,
    unit: 'ft',
    bilanganTingkat: d.tingkat,
    gaya: STYLE_OPTIONS[0],
    jenisLakaran: SKETCH_TYPE_OPTIONS[0].value,
    pencahayaan: LIGHTING_OPTIONS[0].value,
    catatanTambahan: '',
    bahagianList: SECTION_TEMPLATES[kategori].map((item, idx) => ({
      ...item,
      id: `${kategori}-${idx + 1}`,
    })),
  };
}

export function buildArchitecturalPrompt(spec: ArchitecturalSpec): string {
  const sketchHint =
    SKETCH_TYPE_OPTIONS.find((s) => s.value === spec.jenisLakaran)?.promptHint ??
    spec.jenisLakaran;
  const lightHint =
    LIGHTING_OPTIONS.find((l) => l.value === spec.pencahayaan)?.promptHint ??
    spec.pencahayaan;

  const unitLabel = spec.unit === 'ft' ? 'feet' : 'meters';
  const area = (spec.panjang * spec.lebar).toFixed(0);
  const areaUnit = spec.unit === 'ft' ? 'sq ft' : 'm²';

  const scaleContext =
    spec.kategori === 'ruangan'
      ? `Interior architectural view of a ${spec.subKategori}`
      : `${spec.bilanganTingkat}-story ${spec.subKategori} architectural building`;

  const sectionsDescription = spec.bahagianList
    .filter((b) => b.bahagian.trim() || b.jenisBarangan.trim())
    .map((b) => {
      const parts = [
        b.bahagian ? `${b.bahagian}:` : '',
        b.jenisBarangan,
        b.kemasanWarna ? `in ${b.kemasanWarna}` : '',
        b.ukuranKhusus ? `(${b.ukuranKhusus})` : '',
      ]
        .filter(Boolean)
        .join(' ');
      return `- ${parts}`;
    })
    .join('\n');

  return [
    `Create a ${sketchHint}.`,
    `Subject: ${scaleContext} in ${spec.gaya} architectural style.`,
    `Exact Proportions & Dimensions: Length ${spec.panjang} ${unitLabel} × Width ${spec.lebar} ${unitLabel} × Ceiling/Floor Height ${spec.tinggi} ${unitLabel} (Total footprint approx. ${area} ${areaUnit}).`,
    sectionsDescription
      ? `Specified Sections, Materials & Components:\n${sectionsDescription}`
      : '',
    `Lighting & Atmosphere: ${lightHint}.`,
    spec.catatanTambahan.trim()
      ? `Additional Design Notes: ${spec.catatanTambahan.trim()}.`
      : '',
    `Composition: Clean architectural framing, accurate spatial proportions matching the ${spec.panjang}:${spec.lebar} footprint ratio, realistic material textures, no distorted text or watermarks.`,
  ]
    .filter(Boolean)
    .join('\n\n');
}

export function buildMidjourneyPrompt(spec: ArchitecturalSpec): string {
  const sketchHint =
    SKETCH_TYPE_OPTIONS.find((s) => s.value === spec.jenisLakaran)?.promptHint ??
    spec.jenisLakaran;
  const lightHint =
    LIGHTING_OPTIONS.find((l) => l.value === spec.pencahayaan)?.promptHint ??
    spec.pencahayaan;
  const unitLabel = spec.unit === 'ft' ? 'ft' : 'm';

  const materials = spec.bahagianList
    .filter((b) => b.jenisBarangan.trim())
    .map((b) =>
      [b.bahagian, b.jenisBarangan, b.kemasanWarna, b.ukuranKhusus]
        .filter(Boolean)
        .join(' ')
    )
    .join(', ');

  const parts = [
    sketchHint,
    `${spec.kategori === 'ruangan' ? 'interior of' : `${spec.bilanganTingkat}-story`} ${spec.subKategori}`,
    `${spec.gaya} style`,
    `dimensions ${spec.panjang}x${spec.lebar}x${spec.tinggi} ${unitLabel}`,
    materials,
    lightHint,
    spec.catatanTambahan.trim(),
    '8k architectural photography, ultra detailed materials, crisp geometry --ar 16:9',
  ].filter(Boolean);

  return parts.join(', ');
}

export function buildMalayPrompt(spec: ArchitecturalSpec): string {
  const unitLabel = spec.unit === 'ft' ? 'kaki' : 'meter';
  const area = (spec.panjang * spec.lebar).toFixed(0);
  const areaUnit = spec.unit === 'ft' ? 'kaki persegi' : 'meter persegi';

  const bahagianText = spec.bahagianList
    .filter((b) => b.bahagian.trim() || b.jenisBarangan.trim())
    .map((b, i) => {
      const detail = [b.jenisBarangan, b.kemasanWarna, b.ukuranKhusus]
        .filter(Boolean)
        .join(', ');
      return `${i + 1}. ${b.bahagian || 'Bahagian'}: ${detail}`;
    })
    .join('\n');

  return [
    `Hasilkan gambar ${spec.jenisLakaran} bagi ${
      spec.kategori === 'ruangan'
        ? `ruangan dalaman (${spec.subKategori})`
        : `${spec.subKategori} ${spec.bilanganTingkat} tingkat`
    } dengan gaya seni bina ${spec.gaya}.`,
    `Ukuran tepat: Panjang ${spec.panjang} ${unitLabel} × Lebar ${spec.lebar} ${unitLabel} × Tinggi ${spec.tinggi} ${unitLabel} (Luas tapak ${area} ${areaUnit}).`,
    bahagianText ? `Perincian bahagian dan bahan:\n${bahagianText}` : '',
    `Suasana & pencahayaan: ${spec.pencahayaan}.`,
    spec.catatanTambahan.trim()
      ? `Nota tambahan: ${spec.catatanTambahan.trim()}.`
      : '',
    `Pastikan bentuk, nisbah saiz, dan tekstur bahan kelihatan realistik serta kemas tanpa teks pada gambar.`,
  ]
    .filter(Boolean)
    .join('\n\n');
}
