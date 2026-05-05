export function SpeakerIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="white" className={className}>
      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
    </svg>
  );
}

export function SpeakerMutedIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="white" className={className}>
      <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
    </svg>
  );
}

export function ArrowCircleIcon({ className }: { className?: string }) {
  return (
    <svg id="Layer_1" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 90 90" className={className}>
      <defs>
        <style>{`.st0{fill:#231f20}.st1{fill:#ededed}`}</style>
      </defs>
      <circle className="st1" cx="45" cy="45" r="45" />
      <path className="st0" d="M32.6,43.6c.2,0,.4.1.5.2l10.9,10.9V25.4c0-.4.3-.7.7-.7s.7.3.7.7v29.3l10.9-10.9c.3-.3.7-.3,1,0,.3.3.3.7,0,1l-12.1,12.1c-.3.3-.7.3-1,0l-12.1-12.1c-.3-.3-.3-.7,0-1,.1-.1.3-.2.5-.2Z" />
    </svg>
  );
}
