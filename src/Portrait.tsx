import { useRef, type PointerEvent } from "react";
import portrait from "./assets/usman-hero.webp";

// The clip is drawn in the original portrait's 1024 × 1536 coordinates.
export default function Portrait() {
  const art = useRef<HTMLDivElement>(null);
  function follow(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    art.current?.style.setProperty("--dx", ((event.clientX - bounds.left) / bounds.width - 0.5) * 26 + "px");
    art.current?.style.setProperty("--dy", ((event.clientY - bounds.top) / bounds.height - 0.5) * 26 + "px");
  }
  return (
    <div
      className="portrait"
      ref={art}
      onPointerMove={follow}
      onPointerLeave={() => art.current?.removeAttribute("style")}
    >
      <div className="sun" />
      <svg className="orbit" viewBox="0 0 1100 1100" aria-hidden="true">
        <g transform="rotate(-29 550 618)">
          <ellipse cx="550" cy="618" rx="632" ry="218" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <circle r="12" fill="currentColor" className="satellite" />
        </g>
      </svg>
      <svg className="portrait-photo" viewBox="0 0 1024 1100" role="img" aria-label="Usman Ali">
        <defs>
          <clipPath id="silhouette">
            <path d="M90 1100 Q61 868 114 702 Q113 692 121 678 C124 656 131 610 154 613 C210 583 320 533 380 507 Q377 495 375 490 L376 467 L371 439 L369 416 L364 397 L360 387 Q339 362 336 344 Q333 303 360 316 C353 284 342 242 347 212 Q356 159 386 136 Q425 102 466 101 Q503 91 533 101 Q561 109 595 134 Q611 145 610 163 C633 173 638 224 625 297 C653 278 667 338 633 373 Q634 381 623 384 L624 413 L627 431 L624 451 L619 465 Q613 489 606 510 L624 527 Q787 589 845 617 Q863 613 878 695 Q932 900 935 1100 Z" />
          </clipPath>
        </defs>
        <image href={portrait} width="1024" height="1536" clipPath="url(#silhouette)" />
      </svg>
      <svg className="art-stars" viewBox="0 0 1100 1100" aria-hidden="true">
        <defs>
          <path id="shine" d="M0-65 C7-19 14-8 58 0 C14 7 9 20 0 65 C-9 20-14 7-58 0 C-14-8-7-19 0-65Z" />
        </defs>
        <g transform="translate(157 282)">
          <use href="#shine" />
        </g>
        <g transform="translate(230 212) scale(.45)">
          <use href="#shine" />
        </g>
        <g transform="translate(1034 745) scale(.69)">
          <use href="#shine" />
        </g>
      </svg>
      <span aria-hidden="true" className="signature">
        Usman Ali
        <svg viewBox="0 0 200 24">
          <path
            d="M6 16Q78 -3 192 7Q87 9 51 22"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
    </div>
  );
}
