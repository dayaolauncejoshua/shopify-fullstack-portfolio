import { CanvasTexture, MeshBasicMaterial, PlaneGeometry, SRGBColorSpace } from 'three';
import { stack } from '../../data/stack';

export interface StackAtlas {
  material: MeshBasicMaterial;
  geometries: PlaneGeometry[];
  dispose: () => void;
}

export async function createStackAtlas(): Promise<StackAtlas> {
  await document.fonts.load('500 40px "DM Sans Variable"');
  const sources = await Promise.all(stack.map(async item => {
    const response = await fetch(`/icons/stack/${item.slug}.svg`);
    if (!response.ok) throw new Error(`Icon unavailable: ${item.slug}`);
    return response.text();
  }));
  const canvas = document.createElement('canvas');
  const cellWidth = 512, cellHeight = 320, columns = 4, rows = 6;
  canvas.width = cellWidth * columns;
  canvas.height = cellHeight * rows;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Cannot create icon atlas');
  const geometries: PlaneGeometry[] = [];
  try {
    for (let variant = 0; variant < 2; variant++) {
      const ink = variant === 0 ? '#263248' : '#f3f6ff';
      for (let index = 0; index < stack.length; index++) {
        const slot = variant * stack.length + index;
        const x = slot % columns * cellWidth, y = Math.floor(slot / columns) * cellHeight;
        // Trusted, locally vendored SVGs: recolor a monochrome mark, never execute markup.
        const svg = sources[index].replace(/currentColor/g, ink).replace(/<svg\b([^>]*)>/,
          (_match, attributes: string) => `<svg${attributes.replace(/\s(?:fill|width|height)="[^"]*"/g, '')} fill="${ink}" width="256" height="256">`);
        const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
        try {
          const image = new Image();
          image.src = url;
          await image.decode();
          context.drawImage(image, x + 176, y + 36, 160, 160);
        } finally { URL.revokeObjectURL(url); }
        context.fillStyle = ink;
        context.font = '500 40px "DM Sans Variable", sans-serif';
        context.textAlign = 'center';
        context.fillText(stack[index].name, x + cellWidth / 2, y + 268);
        const geometry = new PlaneGeometry(1.45, 0.90625);
        const uv = geometry.getAttribute('uv');
        for (let i = 0; i < uv.count; i++) {
          uv.setXY(i, (slot % columns + uv.getX(i)) / columns,
            1 - (Math.floor(slot / columns) + 1 - uv.getY(i)) / rows);
        }
        geometries.push(geometry);
      }
    }
  } catch (error) { geometries.forEach(geometry => geometry.dispose()); throw error; }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  const material = new MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false });
  return { material, geometries, dispose: () => {
    geometries.forEach(geometry => geometry.dispose()); material.dispose(); texture.dispose();
  } };
}
