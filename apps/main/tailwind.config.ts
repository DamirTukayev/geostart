import sharedConfig from '@geostart/config-tailwind/tailwind.config';
import type { Config } from 'tailwindcss';

const config: Config = {
  ...sharedConfig,
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    '../../packages/ui-kit/src/**/*.{js,ts,jsx,tsx}',
    '../../packages/map-kit/src/**/*.{js,ts,jsx,tsx}',
  ],
};

export default config;
