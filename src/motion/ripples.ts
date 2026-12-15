// Damped height-field surface shading, not DOM refraction or Lusion's renderer.
export function initRipples() {
    const query = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const canvas = document.createElement('canvas');
    canvas.className = 'water-trail';
    canvas.setAttribute('aria-hidden', 'true');
    const width = 192, height = 108;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx)
        return () => { };
    let a = new Float32Array(width * height), b = new Float32Array(width * height), frame = 0, last = 0;
    const pixels = ctx.createImageData(width, height);
    const draw = (time: number) => {
        frame = 0;
        if (document.hidden || !query.matches) {
            ctx.clearRect(0, 0, width, height);
            return;
        }
        if (time - last < 28) {
            frame = requestAnimationFrame(draw);
            return;
        }
        last = time;
        let energy = 0;
        for (let y = 1; y < height - 1; y++)
            for (let x = 1; x < width - 1; x++) {
                const i = y * width + x;
                b[i] = ((a[i - 1] + a[i + 1] + a[i - width] + a[i + width]) * 0.5 - b[i]) * 0.965;
                energy += Math.abs(b[i]);
                const slope = Math.abs(a[i - 1] - a[i + 1]) + Math.abs(a[i - width] - a[i + width]);
                const p = i * 4;
                pixels.data[p] = 100;
                pixels.data[p + 1] = 140;
                pixels.data[p + 2] = 225;
                pixels.data[p + 3] = Math.min(slope * 18, 32);
            }
        [a, b] = [b, a];
        ctx.putImageData(pixels, 0, 0);
        if (energy > 0.1)
            frame = requestAnimationFrame(draw);
        else
            ctx.clearRect(0, 0, width, height);
    };
    const pointer = (event: PointerEvent) => { if (!query.matches)
        return; const x = Math.floor(event.clientX / innerWidth * width), y = Math.floor(event.clientY / innerHeight * height); if (x < 2 || x >= width - 2 || y < 2 || y >= height - 2)
        return; for (let dy = -2; dy <= 2; dy++)
        for (let dx = -2; dx <= 2; dx++)
            a[(y + dy) * width + x + dx] += 0.5 * Math.exp(-(dx * dx + dy * dy) / 3); if (!frame)
        frame = requestAnimationFrame(draw); };
    const sync = () => { if (query.matches && !canvas.isConnected)
        document.body.append(canvas); if (!query.matches) {
        canvas.remove();
        cancelAnimationFrame(frame);
        frame = 0;
        a.fill(0);
        b.fill(0);
    } };
    sync();
    query.addEventListener('change', sync);
    window.addEventListener('pointermove', pointer, { passive: true });
    return () => { cancelAnimationFrame(frame); canvas.remove(); query.removeEventListener('change', sync); window.removeEventListener('pointermove', pointer); };
}
