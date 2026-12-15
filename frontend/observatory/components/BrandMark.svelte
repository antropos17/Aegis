<svg
  class="brand-mark"
  viewBox="0 0 32 34"
  width="32"
  height="34"
  aria-hidden="true"
  focusable="false"
>
  <path
    fill="currentColor"
    d="M16 1 30 6v8c0 3.4-1 6.3-3 9L18.1 6.7h-4.2L5 23c-2-2.7-3-5.6-3-9V6Z"
  />
  <path class="facet" d="M2 6 16 1v5.7h-2.1L5 23c-2-2.7-3-5.6-3-9Z" />
  <path fill="currentColor" d="m16 12.1 3.3 6.1h-6.6Z" />
  <path class="base" d="M10.8 21.8h10.4l2.5 4.5L16 33l-7.7-6.7Z" />
</svg>

<style>
  .brand-mark {
    display: block;
    flex: none;
    width: 30px;
    height: 32px;
  }
  .facet {
    fill: color-mix(in srgb, currentColor 74%, var(--ink));
  }
  .base {
    fill: currentColor;
  }
  :global(.brand:is(:hover, :focus-visible)) .base {
    fill: var(--green);
  }
  @media (prefers-reduced-motion: no-preference) {
    .base {
      transition: fill 160ms ease;
    }
    :global(.brand:is(:hover, :focus-visible)) .facet {
      animation: glint 390ms ease-out;
    }
  }
  @keyframes glint {
    45% {
      fill: var(--ink);
    }
  }
</style>
