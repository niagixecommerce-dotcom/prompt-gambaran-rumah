import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { buildArchitecturalPrompt } from '@/lib/presets';
import { generateIsometricModelSvgDataUrl } from '@/lib/isometricRenderer';
import { AIModelOption, ArchitecturalSpec } from '@/types/model';

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function generateBlueprintSvgDataUrl(spec: ArchitecturalSpec): string {
  const width = 1280;
  const height = 720;
  const area = (spec.panjang * spec.lebar).toFixed(0);
  const unit = spec.unit === 'ft' ? 'ft' : 'm';
  const areaUnit = spec.unit === 'ft' ? 'sq ft' : 'm²';

  // Compute proportional box inside blueprint canvas
  const maxBoxW = 540;
  const maxBoxH = 320;
  const ratio = spec.panjang / Math.max(spec.lebar, 1);
  let boxW = maxBoxW;
  let boxH = maxBoxW / Math.max(ratio, 0.3);
  if (boxH > maxBoxH) {
    boxH = maxBoxH;
    boxW = maxBoxH * ratio;
  }
  const boxX = 80 + (maxBoxW - boxW) / 2;
  const boxY = 170 + (maxBoxH - boxH) / 2;

  const sectionsMarkup = spec.bahagianList
    .slice(0, 6)
    .map((item, index) => {
      const y = 210 + index * 68;
      return `
        <g transform="translate(700, ${y})">
          <rect x="0" y="0" width="500" height="54" rx="6" fill="#0f2942" stroke="#1e4d7b" stroke-width="1.2"/>
          <text x="16" y="22" fill="#38bdf8" font-family="monospace" font-size="13" font-weight="bold">${escapeXml(item.bahagian || `Bahagian ${index + 1}`)}</text>
          <text x="16" y="42" fill="#e2e8f0" font-family="sans-serif" font-size="13">${escapeXml(item.jenisBarangan)}${item.kemasanWarna ? ` · ${escapeXml(item.kemasanWarna)}` : ''}</text>
          ${item.ukuranKhusus ? `<text x="484" y="22" text-anchor="end" fill="#94a3b8" font-family="monospace" font-size="12">${escapeXml(item.ukuranKhusus)}</text>` : ''}
        </g>
      `;
    })
    .join('');

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#133454" stroke-width="1"/>
    </pattern>
    <pattern id="smallGrid" width="8" height="8" patternUnits="userSpaceOnUse">
      <path d="M 8 0 L 0 0 0 8" fill="none" stroke="#0c253d" stroke-width="0.5"/>
    </pattern>
  </defs>

  <rect width="${width}" height="${height}" fill="#07192b"/>
  <rect width="${width}" height="${height}" fill="url(#smallGrid)"/>
  <rect width="${width}" height="${height}" fill="url(#grid)"/>

  <!-- Border Frame -->
  <rect x="24" y="24" width="${width - 48}" height="${height - 48}" fill="none" stroke="#2563eb" stroke-width="2" stroke-opacity="0.6"/>
  <rect x="30" y="30" width="${width - 60}" height="${height - 60}" fill="none" stroke="#38bdf8" stroke-width="0.8" stroke-opacity="0.4"/>

  <!-- Header -->
  <text x="56" y="72" fill="#38bdf8" font-family="monospace" font-size="14" font-weight="bold" letter-spacing="3">NIAGIX ARCHITECTURAL BLUEPRINT · MOD PRATONTON</text>
  <text x="56" y="108" fill="#f8fafc" font-family="sans-serif" font-size="28" font-weight="bold">${escapeXml(spec.namaProjek || 'Projek NIAGIX')}</text>
  <text x="56" y="134" fill="#94a3b8" font-family="sans-serif" font-size="15">${escapeXml(spec.subKategori)} · ${escapeXml(spec.gaya)} · ${spec.bilanganTingkat} Tingkat</text>

  <!-- Plan Footprint -->
  <rect x="${boxX}" y="${boxY}" width="${boxW}" height="${boxH}" fill="#0c2d4d" fill-opacity="0.65" stroke="#38bdf8" stroke-width="2.5"/>
  <rect x="${boxX + 8}" y="${boxY + 8}" width="${Math.max(boxW - 16, 10)}" height="${Math.max(boxH - 16, 10)}" fill="none" stroke="#7dd3fc" stroke-width="1" stroke-dasharray="6 4"/>

  <!-- Dimension lines -->
  <line x1="${boxX}" y1="${boxY - 22}" x2="${boxX + boxW}" y2="${boxY - 22}" stroke="#fbbf24" stroke-width="1.5"/>
  <text x="${boxX + boxW / 2}" y="${boxY - 30}" text-anchor="middle" fill="#fbbf24" font-family="monospace" font-size="15" font-weight="bold">PANJANG: ${spec.panjang} ${unit}</text>

  <line x1="${boxX - 22}" y1="${boxY}" x2="${boxX - 22}" y2="${boxY + boxH}" stroke="#fbbf24" stroke-width="1.5"/>
  <text x="${boxX - 32}" y="${boxY + boxH / 2}" text-anchor="middle" fill="#fbbf24" font-family="monospace" font-size="15" font-weight="bold" transform="rotate(-90 ${boxX - 32} ${boxY + boxH / 2})">LEBAR: ${spec.lebar} ${unit}</text>

  <!-- Center Spec -->
  <text x="${boxX + boxW / 2}" y="${boxY + boxH / 2 - 6}" text-anchor="middle" fill="#f8fafc" font-family="monospace" font-size="18" font-weight="bold">${area} ${areaUnit}</text>
  <text x="${boxX + boxW / 2}" y="${boxY + boxH / 2 + 18}" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="13">Tinggi: ${spec.tinggi} ${unit}</text>

  <!-- Right Column: Sections -->
  <text x="700" y="185" fill="#38bdf8" font-family="monospace" font-size="14" font-weight="bold" letter-spacing="2">SPESIFIKASI BAHAGIAN &amp; BARANGAN</text>
  ${sectionsMarkup}

  <!-- Footer Note -->
  <rect x="56" y="622" width="1168" height="46" rx="6" fill="#0f2942" stroke="#1e4d7b"/>
  <text x="76" y="650" fill="#fbbf24" font-family="sans-serif" font-size="14" font-weight="bold">Nota: Ini ialah Pelan Skala Demo. Masukkan Google Gemini API Key anda di Tetapan untuk menjana render AI penuh.</text>
</svg>`.trim();

  const base64 = Buffer.from(svg, 'utf-8').toString('base64');
  return `data:image/svg+xml;base64,${base64}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      spec: ArchitecturalSpec;
      model?: AIModelOption;
    };

    if (!body?.spec) {
      return NextResponse.json(
        { error: 'Spesifikasi model tidak lengkap.' },
        { status: 400 }
      );
    }

    const spec = body.spec;
    const requestedModel: AIModelOption = body.model || 'pollinations-flux';
    const prompt = buildArchitecturalPrompt(spec);

    // Free photorealistic AI engine (no billing / no API key required)
    if (requestedModel === 'pollinations-flux') {
      const seed = Math.floor(Math.random() * 1_000_000);
      const encodedPrompt = encodeURIComponent(prompt);
      const url = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1280&height=720&model=flux&nologo=true&seed=${seed}`;

      const imgRes = await fetch(url, {
        headers: {
          'User-Agent': 'NIAGIX-Studio/1.0',
        },
      });

      if (!imgRes.ok) {
        return NextResponse.json(
          {
            error: `Enjin percuma sedang sibuk (HTTP ${imgRes.status}). Sila cuba sebentar lagi.`,
          },
          { status: 502 }
        );
      }

      const contentType = imgRes.headers.get('content-type') || 'image/jpeg';
      const arrayBuffer = await imgRes.arrayBuffer();
      const base64 = Buffer.from(arrayBuffer).toString('base64');

      return NextResponse.json({
        imageUrl: `data:${contentType};base64,${base64}`,
        promptUsed: prompt,
        modelUsed: 'pollinations-flux (Percuma)',
        isDemoBlueprint: false,
      });
    }

    const headerKey = req.headers.get('x-gemini-api-key')?.trim();
    const apiKey = headerKey || process.env.GEMINI_API_KEY?.trim();

    if (!apiKey) {
      const demoUrl = generateIsometricModelSvgDataUrl(spec);
      return NextResponse.json({
        imageUrl: demoUrl,
        promptUsed: prompt,
        modelUsed: 'niagix-3d-preview',
        isDemoBlueprint: true,
      });
    }

    const ai = new GoogleGenAI({ apiKey });

    let activeModel: string = requestedModel;

    if (requestedModel.startsWith('imagen-')) {
      try {
        const response = await ai.models.generateImages({
          model: requestedModel,
          prompt,
          config: {
            numberOfImages: 1,
            aspectRatio: '16:9',
            outputMimeType: 'image/png',
          },
        });

        const imageBytes = response.generatedImages?.[0]?.image?.imageBytes;
        if (imageBytes) {
          return NextResponse.json({
            imageUrl: `data:image/png;base64,${imageBytes}`,
            promptUsed: prompt,
            modelUsed: requestedModel,
            isDemoBlueprint: false,
          });
        }
      } catch (imagenErr) {
        // Google AI Studio keys require Gemini native image generation; fall back automatically
        console.warn('Imagen fallback to gemini-2.5-flash-image:', imagenErr);
        activeModel = 'gemini-2.5-flash-image';
      }
    }

    // Gemini native image generation (works with Google AI Studio API keys)
    const response = await ai.models.generateContent({
      model: activeModel,
      contents: prompt,
      config: {
        responseModalities: ['IMAGE', 'TEXT'],
      },
    });

    const parts = response.candidates?.[0]?.content?.parts ?? [];
    const imagePart = parts.find((p) => p.inlineData?.data);

    if (!imagePart?.inlineData?.data) {
      return NextResponse.json(
        {
          error:
            'Model Gemini tidak memulangkan gambar. Pastikan API key anda sah dan menyokong penjanaan imej.',
        },
        { status: 502 }
      );
    }

    const mimeType = imagePart.inlineData.mimeType || 'image/png';
    return NextResponse.json({
      imageUrl: `data:${mimeType};base64,${imagePart.inlineData.data}`,
      promptUsed: prompt,
      modelUsed: activeModel,
      isDemoBlueprint: false,
    });
  } catch (err: unknown) {
    console.error('NIAGIX Generate Error:', err);
    const raw =
      err instanceof Error ? err.message : 'Ralat tidak diketahui semasa menjana gambar.';
    if (raw.includes('429') || raw.includes('RESOURCE_EXHAUSTED') || raw.includes('quota')) {
      return NextResponse.json(
        {
          error:
            'Kuota percuma Google Gemini API untuk penjanaan gambar ialah 0 (memerlukan Billing aktif). Anda boleh tukar ke "Pollinations Flux (Percuma)" di Tetapan untuk menjana gambar tanpa billing.',
        },
        { status: 429 }
      );
    }
    return NextResponse.json(
      {
        error: `Gagal menjana gambar AI: ${raw}`,
      },
      { status: 500 }
    );
  }
}
