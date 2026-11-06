import small from '@/assets/performance/hero-devices-480.webp.asset.json';
import medium from '@/assets/performance/hero-devices-768.webp.asset.json';
import large from '@/assets/performance/hero-devices-1280.webp.asset.json';
import full from '@/assets/performance/hero-devices-1600.webp.asset.json';

export const heroMedia = {
  src: medium.url,
  srcSet: `${small.url} 480w, ${medium.url} 768w, ${large.url} 1280w, ${full.url} 1600w`,
  sizes: '(min-width: 1280px) 522px, (min-width: 1024px) 42vw, calc(100vw - 40px)',
};