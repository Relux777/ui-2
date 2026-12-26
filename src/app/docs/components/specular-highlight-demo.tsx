"use client";

import { useEffect, useId, useState } from "react";

import { createLensSpecularRim } from "@/components/ui/_internal/create-lens-optics";

export function SpecularHighlightDemo() {
  const [angle, setAngle] = useState(-60);
  const [rim, setRim] = useState("");
  const id = useId();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const rim = createLensSpecularRim(
        280,
        84,
        Math.min(window.devicePixelRatio || 1, 2),
        angle,
      );
      setRim(rim);
    });

    return () => cancelAnimationFrame(frame);
  }, [angle]);

  return (
    <div className="grid gap-16">
      <div
        className="grid gap-16 overflow-hidden p-20 br-24"
        style={{
          background:
            "linear-gradient(135deg, #d7edce 0%, #a69adf 33%, #5600c6 58%, #7800a8 100%)",
        }}
      >
        <div
          className="relative flex h-84 items-center justify-center br-full border border-white/45 bg-white/10 shadow-2"
          style={{
            WebkitBackdropFilter: "blur(18px) saturate(180%)",
            backdropFilter: "blur(18px) saturate(180%)",
          }}
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 br-full"
            style={{
              backgroundImage: rim ? `url("${rim}")` : "none",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              backgroundSize: "100% 100%",
            }}
          />
          <span className="relative font-16 font-w-600 text-white text-shadow">
            Блик на жидком стекле
          </span>
        </div>
        <div className="grid gap-8">
          <div className="flex items-center justify-between gap-12">
            <label htmlFor={id} className="font-13 font-w-600 text-white">
              Specular Angle:
            </label>
            <output
              htmlFor={id}
              className="font-13 font-w-600 text-white tabular-nums"
            >
              {angle}°
            </output>
          </div>
          <input
            id={id}
            type="range"
            min="-180"
            max="180"
            step="1"
            value={angle}
            onChange={(event) => setAngle(Number(event.currentTarget.value))}
            aria-valuetext={`${angle} degrees`}
            className="w-full accent-white"
          />
          <div
            aria-hidden="true"
            className="flex justify-between font-11 text-white/75"
          >
            <span>-180°</span>
            <span>0°</span>
            <span>180°</span>
          </div>
        </div>
      </div>
    </div>
  );
}
