/**
 * Organic Sunset Cloud-Wave Sweep Layer for Primary Red Buttons (.btn-nadika-primary)
 * Drifts smoothly left -> right on hover so a billowing golden cloud edge washes
 * brick red (#A83226) into warm sunset amber (#D98A42 -> #E5A052).
 */
export function CloudSweepLayer() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]"
    >
      {/* Leading translucent sunset mist cloud edge */}
      <svg
        viewBox="0 0 240 80"
        preserveAspectRatio="none"
        className="cloud-sweep-mist absolute -inset-y-2 left-0 h-[calc(100%+16px)] w-[135%]"
      >
        <path
          d="M0,0 L184,0 C198,6 208,16 202,26 C214,31 224,41 218,52 C226,60 222,72 204,80 L0,80 Z"
          fill="#F5C582"
          fillOpacity="0.45"
        />
      </svg>

      {/* Main billowing golden-amber cloud fill */}
      <svg
        viewBox="0 0 240 80"
        preserveAspectRatio="none"
        className="cloud-sweep-main absolute -inset-y-2 left-0 h-[calc(100%+16px)] w-[135%]"
      >
        <defs>
          <linearGradient id="nadikaCloudBtnFill" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D98A42" />
            <stop offset="72%" stopColor="#E5A052" />
            <stop offset="100%" stopColor="#F0B56B" />
          </linearGradient>
        </defs>
        <path
          d="M0,0 L196,0 C210,8 216,18 208,29 C220,35 228,45 218,56 C225,65 218,74 202,80 L0,80 Z"
          fill="url(#nadikaCloudBtnFill)"
        />
      </svg>
    </span>
  );
};
