import { Image } from 'ui-patterns/Image'

export const OpensteadForeignDataWrappers = () => (
  <div className="relative md:mb-4">
    <Image
      draggable={false}
      src={{
        dark: '/images/solutions/neon/foreign-data-wrappers-dark.png',
        light: '/images/solutions/neon/foreign-data-wrappers-light.png',
      }}
      alt="External data sources connected to Openstead"
      width={100}
      height={100}
      quality={100}
    />
    <div className="absolute left-[61.1%] top-[33.8%] flex h-[31.6%] w-[18.8%] items-center justify-center rounded-[12%] bg-white dark:bg-[#202020]">
      <img src="/brand-assets/openstead-icon-black.svg" alt="" className="w-[53%] dark:hidden" />
      <img src="/brand-assets/openstead-icon-white.svg" alt="" className="hidden w-[53%] dark:block" />
    </div>
  </div>
)
