import fs from 'fs';
import path from 'path';

export interface RawCaptionEntry {
  postId: string;
  timestamp: string;
  caption?: string;
  displayUrl?: string;
  description: string[];
}

export interface CompositionItem {
  postId: string;
  fileName: string;
  src: string;
  alt: string;
  description: string[];
  timestamp: string;
  timestampMs: number;
  captionSummary?: string;
}

function extractHeadline(caption?: string): string | undefined {
  if (!caption) return undefined;
  const firstLine = caption
    .split('\n')
    .map((line) => line.trim())
    .find((line) => line.length > 0);
  if (!firstLine) return undefined;
  // Strip decorative emojis/symbols at edges for clean machine-readable summaries
  const cleaned = firstLine.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}!?]+$/gu, '').trim();
  return cleaned || undefined;
}

export function getCompositions(columns?: number): CompositionItem[] {
  const imagesDir = path.join(process.cwd(), 'public', 'images');
  const files = fs.readdirSync(imagesDir);
  const allImagePaths = files.filter((file) => file.toLowerCase().endsWith('.jpg'));

  const captionPath = path.join(imagesDir, 'caption.json');
  const captionData: RawCaptionEntry[] = JSON.parse(fs.readFileSync(captionPath, 'utf-8'));
  const captionByPostId = new Map(captionData.map((entry) => [entry.postId, entry]));

  const items: CompositionItem[] = allImagePaths
    .map((fileName) => {
      const postId = fileName.split('__').pop()?.replace(/\.jpg$/i, '') || '';
      const entry = captionByPostId.get(postId);
      const description = entry?.description ?? [];
      const timestamp = entry?.timestamp ?? '';
      const timestampMs = timestamp ? new Date(timestamp).getTime() : 0;

      const alt =
        description.length > 0
          ? `Composition mode seconde main Dress'in Cestas : ${description.slice(0, 4).join(', ')}`
          : "Composition mode seconde main chez Dress'in à Cestas";

      return {
        postId,
        fileName,
        src: `/images/${fileName}`,
        alt,
        description,
        timestamp,
        timestampMs,
        captionSummary: extractHeadline(entry?.caption),
      };
    })
    .sort((a, b) => b.timestampMs - a.timestampMs);

  if (columns && columns > 0) {
    const validCount = items.length - (items.length % columns);
    return items.slice(0, validCount);
  }

  return items;
}

export function getLatestCompositionDate(): Date {
  const compositions = getCompositions();
  const latest = compositions.find((item) => item.timestampMs > 0);
  return latest ? new Date(latest.timestampMs) : new Date();
}
