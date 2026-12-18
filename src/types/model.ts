export type ModelCategory = 'rumah' | 'bangunan' | 'ruangan';

export type DimensionUnit = 'ft' | 'm';

export type AIModelOption =
  | 'pollinations-flux'
  | 'gemini-2.5-flash-image'
  | 'imagen-3.0-generate-002'
  | 'imagen-4.0-generate-001';

export interface SectionItem {
  id: string;
  bahagian: string;
  jenisBarangan: string;
  kemasanWarna: string;
  ukuranKhusus: string;
}

export interface ArchitecturalSpec {
  namaProjek: string;
  kategori: ModelCategory;
  subKategori: string;
  panjang: number;
  lebar: number;
  tinggi: number;
  unit: DimensionUnit;
  bilanganTingkat: number;
  gaya: string;
  jenisLakaran: string;
  pencahayaan: string;
  catatanTambahan: string;
  bahagianList: SectionItem[];
}

export interface GenerationResult {
  id: string;
  timestamp: string;
  imageUrl: string;
  promptUsed: string;
  modelUsed: string;
  spec: ArchitecturalSpec;
  isDemoBlueprint?: boolean;
}
