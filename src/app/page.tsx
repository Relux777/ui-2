
import Link from "next/link";
import Image from 'next/image'
import { ModalTrigger } from "@/components/ui/Modal/trigger";
import { Content1 } from "@/components/ui/Modal/content/content_1";

import ChevronRightSVG from '@/assets/svg/chevron-right.svg';
import RewindSVG from '@/assets/svg/filled/rewind.svg';
import PauseSVG from '@/assets/svg/filled/pause.svg';
import FastForwardSVG from '@/assets/svg/filled/fast-forward.svg';
import WifiSVG from '@/assets/svg/filled/wifi.svg';
import BatterySVG from '@/assets/svg/filled/battery.svg';

import { Spotlight } from "@/components/ui/Spotlight"; 
import { ThemeToggleComponent } from "@/components/ui/ThemeToggle";

import AdvantagesPhoto1  from '@/assets/img/engine_icon.png';
import AdvantagesPhoto2  from '@/assets/img/token_icons.png';
import AdvantagesPhoto3  from '@/assets/img/colors_icon.png';
import AdvantagesPhoto4  from '@/assets/img/optimization_icon.png';
import AdvantagesPhoto5  from '@/assets/img/typography_icon.png';
import AdvantagesPhoto6  from '@/assets/img/Integration_icon.png';

import OTPInput from "@/components/ui/OTPinput";


export default function Home() {

  return (
    <main>
      <section className="max-sm:min-h-[calc(100dvh_-_60px)] max-sm:flex max-sm:items-center max-sm:pb-80">
        <div className="container text-center">
              <div className={[
                'sticky',
                'flex justify-center place-items-center',
                'top-15 z-30 br-36 font-12 h-24 px-10 gap-7',
                'shadow-glass backdrop-blur-4',
                'm-auto w-fit',

                'max-sm:relative',
                'max-sm:z-10',
                'max-sm:bg-background/50'
              ].join(' ')}>
              <span className="w-5 h-5 bg-violet-500 br-full"></span>
              <span>RenDit UI — свой движок классов</span>
            </div>
            <h1 className="font-42/50 font-w-400 my-20">Создавайте веб интерфейсы <br />
            <span className="text-violet-500">которыми вы будете гордиться</span></h1>
            <p className="text-gray-500">RenDit UI это Мощный SCSS-движок, продуманная система токенов и готовые React-компоненты для ваших самых амбициозных проектов.</p>
            <div className="flex justify-center gap-10 my-20">

              <button type="button" className={[
                'h-40 px-15 shadow-3 br-full bg-violet-500 text-white',

                'transition-[opacity,scale]',
                'duration-200 ease-out',

                'hover:opacity-85 active:scale-95',
              ].join(' ')}>Начать работу</button>

              <button type="button" className={[
                'h-40 px-15 shadow-3 br-full backdrop-blur-4',

                'transition-[background,scale]',
                'duration-200 ease-out',

                'hover:bg-surface-muted/50 active:scale-95'
              ].join(' ')}
               >Документация</button>
            </div>
        </div>
      </section>
      <section>
        <div className="container mb-40">
          <div className="flex justify-center">
            <div>1</div>
            <div className={[
                'relative isolate',
                'h-900 w-432 br-72 p-4',
                'bg-gradient-dark',
                'border-3',
              ].join(' ')}>
                <div className={[
                  'relative',
                  'h-full br-66 overflow-y-auto scrollbar-none',
                  'bg-background',
                  ].join(' ')}>

                  <header className={[
                    'relative isolate sticky z-30',
                    'top-[calc(10px+env(safe-area-inset-top))]',
                    'flex justify-between items-center',
                    'h-34 px-50',

                    // Локальное свечение внутри iPhone
                    'before:absolute before:inset-x-0 before:top-0',
                    'before:h-90 before:-z-1',
                    'before:pointer-events-none',
                    'before:bg-[linear-gradient(to_bottom,var(--background)_0%,color-mix(in_oklab,var(--background)_60%,transparent)_50%,transparent_100%)]',
                    'before:opacity-100',
                  ].join(' ')}>
                    
                    <b>20:50</b>
                    <div className={[
                          'absolute left-1/2 -translate-x-1/2 top-0',
                          'p-7 gap-20 w-80 shadow-1 backdrop-blur-7 z-30',
                          'br-full group',
                          'hover:w-3/4 hover:br-36 hover:px-15',
                          'active:w-3/4 active:br-36 active:px-15',  
                          'transition-[width] duration-300 ease-out',

                          'group-hover:br-0', 
                          'group-active:br-0'
                        ].join(' ')}
                      >
                      <div className={[
                          'flex items-center gap-10',
                          'transition-[padding] duration-300 ease-out',
                          'motion-reduce:transition-none',
                          'group-hover:pt-20',
                          'group-active:pt-20'
                        ].join(' ')}>
                        <div  className={[
                          'bg-gradient-brand size-20 br-36 shrink-0',
                          'transition-[width, height, border-radius] duration-300 ease-out',
                          'motion-reduce:transition-none',
                          
                          'group-hover:size-40 group-hover:br-16', 
                          'group-active:size-40 group-active:br-16'
                        ].join(' ')} />

                        <div className={[
                          'w-0 min-w-0 h-0 shrink-0 overflow-hidden whitespace-nowrap opacity-0',
                          'transition-[width,opacity, height] duration-300 ease-out',
                          'motion-reduce:transition-none',

                          'group-hover:w-190 group-hover:opacity-100 group-hover:h-36',
                          'group-active:w-190 group-active:opacity-100 group-active:h-36'
                          
                          
                        ].join(' ')}>
                            <h4 className="font-w-400 leading-20">
                              Курс на звёзды
                            </h4>
                            <p className="text-gray-400 font-12">
                              Твой путь в бескрайний космос
                            </p>
                        </div>
                      </div>

                      
                      <div className={[
                        'w-0 min-w-0 h-0 shrink-0 overflow-hidden whitespace-nowrap opacity-0',
                        'flex items-center gap-10 w-full select-none',
                        'transition-[width,opacity, height] duration-300 ease-out',
                        'motion-reduce:transition-none',

                        'group-hover:w-full group-hover:opacity-100 group-hover:h-30', 
                        'group-active:w-full group-active:opacity-100 group-active:h-30'
                        ].join(' ')}>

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

                      <div className={[
                        'w-0 min-w-0 h-0 shrink-0 overflow-hidden whitespace-nowrap opacity-0',
                        'flex items-center justify-center gap-2 w-full select-none',
                        'transition-[width,opacity, height] duration-300 ease-out',
                        'motion-reduce:transition-none',

                        'group-hover:w-full group-hover:opacity-100 group-hover:h-40', 
                        'group-active:w-full group-active:opacity-100 group-active:h-40'
                        ].join(' ')}>

                        <button type="button" className="p-5 transition hover:bg-foreground/7 active:bg-foreground/10 active:scale-90 motion-reduce:transition-none br-full">
                          <RewindSVG
                            width={30}
                            height={30}
                            aria-hidden="true"
                            className="fill-foreground "
                          />
                        </button>
                         <button type="button" className="p-5 transition hover:bg-foreground/7 active:bg-foreground/10 active:scale-90 motion-reduce:transition-none br-full">
                          <PauseSVG
                            width={30}
                            height={30}
                            aria-hidden="true"
                            className=" fill-foreground "
                          />
                        </button>
                         <button type="button" className="p-5 transition hover:bg-foreground/7 active:bg-foreground/10 active:scale-90 motion-reduce:transition-none br-full">
                          <FastForwardSVG
                            width={30}
                            height={30}
                            aria-hidden="true"
                            className=" fill-foreground "
                          />
                        </button>

                      </div>


                      <div className="absolute left-1/2 top-10 flex items-center gap-10">
                        <div className="w-5 h-5 bg-green-500 shadow-[0_0_5px_rgba(34,197,94,1),0_0_15px_rgba(34,197,94,0.6)] br-full" />

                        <div className="relative bg-[#020202] size-15 br-full shadow-[inset_1px_1px_2px_rgba(255,255,255,0.05)]">
                          <div className="absolute top-2 left-2 size-4 br-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15)_0%,transparent_70%)]" />
                          <div className="absolute top-7 left-7 size-10 br-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15)_0%,transparent_50%)]" />
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-7">
                      <WifiSVG
                        width={18}
                        height={18}
                        aria-hidden="true"
                        className=" fill-foreground "
                      />
                      <BatterySVG
                        width={18}
                        height={18}
                        aria-hidden="true"
                        className=" fill-foreground "
                      />   
                    </div>
                  </header>

                  <div className="p-20 h-900">
                    контент
                  </div>

                </div>
              </div>
            <div>3</div>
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
                    alt="фото"
                    width={100} 
                    height={100}
                    className="mx-auto"
                  />
                  <h3 className="mb-5">Движок</h3>
                  <p className="text-gray-400">Стили для каждого</p>
                </div>
              </div>
              <div className="col-6 md:col-6 lg:col-2 mb-20">
                <div className="relative p-20 shadow-7 br-36 w-full block isolate bg-background cursor-pointer transition-transform duration-300 ease-out hover:translate-y-[-5px]">
                  <Image
                    src={AdvantagesPhoto2}
                    alt="фото"
                    width={100} 
                    height={100}
                    className="mx-auto"
                  />
                  <h3 className="mt-10 mb-5">Токены</h3>
                  <p className="text-gray-400">Темы адаптируются</p>
                </div>
              </div>
              <div className="col-6 md:col-6 lg:col-2 mb-20">
                <div className="relative p-20 shadow-7 br-36 w-full block isolate bg-background cursor-pointer transition-transform duration-300 ease-out hover:translate-y-[-5px]">
                  <Image
                    src={AdvantagesPhoto3}
                    alt="фото"
                    width={100} 
                    height={100}
                    className="mx-auto"
                  />
                  <h3 className="mt-10 mb-5">Цвета</h3>
                  <p className="text-gray-400">Цвета OKLCH</p>
                </div>
              </div>
              <div className="col-6 md:col-6 lg:col-2 mb-20">
                <div className="relative p-20 shadow-7 br-36 w-full block isolate bg-background cursor-pointer transition-transform duration-300 ease-out hover:translate-y-[-5px]">
                  <Image
                    src={AdvantagesPhoto4}
                    alt="фото"
                    width={100} 
                    height={100}
                    className="mx-auto"
                  />
                  <h3 className="mt-10 mb-5">Сборка</h3>
                  <p className="text-gray-400">Чистый конечный CSS</p>
                </div>
              </div>
              <div className="col-6 md:col-6 lg:col-2 mb-20">
                <div className="relative p-20 shadow-7 br-36 w-full block isolate bg-background cursor-pointer transition-transform duration-300 ease-out hover:translate-y-[-5px]">
                  <Image
                    src={AdvantagesPhoto5}
                    alt="фото"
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
                    alt="фото"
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
                <h2 className="font-36/40 font-w-400 mb-10">Готовые компоненты для ваших проектов</h2>
                <p className="text-gray-500 mb-10">Красивые, доступные и гибкие компоненты для создания современных интерфейсов.</p>
                <button type="button" className="bg-background shadow-8 border-solid p-10 br-full transition-[scale, opacity] duration-200 ease-out hover:opacity-80 active:scale-95 ">Перейти к компонентам</button>
              </div>
              <div className="col-12 sm:col-6 lg:col-3">
                <Link href='/' className="relative group p-20 shadow-7 br-36 w-full block isolate bg-background">
                <Spotlight />
                  <div className="flex justify-between ">
                    <div>
                      <h3 className="mb-7 font-20 font-w-400">Кнопки</h3>
                      <p className="text-gray-500">Гибкие кнопки для любых задач</p>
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
                      <button type="button" className="flex-1 inline-flex items-center justify-center gap-8 h-44 px-20 br-full font-13 font-w-600 select-none transition-[background-color,border-color,color,box-shadow,translate,scale] duration-200 ease-out motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary active:scale-97 border border-secondary text-secondary bg-[linear-gradient(90deg,var(--secondary)_50%,transparent_50%)] bg-[size:210%_100%] bg-[position:100%_0] transition-[background-position,color] duration-500 ease-out hover:bg-[position:0%_0] hover:text-secondary-foreground">Заливка</button>
                      <button type="button" className="flex-1 inline-flex items-center justify-center gap-8 h-44 px-20 br-full font-13 font-w-600 select-none transition-[background-color,border-color,color,box-shadow,translate,scale] duration-200 ease-out motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary active:scale-97 liquid-glass text-foreground hover:bg-white/10">Стекло</button>
                  </div>
                </Link>
              </div>
              
              <div className="col-12 sm:col-6 lg:col-3">
                <Link href='/' className="relative group p-20 shadow-7 br-36 w-full block isolate bg-background ">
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
                </Link>
              </div>

              <div className="col-12 sm:col-6 lg:col-3">
                <Link href='/' className="relative group p-20 shadow-7 br-36 w-full block isolate bg-background">
                <Spotlight />
                  <div className="flex justify-between">
                    <div>
                      <h3 className="mb-7 font-20 font-w-400">Тема</h3>
                      <p className="text-gray-500">
                        Смена режима в один клик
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
                    <ThemeToggleComponent />
                  </div>
                </Link>
              </div>
              
            </div>
        </div>
      </section>

      <section>
        <div className="h-1000">
          <div className=''>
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

