import localFont from 'next/font/local'

export const aeonikPro = localFont({
  src: [
    {
      path: '../fonts/AeonikPro-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/AeonikPro-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../fonts/AeonikPro-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-aeonik-pro',
  display: 'swap',
  preload: false,
})
