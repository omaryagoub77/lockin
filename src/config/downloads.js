import apk from '../assets/apk/lockin.apk';

export const android = {
  href: apk,
  download: 'lockin.apk',
  description: 'Android 1.0.0 · Overlay debug build',
};

export const windowsInstaller = __WINDOWS_FILE__
  ? {
      href: import.meta.env.BASE_URL + 'downloads/' + __WINDOWS_FILE__,
      download: __WINDOWS_FILE__,
      description: 'Unsigned preview · x64 · 0.12.2',
      warning: 'Windows may warn you or block installation because the publisher is unverified.',
    }
  : null;

export const platforms = windowsInstaller
  ? 'Android · Windows unsigned preview'
  : 'Android · Windows preview';
