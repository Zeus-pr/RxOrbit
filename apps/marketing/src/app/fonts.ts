import localFont from 'next/font/local';

export const googleSans = localFont({
  src: '../../public/fonts/GoogleSans-Variable.ttf',
  weight: '400 700',
  style: 'normal',
  display: 'swap',
  variable: '--font-google-sans',
});
