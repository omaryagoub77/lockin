import { useId } from 'react';
import { android, windowsInstaller } from '../config/downloads.js';
import SiteActionButton from './SiteActionButton.jsx';
import { DownloadIcon } from './icons.jsx';
import './PlatformActions.css';

export function WindowsIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M0 0h7.4v7.4H0zm8.6 0H16v7.4H8.6zM0 8.6h7.4V16H0zm8.6 0H16V16H8.6z" />
    </svg>
  );
}

export function WindowsAction({ size, warningId, showWarning = false }) {
  const noteId = useId();
  const warning = showWarning && windowsInstaller?.warning;

  return (
    <div className="platforms__option">
      <SiteActionButton
        className="platforms__windows"
        size={size}
        href={windowsInstaller?.href ?? '#windows'}
        download={windowsInstaller?.download}
        aria-describedby={warningId ? `${noteId} ${warningId}` : noteId}
      >
        <WindowsIcon />
        {windowsInstaller ? 'Download for Windows' : 'Explore Windows'}
      </SiteActionButton>
      <p id={noteId} className="platforms__notice">
        {windowsInstaller?.description ?? 'Windows preview'}
      </p>
      {warning && <p className="platforms__compatibility" id={warningId}>{warning}</p>}
    </div>
  );
}

export default function PlatformActions({ hero = false }) {
  const size = hero ? 'lg' : 'md';
  const noteId = useId();

  return (
    <div className="platforms">
      <div className="platforms__actions">
        <div className="platforms__option">
          <SiteActionButton
            href={android.href}
            download={android.download}
            aria-describedby={`${noteId} android-compatibility`}
            size={size}
          >
            <DownloadIcon size={17} />
            Download for Android
          </SiteActionButton>
          <p id={noteId}>{android.description}</p>
          {!hero && (
            <p id="android-compatibility" className="platforms__compatibility">
              The signing key changed. Android can’t install this debug build over the previous
              download. Uninstalling can erase local data.
            </p>
          )}
        </div>
        <WindowsAction
          size={size}
          warningId={windowsInstaller ? 'windows-compatibility' : undefined}
          showWarning={!hero}
        />
      </div>
    </div>
  );
}
