import Image from "next/image";

import AdvantagesPhoto3 from "@/assets/img/colors_icon.png";
import AdvantagesPhoto1 from "@/assets/img/engine_icon.png";
import AdvantagesPhoto6 from "@/assets/img/Integration_icon.png";
import AdvantagesPhoto4 from "@/assets/img/optimization_icon.png";
import AdvantagesPhoto2 from "@/assets/img/token_icons.png";
import AdvantagesPhoto5 from "@/assets/img/typography_icon.png";
import ChevronRightSVG from "@/assets/svg/chevron-right.svg";

import PhoneSection from "@/components/devices/phone";

import { Content1 } from "@/components/ui/Modal/content/content_1";
import { ModalTrigger } from "@/components/ui/Modal/trigger";
import OTPInput from "@/components/ui/OTPinput";
import { Spotlight } from "@/components/ui/Spotlight";
import { ThemeToggleComponent } from "@/components/ui/ThemeToggle";

import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/",
  title: "Компоненты и CSS-движок для React",
  description:
    "React-компоненты, SCSS-токены и генератор CSS для адаптивных интерфейсов. Соберите нужные стили средствами RenDit UI.",
  image: "/og/home.jpg",
  imageAlt: "RenDit UI — дизайн-система и CSS-движок для React",
});

export default function Home() {
  return (
    <main>
      <section className="min-h-[calc(100svh_-_60px)] flex items-center pb-80">
        <div className="container text-center">
          <div
            className={[
              "sticky",
              "flex justify-center place-items-center",
              "top-15 z-30 br-36 font-12 h-24 px-10 gap-7",
              "shadow-glass backdrop-blur-4",
              "m-auto w-fit",

              "max-sm:relative",
              "max-sm:z-10",
              "max-sm:bg-background/50",
            ].join(" ")}
          >
            <span className="w-5 h-5 bg-violet-500 br-full"></span>
            <span>Компоненты и CSS-движок для React</span>
          </div>
          <h1 className="font-42/50 font-w-400 my-20">
            Компоненты, токены и стили <br />
            <span className="text-violet-500">в одной системе</span>
          </h1>
          <p className="text-gray-500">
            RenDit UI объединяет React-компоненты, SCSS-токены и CSS-движок для
            адаптивной вёрстки.
          </p>
          <div className="flex justify-center gap-10 my-20">
            <button
              type="button"
              className={[
                "h-40 px-15 shadow-3 br-full bg-violet-500 text-white",

                "transition-[opacity,scale]",
                "duration-200 ease-out",

                "hover:opacity-85 active:scale-95",
              ].join(" ")}
            >
              Начать работу
            </button>

            <button
              type="button"
              className={[
                "h-40 px-15 shadow-3 br-full backdrop-blur-4",

                "transition-[background,scale]",
                "duration-200 ease-out",

                "hover:bg-surface-muted/50 active:scale-95",
              ].join(" ")}
            >
              Документация
            </button>
          </div>
        </div>
      </section>
      <section>
        <div className="container mb-40">
          <div className="flex gap-40 items-start">
            <PhoneSection />
          </div>
        </div>
      </section>
      <section>
        <div className="container mb-40">
          <div className="row gutter-20 text-center">
            <div className="col-6 md:col-6 lg:col-2 mb-20">
              <div className="relative p-20 shadow-7 br-36 w-full block isolate bg-background cursor-pointer transition-transform duration-300 ease-out hover:translate-y-[-5px]">
                <Image
                  src={AdvantagesPhoto1}
                  alt="Иллюстрация шестерён — генерация CSS-классов RenDit Code"
                  width={100}
                  height={100}
                  className="mx-auto"
                />
                <h3 className="mb-5">Движок</h3>
                <p className="text-gray-400">Классы под ваш интерфейс</p>
              </div>
            </div>
            <div className="col-6 md:col-6 lg:col-2 mb-20">
              <div className="relative p-20 shadow-7 br-36 w-full block isolate bg-background cursor-pointer transition-transform duration-300 ease-out hover:translate-y-[-5px]">
                <Image
                  src={AdvantagesPhoto2}
                  alt="Иллюстрация дизайн-токенов для настройки интерфейса"
                  width={100}
                  height={100}
                  className="mx-auto"
                />
                <h3 className="mt-10 mb-5">Токены</h3>
                <p className="text-gray-400">Значения из дизайн-токенов</p>
              </div>
            </div>
            <div className="col-6 md:col-6 lg:col-2 mb-20">
              <div className="relative p-20 shadow-7 br-36 w-full block isolate bg-background cursor-pointer transition-transform duration-300 ease-out hover:translate-y-[-5px]">
                <Image
                  src={AdvantagesPhoto3}
                  alt="Цветовая палитра для настройки тем интерфейса"
                  width={100}
                  height={100}
                  className="mx-auto"
                />
                <h3 className="mt-10 mb-5">Цвета</h3>
                <p className="text-gray-400">Палитра в OKLCH</p>
              </div>
            </div>
            <div className="col-6 md:col-6 lg:col-2 mb-20">
              <div className="relative p-20 shadow-7 br-36 w-full block isolate bg-background cursor-pointer transition-transform duration-300 ease-out hover:translate-y-[-5px]">
                <Image
                  src={AdvantagesPhoto4}
                  alt="Ракета — символ быстрой сборки CSS"
                  width={100}
                  height={100}
                  className="mx-auto"
                />
                <h3 className="mt-10 mb-5">Сборка</h3>
                <p className="text-gray-400">Только нужные стили</p>
              </div>
            </div>
            <div className="col-6 md:col-6 lg:col-2 mb-20">
              <div className="relative p-20 shadow-7 br-36 w-full block isolate bg-background cursor-pointer transition-transform duration-300 ease-out hover:translate-y-[-5px]">
                <Image
                  src={AdvantagesPhoto5}
                  alt="Блокнот — иллюстрация гибкой типографики"
                  width={100}
                  height={100}
                  className="mx-auto"
                />
                <h3 className="mt-10 mb-5">Типографика</h3>
                <p className="text-gray-400">Гибкая типографика</p>
              </div>
            </div>
            <div className="col-6 md:col-6 lg:col-2 mb-20">
              <div className="relative p-20 shadow-7 br-36 w-full block isolate bg-background cursor-pointer transition-transform duration-300 ease-out hover:translate-y-[-5px]">
                <Image
                  src={AdvantagesPhoto6}
                  alt="Связанные блоки — интеграция дизайн-системы"
                  width={100}
                  height={100}
                  className="mx-auto"
                />
                <h3 className="mt-10 mb-5">Интеграция</h3>
                <p className="text-gray-400">Простое подключение</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="row gutter-20">
            <div className="col-12 sm:col-6 lg:col-3 max-sm:text-center max-sm:mt-40">
              <h2 className="font-36/40 font-w-400 mb-10">
                Готовые компоненты для ваших проектов
              </h2>
              <p className="text-gray-500 mb-10">
                Примеры кнопок, полей и переключателей — настройте их под свой
                проект.
              </p>
              <button
                type="button"
                className="bg-background shadow-8 border-solid p-10 br-full transition-[scale,opacity] duration-200 ease-out hover:opacity-80 active:scale-95 "
              >
                Перейти к компонентам
              </button>
            </div>
            <div className="col-12 sm:col-6 lg:col-3">
              <div className="relative group p-20 shadow-7 br-36 w-full block isolate bg-background">
                <Spotlight />
                <div className="flex justify-between ">
                  <div>
                    <h3 className="mb-7 font-20 font-w-400">Кнопки</h3>
                    <p className="text-gray-500">
                      Гибкие кнопки для любых задач
                    </p>
                  </div>
                  <button
                    type="button"
                    className={[
                      "grid place-items-center shrink-0 size-36",
                      "bg-surface-muted/50 br-full border",
                      "transition-colors duration-200",
                      "group-hover:bg-surface-muted/70",
                    ].join(" ")}
                  >
                    <ChevronRightSVG
                      width={20}
                      height={20}
                      aria-hidden="true"
                      className="transition-colors duration-200 group-hover:fill-violet-500"
                    />
                  </button>
                </div>
                <div className="flex gap-10 mt-10">
                  <button
                    type="button"
                    className="flex-1 inline-flex items-center justify-center gap-8 h-44 px-20 br-full font-13 font-w-600 select-none transition-[background-color,border-color,color,box-shadow,translate,scale] duration-200 ease-out motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary active:scale-97 border border-secondary text-secondary bg-[linear-gradient(90deg,var(--secondary)_50%,transparent_50%)] bg-[size:210%_100%] bg-[position:100%_0] transition-[background-position,color] duration-500 ease-out hover:bg-[position:0%_0] hover:text-secondary-foreground"
                  >
                    Заливка
                  </button>
                  <button
                    type="button"
                    className="flex-1 inline-flex items-center justify-center gap-8 h-44 px-20 br-full font-13 font-w-600 select-none transition-[background-color,border-color,color,box-shadow,translate,scale] duration-200 ease-out motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary active:scale-97 liquid-glass text-foreground hover:bg-white/10"
                  >
                    Стекло
                  </button>
                </div>
              </div>
            </div>

            <div className="col-12 sm:col-6 lg:col-3">
              <div className="relative group p-20 shadow-7 br-36 w-full block isolate bg-background ">
                <Spotlight />
                <div className="flex justify-between ">
                  <div>
                    <h3 className="mb-7 font-20 font-w-400">Коды</h3>
                    <p className="text-gray-500">Ввод символов для доступа</p>
                  </div>
                  <button
                    type="button"
                    className={[
                      "grid place-items-center shrink-0 size-36",
                      "bg-surface-muted/50 br-full border",
                      "transition-colors duration-200",
                      "group-hover:bg-surface-muted/70",
                    ].join(" ")}
                  >
                    <ChevronRightSVG
                      width={20}
                      height={20}
                      aria-hidden="true"
                      className="transition-colors duration-200 group-hover:fill-violet-500"
                    />
                  </button>
                </div>
                <div className="flex gap-10 mt-10">
                  <OTPInput />
                </div>
              </div>
            </div>

            <div className="col-12 sm:col-6 lg:col-3">
              <div className="relative group p-20 shadow-7 br-36 w-full block isolate bg-background">
                <Spotlight />
                <div className="flex justify-between">
                  <div>
                    <h3 className="mb-7 font-20 font-w-400">Тема</h3>
                    <p className="text-gray-500">Смена режима в один клик</p>
                  </div>
                  <button
                    type="button"
                    className={[
                      "grid place-items-center shrink-0 size-36",
                      "bg-surface-muted/50 br-full border",
                      "transition-colors duration-200",
                      "group-hover:bg-surface-muted/70",
                    ].join(" ")}
                  >
                    <ChevronRightSVG
                      width={20}
                      height={20}
                      aria-hidden="true"
                      className="transition-colors duration-200 group-hover:fill-violet-500"
                    />
                  </button>
                </div>
                <div className="flex gap-10 mt-10">
                  <ThemeToggleComponent />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="h-1000">
          <div className="">
            <ModalTrigger
              title="Удалить файл 2?"
              subtitle="Это действие нельзя отменить"
              button="Удалить файл"
              position="center"
              phone="bottom"
              backdrop="dim"
              dim={80}
              close="slide"
              buttonClassName="h-44 px-20 br-full bg-primary text-primary-foreground font-14 font-w-600 transition hover:opacity-85 active:scale-97"
            >
              <Content1 />
            </ModalTrigger>
          </div>
        </div>
      </section>
    </main>
  );
}
