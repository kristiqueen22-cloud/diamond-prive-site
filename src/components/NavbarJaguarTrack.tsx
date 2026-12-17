export function NavbarJaguarTrack() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-9 w-full select-none overflow-hidden sm:h-11"
    >
      {/* Delicate diamond tennis-bracelet runway along the bottom edge of the header */}
      <div className="tennis-bracelet-rail absolute inset-x-0 bottom-0 h-[4px]">
        <span className="tennis-rail-sheen" />
      </div>

      {/* Prowling photorealistic jaguar wearing diamond tennis choker & ankle bracelet */}
      <div
        data-testid="navbar-jaguar"
        className="jaguar-prowl-runner absolute bottom-[2px] left-0 h-[36px] w-[72px] sm:h-[44px] sm:w-[88px]"
      >
        {/* Subtle paw-line specular glow on the diamond rail */}
        <span className="jaguar-ground-glow absolute bottom-0 left-[14%] right-[12%] h-[3px] rounded-full" />

        <div className="relative h-full w-full overflow-hidden">
          <img
            src="./images/jaguar-walk-sprite.webp"
            alt=""
            loading="eager"
            decoding="async"
            className="jaguar-sprite-img block h-full w-[600%] max-w-none shrink-0"
          />
        </div>

        {/* 4-ray diamond sparkles synced to the tennis necklace & front-paw tennis bracelet */}
        <svg
          className="jaguar-jewel-glint jaguar-jewel-glint-1 absolute left-[71%] top-[24%] h-3.5 w-3.5 sm:h-4 sm:w-4"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8L12 0Z"
            fill="currentColor"
          />
        </svg>
        <svg
          className="jaguar-jewel-glint jaguar-jewel-glint-2 absolute left-[62%] top-[74%] h-3 w-3 sm:h-3.5 sm:w-3.5"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8L12 0Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </div>
  );
}
