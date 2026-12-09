const DISPLACEMENT_SCALE = 44;
const REFRACTION_ZOOM = 1.14;
const REFRACTION_BEZEL = 14;
const EDGE_BEND = 8;

export type LensOptics = {
  displacement: string;
  rim: string;
  pad: number;
  scale: number;
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export function createLensOptics(
  width: number,
  height: number,
  pixelRatio: number,
): LensOptics {
  const density = Math.max(1, Math.min(2, pixelRatio));
  const pad = 16;
  const canvasWidth = Math.ceil((width + pad * 2) * density);
  const canvasHeight = Math.ceil((height + pad * 2) * density);
  const rimWidth = Math.ceil(width * density);
  const rimHeight = Math.ceil(height * density);
  const mapCanvas = document.createElement("canvas");
  const rimCanvas = document.createElement("canvas");
  mapCanvas.width = canvasWidth;
  mapCanvas.height = canvasHeight;
  rimCanvas.width = rimWidth;
  rimCanvas.height = rimHeight;

  const mapContext = mapCanvas.getContext("2d", { willReadFrequently: true });
  const rimContext = rimCanvas.getContext("2d", { willReadFrequently: true });
  if (!mapContext || !rimContext) {
    throw new Error("Unable to create the Liquid Glass canvas map.");
  }

  const map = mapContext.createImageData(canvasWidth, canvasHeight);
  const rim = rimContext.createImageData(rimWidth, rimHeight);
  const radius = Math.min(height / 2, width / 2);
  const bezel = Math.min(REFRACTION_BEZEL, radius * 0.42);
  const magnification = 1 - 1 / REFRACTION_ZOOM;

  const sample = (px: number, py: number) => {
    const qx = Math.abs(px) - (width / 2 - radius);
    const qy = Math.abs(py) - (height / 2 - radius);
    const ox = Math.max(qx, 0);
    const oy = Math.max(qy, 0);
    const outside = Math.hypot(ox, oy);
    const distance = radius - (outside + Math.min(Math.max(qx, qy), 0));

    let nx: number;
    let ny: number;
    if (outside > 0) {
      nx = (ox / outside) * (Math.sign(px) || 1);
      ny = (oy / outside) * (Math.sign(py) || 1);
    } else if (qx > qy) {
      nx = Math.sign(px) || 1;
      ny = 0;
    } else {
      nx = 0;
      ny = Math.sign(py) || 1;
    }

    if (distance < 0) return { distance, nx, ny, dx: 0, dy: 0 };

    const rimFalloff = clamp(1 - distance / bezel, 0, 1) ** 2;
    const bend = -EDGE_BEND * rimFalloff;
    return {
      distance,
      nx,
      ny,
      dx: -px * magnification + nx * bend,
      dy: -py * magnification + ny * bend,
    };
  };

  for (let y = 0; y < canvasHeight; y++) {
    for (let x = 0; x < canvasWidth; x++) {
      const px = (x + 0.5) / density - pad - width / 2;
      const py = (y + 0.5) / density - pad - height / 2;
      const { dx, dy } = sample(px, py);
      const offset = (y * canvasWidth + x) * 4;
      map.data[offset] = Math.round(
        clamp(128 + (dx / DISPLACEMENT_SCALE) * 255, 0, 255),
      );
      map.data[offset + 1] = Math.round(
        clamp(128 + (dy / DISPLACEMENT_SCALE) * 255, 0, 255),
      );
      map.data[offset + 2] = 128;
      map.data[offset + 3] = 255;
    }
  }

  for (let y = 0; y < rimHeight; y++) {
    for (let x = 0; x < rimWidth; x++) {
      const px = (x + 0.5) / density - width / 2;
      const py = (y + 0.5) / density - height / 2;
      const { distance, nx, ny } = sample(px, py);
      if (distance < -1 || distance > bezel * 0.5) continue;

      const facing = -(nx + ny) * Math.SQRT1_2;
      const light =
        0.22 + 0.78 * Math.abs(facing) ** 2.2 * (facing > 0 ? 1 : 0.62);
      const line = Math.exp(-(((distance - 0.9) / 0.8) ** 2));
      const inner = Math.exp(-((distance / (bezel * 0.55)) ** 2)) * 0.12;
      const alpha = clamp((line * 0.7 + inner) * light, 0, 0.86);
      if (alpha <= 0.005) continue;

      const hue = Math.atan2(ny, nx);
      const dispersion = 0.14;
      const offset = (y * rimWidth + x) * 4;
      rim.data[offset] =
        255 * (1 - dispersion + dispersion * (0.5 + 0.5 * Math.cos(hue)));
      rim.data[offset + 1] =
        255 * (1 - dispersion + dispersion * (0.5 + 0.5 * Math.cos(hue - 2.1)));
      rim.data[offset + 2] =
        255 * (1 - dispersion + dispersion * (0.5 + 0.5 * Math.cos(hue + 2.1)));
      rim.data[offset + 3] = Math.round(alpha * 255);
    }
  }

  mapContext.putImageData(map, 0, 0);
  rimContext.putImageData(rim, 0, 0);

  return {
    displacement: mapCanvas.toDataURL("image/png"),
    rim: rimCanvas.toDataURL("image/png"),
    pad,
    scale: DISPLACEMENT_SCALE,
  };
}
