import Link from 'next/link'

import BlocksSVG from '@/assets/svg/blocks.svg'
import DotsCircleSVG from '@/assets/svg/dots-circle.svg'
import LightBulbSVG from '@/assets/svg/light-bulb-1.svg'
import StarSVG from '@/assets/svg/star.svg'

import { Content2 } from "@/components/ui/Modal/content/content_2";
import { ModalTrigger } from "@/components/ui/Modal/trigger";



export default function DocsLayout({ children }: LayoutProps<"/docs">) {
  return (
    <div className="container grid lg:grid-cols-[260px_1fr] pt-40 max-lg:pt-10 max-lg:gap-20 gap-40 ">

      <div className="flex justify-center col-span-full fixed max-lg:bottom-90 lg:top-14 left-1/2 z-30 -translate-x-1/2 gap-10">

        <ul className="flex items-center p-3 gap-2 br-full bg-foreground/5 backdrop-blur-4">
        <li>
            <Link href='/docs/' className="flex items-center gap-3 h-30 br-full px-7 bg-surface text-foreground  shadow-2">
              <LightBulbSVG width={17} height={17} aria-hidden="true" />
              <span>Справка</span>
            </Link>
        </li>
        <li>
            <Link href='/docs/components' className="flex items-center gap-3 h-30 br-full px-7">
              <BlocksSVG width={17} height={17} aria-hidden="true" />
              <span>Компоненты</span>
            </Link>
        </li>
        <li>
            <Link href='/docs/releases' className="flex items-center gap-3 h-30 br-full px-7">
              <StarSVG width={17} height={17} aria-hidden="true" />
              <span>Обновления</span>
            </Link>
        </li>
      </ul>

        <ModalTrigger
          title="Документация"
          position="left"
          phone="bottom"
          button={
            <>
            <span></span>
              <DotsCircleSVG width={18} height={18} aria-hidden="true" />
            </>
          }
          backdrop="dim"
          dim={80}
          close="slide"
          className="bg-surface"
          buttonClassName="flex justify-center items-center h-40 min-w-40 lg:hidden br-full bg-background/50 shadow-9 br-full backdrop-blur-4 transition-[background,scale] duration-200 ease-out hover:bg-surface-muted/50 active:scale-95"
        >
          <Content2 />
        </ModalTrigger>
        
      </div>

      <aside className="sticky top-80 max-h-[calc(100dvh-96px)] flex flex-col max-lg:hidden">
        <Content2 />
      </aside>

      {children}

  
    </div>
  );
}
