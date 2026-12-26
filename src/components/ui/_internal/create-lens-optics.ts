const MIN_DISPLACEMENT_SCALE = 44;
const REFRACTION_ZOOM = 1.14;
const REFRACTION_BEZEL = 14;
const EDGE_BEND = 8;
const SPECULAR_ANGLE = -60;
const CHROMATIC_CROSS = Math.sqrt(3) / 4;

export type LensOptics = {
  displacement: string;
  rim: string;
  pad: number;
  scale: number;
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const smootherstep = (value: number) => {
  const t = clamp(value, 0, 1);
  return t * t * t * (t * (t * 6 - 15) + 10);
};

type LensSurfaceSample = {
  distance: number;
  nx: number;
  ny: number;
  dx: number;
  dy: number;
};

function createLensSurface(width: number, height: number) {
  const radius = Math.min(height / 2, width / 2);
  const bezel = Math.min(REFRACTION_BEZEL, radius * 0.48);
  const magnification = 1 - 1 / REFRACTION_ZOOM;
  const normalAt = (px: number, py: number) => {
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

    return { distance, nx, ny };
  };
  const sample = (px: number, py: number): LensSurfaceSample => {
    const { distance, nx, ny } = normalAt(px, py);
    if (distance < 0) return { distance, nx, ny, dx: 0, dy: 0 };

    const edge = 1 - smootherstep(distance / bezel);
    const interior = smootherstep(distance / bezel);
    const bend = -EDGE_BEND * edge;
    return {
      distance,
      nx,
      ny,
      dx: -px * magnification * interior + nx * bend,
      dy: -py * magnification * interior + ny * bend,
    };
  };

  return { bezel, sample, normalAt };
}

export function createLensSpecularRim(
  width: number,
  height: number,
  pixelRatio: number,
  specularAngle = SPECULAR_ANGLE,
): string {
  const density = Math.max(1, Math.min(3, pixelRatio));
  const rimWidth = Math.ceil(width * density);
  const rimHeight = Math.ceil(height * density);
  const rimCanvas = document.createElement("canvas");
  rimCanvas.width = rimWidth;
  rimCanvas.height = rimHeight;

  const rimContext = rimCanvas.getContext("2d");
  if (!rimContext) {
    throw new Error("Unable to create the Liquid Glass specular rim.");
  }

  const rim = rimContext.createImageData(rimWidth, rimHeight);
  const { bezel, normalAt } = createLensSurface(width, height);
  const angle = (specularAngle * Math.PI) / 180;
  const lightX = Math.cos(angle);
  const lightY = Math.sin(angle);

  for (let y = 0; y < rimHeight; y++) {
    for (let x = 0; x < rimWidth; x++) {
      const px = (x + 0.5) / density - width / 2;
      const py = (y + 0.5) / density - height / 2;
      const { distance, nx, ny } = normalAt(px, py);
      if (distance < -1 || distance > bezel * 0.5) continue;

      const facing = Math.max(0, nx * lightX + ny * lightY);
      const light = 0.1 + 0.9 * facing ** 1.8;
      const line = Math.exp(-(((distance - 0.8) / 1.05) ** 2));
      const bloom = Math.exp(-(((distance - 1.5) / 3.2) ** 2)) * 0.18;
      const inner = Math.exp(-((distance / (bezel * 0.58)) ** 2)) * 0.08;
      const alpha = clamp((line * 0.68 + bloom + inner) * light, 0, 0.86);
      if (alpha <= 0.005) continue;

      const dispersion = 0.1;
      const offset = (y * rimWidth + x) * 4;
      rim.data[offset] = 255 * (0.95 + dispersion * 0.5 * nx);
      rim.data[offset + 1] =
        255 * (0.95 - dispersion * (0.5 * nx + CHROMATIC_CROSS * ny));
      rim.data[offset + 2] =
        255 * (0.95 + dispersion * (-0.5 * nx + CHROMATIC_CROSS * ny));
      rim.data[offset + 3] = Math.round(alpha * 255);
    }
  }

  rimContext.putImageData(rim, 0, 0);
  return rimCanvas.toDataURL("image/png");
}

export function createLensOptics(
  width: number,
  height: number,
  pixelRatio: number,
  specularAngle = SPECULAR_ANGLE,
): LensOptics {
  const density = Math.max(1, Math.min(3, pixelRatio));
  const magnification = 1 - 1 / REFRACTION_ZOOM;
  const maxDisplacement =
    (Math.max(width, height) / 2) * magnification + EDGE_BEND;
  const pad = Math.ceil(maxDisplacement + 2);
  const scale = Math.max(
    MIN_DISPLACEMENT_SCALE,
    Math.ceil(maxDisplacement * 2),
  );
  const canvasWidth = Math.ceil((width + pad * 2) * density);
  const canvasHeight = Math.ceil((height + pad * 2) * density);
  const mapCanvas = document.createElement("canvas");
  mapCanvas.width = canvasWidth;
  mapCanvas.height = canvasHeight;

  const mapContext = mapCanvas.getContext("2d");
  if (!mapContext) {
    throw new Error("Unable to create the Liquid Glass canvas map.");
  }

  const map = mapContext.createImageData(canvasWidth, canvasHeight);
  const { sample } = createLensSurface(width, height);

  for (let y = 0; y < canvasHeight; y++) {
    for (let x = 0; x < canvasWidth; x++) {
      const px = (x + 0.5) / density - pad - width / 2;
      const py = (y + 0.5) / density - pad - height / 2;
      const { dx, dy } = sample(px, py);
      const offset = (y * canvasWidth + x) * 4;
      map.data[offset] = Math.round(clamp(128 + (dx / scale) * 255, 0, 255));
      map.data[offset + 1] = Math.round(
        clamp(128 + (dy / scale) * 255, 0, 255),
      );
      map.data[offset + 2] = 128;
      map.data[offset + 3] = 255;
    }
  }

  mapContext.putImageData(map, 0, 0);

  return {
    displacement: mapCanvas.toDataURL("image/png"),
    rim: createLensSpecularRim(width, height, pixelRatio, specularAngle),
    pad,
    scale,
  };
}
