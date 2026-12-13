export async function cleanCutout(
  url: string,
  crop: [number, number, number, number],
): Promise<string> {
  try {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.src = url;
    await image.decode();
    const [x, y, w, h] = crop;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const context = canvas.getContext("2d");
    if (!context) return url;
    context.drawImage(image, x, y, w, h, 0, 0, w, h);
    const pixels = context.getImageData(0, 0, w, h);
    let alpha = new Uint8ClampedArray(w * h);
    for (let i = 0; i < alpha.length; i++) alpha[i] = pixels.data[i * 4 + 3] ?? 0;
    for (let pass = 0; pass < 3; pass++) {
      const next = new Uint8ClampedArray(alpha.length);
      for (let row = 0; row < h; row++)
        for (let col = 0; col < w; col++) {
          const i = row * w + col,
            own = alpha[i] ?? 0;
          const neighbors: number[] = [];
          if (col > 0) neighbors.push(alpha[i - 1] ?? 0);
          if (col < w - 1) neighbors.push(alpha[i + 1] ?? 0);
          if (row > 0) neighbors.push(alpha[i - w] ?? 0);
          if (row < h - 1) neighbors.push(alpha[i + w] ?? 0);
          next[i] =
            pass < 2
              ? Math.min(own, ...neighbors)
              : (4 * own + neighbors.reduce((a, b) => a + b, 0)) / (4 + neighbors.length);
        }
      alpha = next;
    }
    for (let i = 0; i < alpha.length; i++) pixels.data[i * 4 + 3] = alpha[i] ?? 0;
    context.putImageData(pixels, 0, 0);
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/webp", 0.92),
    );
    return blob ? URL.createObjectURL(blob) : url;
  } catch {
    return url;
  }
}
