/**
 * Zero-dependency .gcode and .3mf slicer metadata parser.
 * Extracts total filament weight (grams) and estimated print duration (hours)
 * from Bambu Studio, OrcaSlicer, PrusaSlicer, and Cura exports.
 *
 * Works in modern browsers and Node.js 18+ using native DecompressionStream.
 * Interactive web calculator: https://homefabguide.com/tools/spool-cost-weight-calculator/
 */

export function parseTimeToHours(raw) {
  if (!raw) return null;
  const s = String(raw).trim();
  if (/^\d+(\.\d+)?$/.test(s)) return parseFloat(s) / 3600;

  let totalSec = 0;
  const d = s.match(/(\d+)\s*d/i);
  const h = s.match(/(\d+)\s*h/i);
  const m = s.match(/(\d+)\s*m(?!s)/i);
  const sec = s.match(/(\d+)\s*s/i);
  if (d) totalSec += parseInt(d[1], 10) * 86400;
  if (h) totalSec += parseInt(h[1], 10) * 3600;
  if (m) totalSec += parseInt(m[1], 10) * 60;
  if (sec) totalSec += parseInt(sec[1], 10);
  return totalSec > 0 ? totalSec / 3600 : null;
}

export function parseSlicerMetadata(text) {
  let grams = null;
  let hours = null;
  let slicer = 'Slicer G-code';

  if (/OrcaSlicer/i.test(text)) slicer = 'OrcaSlicer';
  else if (/BambuStudio|Bambu_Studio|Bambu Lab/i.test(text)) slicer = 'Bambu Studio';
  else if (/PrusaSlicer/i.test(text)) slicer = 'PrusaSlicer';
  else if (/Cura_SteamEngine/i.test(text)) slicer = 'Cura';
  else if (/<plate>[\s\S]*?<metadata\s+key="(?:prediction|weight)"/i.test(text)) {
    slicer = 'Bambu Studio / OrcaSlicer (.3mf)';
  }

  const gramPatterns = [
    /;\s*total filament (?:used|weight)\s*\[g\]\s*[:=]\s*([0-9.,\s]+)/i,
    /;\s*filament used\s*\[g\]\s*[:=]\s*([0-9.,\s]+)/i,
    /<metadata\s+key="weight"\s+value="([0-9.]+)"/i,
    /used_g="([0-9.]+)"/i,
  ];

  for (const rx of gramPatterns) {
    const match = text.match(rx);
    if (!match) continue;
    const sum = match[1]
      .split(',')
      .map((x) => parseFloat(x.trim()))
      .filter((n) => !Number.isNaN(n))
      .reduce((a, b) => a + b, 0);
    if (sum > 0) {
      grams = sum;
      break;
    }
  }

  // Fallback for Cura meter output (1.75 mm PLA ~2.98 g/m)
  if (grams === null) {
    const meterMatch = text.match(/;\s*Filament used:\s*([0-9.]+)\s*m/i);
    if (meterMatch) grams = parseFloat(meterMatch[1]) * 2.98;
  }

  const timePatterns = [
    /;\s*estimated printing time[^:=]*[:=]\s*([^\r\n]+)/i,
    /;\s*total estimated time:\s*([^\r\n]+)/i,
    /;\s*TIME:\s*(\d+)/i,
    /<metadata\s+key="prediction"\s+value="(\d+)"/i,
  ];

  for (const rx of timePatterns) {
    const match = text.match(rx);
    if (!match) continue;
    const parsedH = parseTimeToHours(match[1]);
    if (parsedH && parsedH > 0) {
      hours = parsedH;
      break;
    }
  }

  return { grams, hours, slicer };
}

/**
 * Minimal ZIP Central Directory reader for sliced .3mf archives.
 * Extracts Metadata/slice_info.config and embedded .gcode headers using native DecompressionStream.
 */
export async function extract3mfMetadataText(arrayBuffer) {
  const bytes = new Uint8Array(arrayBuffer);
  const view = new DataView(arrayBuffer);

  let eocd = -1;
  for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65558); i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) return '';

  const cdOffset = view.getUint32(eocd + 16, true);
  const cdCount = view.getUint16(eocd + 10, true);
  const decoder = new TextDecoder('utf-8', { fatal: false });
  let pos = cdOffset;
  let collected = '';

  for (let n = 0; n < cdCount && pos + 46 <= bytes.length; n++) {
    if (view.getUint32(pos, true) !== 0x02014b50) break;
    const method = view.getUint16(pos + 10, true);
    const compSize = view.getUint32(pos + 20, true);
    const nameLen = view.getUint16(pos + 28, true);
    const extraLen = view.getUint16(pos + 30, true);
    const commentLen = view.getUint16(pos + 32, true);
    const lfhOffset = view.getUint32(pos + 42, true);
    const name = decoder.decode(bytes.subarray(pos + 46, pos + 46 + nameLen));
    pos += 46 + nameLen + extraLen + commentLen;

    if (!/slice_info\.config$|\.gcode$/i.test(name)) continue;
    if (compSize > 15 * 1024 * 1024) continue;

    const lfhNameLen = view.getUint16(lfhOffset + 26, true);
    const lfhExtraLen = view.getUint16(lfhOffset + 28, true);
    const dataStart = lfhOffset + 30 + lfhNameLen + lfhExtraLen;
    const compSlice = bytes.subarray(dataStart, dataStart + compSize);

    let rawBytes = compSlice;
    if (method === 8) {
      if (typeof DecompressionStream === 'undefined') {
        throw new Error('DecompressionStream is required to inflate .3mf entries.');
      }
      const ds = new DecompressionStream('deflate-raw');
      const writer = ds.writable.getWriter();
      writer.write(compSlice);
      writer.close();
      rawBytes = new Uint8Array(await new Response(ds.readable).arrayBuffer());
    } else if (method !== 0) {
      continue;
    }

    const txt = decoder.decode(rawBytes);
    collected += '\n' + txt.slice(0, 40000) + '\n' + txt.slice(-30000);
  }

  return collected;
}
