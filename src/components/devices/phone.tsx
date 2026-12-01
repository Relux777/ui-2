"use client";

import { type PointerEvent, useEffect, useState } from "react";

import BatterySVG from "@/assets/svg/filled/battery.svg";
import FastForwardSVG from "@/assets/svg/filled/fast-forward.svg";
import PauseSVG from "@/assets/svg/filled/pause.svg";
import PlaySVG from "@/assets/svg/filled/play.svg";
import RewindSVG from "@/assets/svg/filled/rewind.svg";
import WifiSVG from "@/assets/svg/filled/wifi.svg";

export default function PhoneSectionComponent() {
  const [islandOpen, setIslandOpen] = useState(false);

  // Нажатие за пределами Dynamic Island закрывает её.
  const handleScreenPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const target = event.target;

    if (target instanceof Element && target.closest("[data-dynamic-island]")) {
      return;
    }

    setIslandOpen(false);
  };

  const [currentTime, setCurrentTime] = useState("--:--");

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const updateTime = () => {
      const now = new Date();

      setCurrentTime(
        new Intl.DateTimeFormat("ru-RU", {
          hour: "2-digit",
          minute: "2-digit",
          hourCycle: "h23",
        }).format(now),
      );

      // Следующее обновление точно в начале новой минуты
      const msUntilNextMinute =
        (60 - now.getSeconds()) * 1000 - now.getMilliseconds();

      timeoutId = setTimeout(updateTime, msUntilNextMinute);
    };

    updateTime();

    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div
      className={[
        "relative isolate",
        "h-680 w-346 br-72 p-4",
        "bg-[linear-gradient(180deg,#5f5f66_0%,#2e2e33_45%,#4b4b52_55%,#1c1c20_100%)] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.55)]",
        "border-3",
      ].join(" ")}
    >
      {/* Кнопки корпуса */}
      <div>
        <div
          className={[
            "absolute",
            "top-110 w-2.5 h-30 -left-5 br-[4px_0_0_4px]",
            "bg-gradient-dark",
          ].join(" ")}
        />

        <div
          className={[
            "absolute",
            "top-160 w-2.5 h-45 -left-5 br-[4px_0_0_4px]",
            "bg-gradient-dark",
          ].join(" ")}
        />

        <div
          className={[
            "absolute",
            "top-225 w-2.5 h-45 -left-5 br-[4px_0_0_4px]",
            "bg-gradient-dark",
          ].join(" ")}
        />

        <div
          className={[
            "absolute",
            "top-120 w-2.5 h-60 -right-5 br-[0_4px_4px_0]",
            "bg-gradient-dark",
          ].join(" ")}
        />

        <div
          className={[
            "absolute",
            "bottom-20 w-50 h-4 left-1/2 -translate-x-1/2 br-full z-1",
            "bg-foreground-muted",
          ].join(" ")}
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 overflow-hidden br-66 bg-black pointer-events-none m-4 z-1 [transform:translateZ(0)]"
        >
          <div className="absolute inset-0 flex flex-col bg-black opacity-100">
            {/* Верхняя секция */}
            <div
              className={[
                "relative flex-1 overflow-hidden",
                "br-66 br-bl-[20em] br-br-[20em]",
                "[--g-h:284] [--g-s:100%] [--g-l:50%]",
                "[--g-side:hsl(239_100%_50%/0.8)]",

                "before:absolute before:inset-0 before:br-[inherit]",
                "before:bg-[hsl(var(--g-h)_var(--g-s)_var(--g-l))]",
                "before:[background-image:radial-gradient(120%_110%_at_50%_92%,#000_33%,transparent_100%),radial-gradient(150%_100%_at_50%_80%,hsl(calc(var(--g-h)+33)_100%_82.5%/0.3),transparent_100%)]",
                "before:[transform:scale3d(1,1,1)] before:origin-bottom",

                "after:absolute after:inset-0 after:br-[inherit]",
                "after:[border:0.4em_solid_rgb(255_255_255/80%)]",
                "after:blur-[0.05em]",
                "after:[mask-image:radial-gradient(100%_100%_at_50%_70%,#000_30%,transparent_50%)]",
                "after:[transform:translateZ(2px)]",
              ].join(" ")}
            >
              <div
                className={[
                  "absolute inset-0 z-1 br-[inherit]",
                  "[mix-blend-mode:overlay]",
                  "bg-[image:radial-gradient(80%_150%_at_50%_100%,hsl(var(--g-h)_100%_var(--g-l)),transparent_70%),radial-gradient(70%_100%_at_110%_100%,var(--g-side),transparent_100%),radial-gradient(70%_100%_at_-10%_100%,var(--g-side),transparent_100%)]",
                ].join(" ")}
              />
            </div>

            {/* Нижняя зеркальная секция */}
            <div
              className={[
                "relative flex-1 overflow-hidden",
                "br-66 br-bl-[20em] br-br-[20em]",
                "[--g-h:244] [--g-s:100%] [--g-l:90%]",
                "[--g-side:hsl(199_100%_50%/0.8)]",
                "[transform:scale3d(1,-1,1)_translateZ(1px)]",

                "before:absolute before:inset-0 before:br-[inherit]",
                "before:bg-[hsl(var(--g-h)_var(--g-s)_var(--g-l))]",
                "before:[background-image:radial-gradient(120%_110%_at_50%_92%,#000_33%,transparent_100%),radial-gradient(150%_100%_at_50%_80%,hsl(calc(var(--g-h)+33)_100%_82.5%/0.3),transparent_100%)]",
                "before:[transform:scale3d(1,1,1)] before:origin-bottom",

                "after:absolute after:inset-0 after:br-[inherit]",
                "after:[border:0.4em_solid_rgb(255_255_255/80%)]",
                "after:blur-[0.05em]",
                "after:[mask-image:radial-gradient(100%_100%_at_50%_70%,#000_30%,transparent_50%)]",
                "after:[transform:translateZ(2px)]",
              ].join(" ")}
            >
              <div
                className={[
                  "absolute inset-0 z-1 br-[inherit]",
                  "[mix-blend-mode:overlay]",
                  "bg-[image:radial-gradient(80%_150%_at_50%_100%,hsl(var(--g-h)_100%_var(--g-l)),transparent_70%),radial-gradient(70%_100%_at_110%_100%,var(--g-side),transparent_100%),radial-gradient(70%_100%_at_-10%_100%,var(--g-side),transparent_100%)]",
                ].join(" ")}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Экран iPhone */}
      <div
        onPointerDown={handleScreenPointerDown}
        className={[
          "relative",
          "h-full br-66 overflow-y-auto scrollbar-none",
          "bg-background ",
        ].join(" ")}
      >
        {/* Шапка */}
        <header
          className={[
            "relative isolate sticky z-30",
            "top-[calc(0px+env(safe-area-inset-top))]",
            "flex justify-between items-center",
            "h-60 px-50",

            // Световой градиент
            "before:absolute before:inset-x-0 before:top-0",
            "before:h-90 before:-z-1",
            "before:pointer-events-none",
            "before:bg-[linear-gradient(to_bottom,var(--background)_0%,color-mix(in_oklab,var(--background)_60%,transparent)_50%,transparent_100%)]",
            "before:opacity-100",
          ].join(" ")}
        >
          <b>{currentTime}</b>

          {/* DYNAMIC ISLAND */}
          <div
            data-dynamic-island
            data-open={islandOpen ? "" : undefined}
            className={[
              "absolute left-1/2 -translate-x-1/2",
              "flex flex-col",
              "p-7 gap-0 w-80 h-34 top-10",
              "shadow-1 backdrop-blur-7 z-30",
              "br-36 overflow-hidden group",

              // Раскрытие самой оболочки
              "transition-[width,height,border-radius,padding,gap] duration-300 ease-out",

              "data-open:w-3/4",
              "data-open:h-144",
              "data-open:br-36",
              "data-open:px-15",
              "data-open:gap-20",

              "motion-reduce:transition-none",
            ].join(" ")}
          >
            {/* Кнопка открытия и закрытия */}
            <button
              type="button"
              aria-label={islandOpen ? "Свернуть плеер" : "Открыть плеер"}
              aria-expanded={islandOpen}
              aria-controls="dynamic-island-content"
              onClick={() => setIslandOpen((value) => !value)}
              className={[
                "absolute inset-0 z-10",
                "bg-transparent br-inherit",
                "focus-visible:outline-2 focus-visible:outline-secondary",
              ].join(" ")}
            />

            {/* Контент */}
            <div
              id="dynamic-island-content"
              className="relative z-20 flex flex-col gap-0 pointer-events-none"
            >
              {/* Обложка и название */}
              <div
                className={[
                  "flex items-center gap-10",
                  "transition-[padding] duration-300 ease-out",
                  "group-[[data-open]]:pt-20",
                  "motion-reduce:transition-none",
                ].join(" ")}
              >
                {/* Обложка */}
                <div
                  className={[
                    "bg-gradient-brand size-20 br-36 shrink-0",
                    "transition-[width,height,border-radius] duration-300 ease-out",
                    "group-[[data-open]]:size-40",
                    "group-[[data-open]]:br-16",
                    "motion-reduce:transition-none",
                  ].join(" ")}
                />

                {/* Название */}
                <div
                  className={[
                    "w-0 min-w-0 h-0 shrink-0",
                    "overflow-hidden whitespace-nowrap opacity-0",
                    "transition-[width,opacity,height] duration-300 ease-out",

                    "group-[[data-open]]:w-190",
                    "group-[[data-open]]:opacity-100",
                    "group-[[data-open]]:h-36",

                    "motion-reduce:transition-none",
                  ].join(" ")}
                >
                  <div className="w-190">
                    <h4 className="font-w-400 leading-20">Курс на звёзды</h4>

                    <p className="text-gray-400 font-12">
                      Твой путь в бескрайний космос
                    </p>
                  </div>
                </div>
              </div>

              {/* Таймер и прогресс */}
              <div
                aria-hidden={!islandOpen}
                className={[
                  "w-full min-w-0 h-0 shrink-0",
                  "overflow-hidden opacity-0",
                  "flex items-center gap-10 select-none",
                  "transition-[opacity,height] duration-300 ease-out",

                  "group-[[data-open]]:h-30",
                  "group-[[data-open]]:opacity-100",

                  "motion-reduce:transition-none",
                ].join(" ")}
              >
                <span className="font-12 text-foreground-muted shrink-0 tabular-nums">
                  2:40
                </span>

                <div
                  role="progressbar"
                  aria-label="Прогресс воспроизведения"
                  aria-valuemin={0}
                  aria-valuemax={211}
                  aria-valuenow={160}
                  aria-valuetext="2 минуты 40 секунд из 3 минут 31 секунды"
                  className="relative flex-1 h-3 bg-foreground/20 br-full"
                >
                  <span className="absolute inset-y-0 left-0 w-[75.83%] bg-foreground br-full" />

                  <span className="absolute top-1/2 left-[75.83%] size-9 bg-foreground br-full -translate-x-1/2 -translate-y-1/2" />
                </div>

                <span className="font-12 text-foreground-muted shrink-0 tabular-nums">
                  -0:51
                </span>
              </div>

              {/* Кнопки управления музыкой */}
              <div
                inert={!islandOpen}
                className={[
                  "w-full min-w-0 h-0 shrink-0",
                  "overflow-hidden opacity-0",
                  "flex items-center justify-center gap-2 select-none",
                  "pointer-events-none",
                  "transition-[opacity,height] duration-300 ease-out",

                  "group-[[data-open]]:h-40",
                  "group-[[data-open]]:opacity-100",
                  "group-[[data-open]]:pointer-events-auto",

                  "motion-reduce:transition-none",
                ].join(" ")}
              >
                <button
                  type="button"
                  aria-label="Предыдущий трек"
                  className="p-5 transition hover:bg-foreground/7 active:bg-foreground/10 active:scale-90 motion-reduce:transition-none br-full"
                >
                  <RewindSVG
                    width={30}
                    height={30}
                    aria-hidden="true"
                    className="fill-foreground"
                  />
                </button>

                <button
                  type="button"
                  aria-label="Пауза"
                  className="p-5 transition hover:bg-foreground/7 active:bg-foreground/10 active:scale-90 motion-reduce:transition-none br-full"
                >
                  <PauseSVG
                    width={30}
                    height={30}
                    aria-hidden="true"
                    className="fill-foreground"
                  />
                </button>

                <button
                  type="button"
                  aria-label="Следующий трек"
                  className="p-5 transition hover:bg-foreground/7 active:bg-foreground/10 active:scale-90 motion-reduce:transition-none br-full"
                >
                  <FastForwardSVG
                    width={30}
                    height={30}
                    aria-hidden="true"
                    className="fill-foreground"
                  />
                </button>
              </div>
            </div>

            {/* Камера и зелёный индикатор */}
            <div className="absolute left-1/2 top-10 flex items-center gap-10 pointer-events-none z-30">
              <div className="w-5 h-5 bg-green-500 shadow-[0_0_5px_rgba(34,197,94,1),0_0_15px_rgba(34,197,94,0.6)] br-full" />

              <div className="relative bg-[#020202] size-15 br-full shadow-[inset_1px_1px_2px_rgba(255,255,255,0.05)]">
                <div className="absolute top-2 left-2 size-4 br-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15)_0%,transparent_70%)]" />

                <div className="absolute top-7 left-7 size-10 br-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15)_0%,transparent_50%)]" />
              </div>
            </div>
          </div>

          {/* Wi-Fi и батарея */}
          <div className="flex gap-7">
            <WifiSVG
              width={18}
              height={18}
              aria-hidden="true"
              className="fill-foreground"
            />

            <BatterySVG
              width={18}
              height={18}
              aria-hidden="true"
              className="fill-foreground"
            />
          </div>
        </header>

        {/* Контент экрана */}
        <div className="relative z-2 p-20 ">
          <div className="flex items-center justify-between mb-7">
            <h3 className="font-w-400">Подборка музыки</h3>
            <button
              className="h-34 px-15 br-36 transition-[background,scale] duration-200 ease-out hover:bg-background/10 active:bg-background/20 active:scale-95"
              type="button"
            >
              Все
            </button>
          </div>
          <div className="flex gap-20 overflow-y-auto scrollbar-none ">
            <div className=" bg-background/20 backdrop-blur-4 br-16 p-15 w-140 shadow-7">
              <button
                type="button"
                className="flex items-center justify-center bg-gradient-brand size-80 br-12 m-auto transition-[opacity,scale] duration-200 ease-out hover:opacity-80 active:opacity-80 active:scale-95"
              >
                <PauseSVG
                  width={30}
                  height={30}
                  aria-hidden="true"
                  className="fill-foreground"
                />
              </button>
              <div className="text-center mt-10">
                <h4 className="font-w-400 leading-20">Любимое</h4>
              </div>
            </div>
            <div className=" bg-background/20 backdrop-blur-4 br-16 p-15 w-140 shadow-7">
              <button
                type="button"
                className="flex items-center justify-center bg-[linear-gradient(135deg,#f3e2ad_0%,#c9a44c_35%,#fff4cf_50%,#b88f36_68%,#e8d59a_100%)] size-80 br-12 m-auto transition-[opacity,scale] duration-200 ease-out hover:opacity-80 active:opacity-80 active:scale-95"
              >
                <PlaySVG
                  width={30}
                  height={30}
                  aria-hidden="true"
                  className="fill-foreground"
                />
              </button>
              <div className="text-center mt-10">
                <h4 className="font-w-400 leading-20">Осеннее</h4>
              </div>
            </div>
            <div className=" bg-background/20 backdrop-blur-4 br-16 p-15 w-140 shadow-7">
              <button
                type="button"
                className="flex items-center justify-center bg-gradient-accent size-80 br-12 m-auto transition-[opacity,scale] duration-200 ease-out hover:opacity-80 active:opacity-80 active:scale-95"
              >
                <PlaySVG
                  width={30}
                  height={30}
                  aria-hidden="true"
                  className="fill-foreground"
                />
              </button>
              <div className="text-center mt-10">
                <h4 className="font-w-400 leading-20">Настроение</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
