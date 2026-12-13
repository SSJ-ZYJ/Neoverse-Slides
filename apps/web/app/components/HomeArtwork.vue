<template>
  <svg class="home-artwork" viewBox="0 0 560 384" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="home-plate-front" x2="1" y2="1">
        <stop class="home-artwork-paper" />
        <stop offset=".58" class="home-artwork-paper-tint" />
        <stop offset="1" class="home-artwork-blue" stop-opacity=".60" />
      </linearGradient>
      <linearGradient id="home-plate-back" x2="1" y2="1">
        <stop class="home-artwork-paper" stop-opacity=".96" />
        <stop offset="1" class="home-artwork-mint" stop-opacity=".34" />
      </linearGradient>
      <linearGradient id="home-plate-bevel" x2=".8" y2="1">
        <stop class="home-artwork-blue" stop-opacity=".46" />
        <stop offset="1" class="home-artwork-blue" />
      </linearGradient>
      <radialGradient id="home-plate-shadow">
        <stop class="home-artwork-blue" stop-opacity=".24" />
        <stop offset="1" class="home-artwork-blue" stop-opacity="0" />
      </radialGradient>
    </defs>

    <ellipse
      cx="310"
      cy="312"
      rx="204"
      ry="37"
      fill="url(#home-plate-shadow)"
      transform="rotate(-10 310 312)"
    />

    <g transform="translate(150 126) matrix(1 -.23 .33 .94 0 0)">
      <rect x="0" y="8" width="328" height="184" rx="19" class="home-artwork-back-bevel" />
      <rect
        width="328"
        height="184"
        rx="19"
        fill="url(#home-plate-back)"
        class="home-artwork-rim"
      />
      <path d="M253 27h39a10 10 0 0 1 10 10v28" class="home-artwork-detail" />
    </g>

    <g transform="translate(39 128) matrix(1 -.23 .33 .94 0 0)">
      <rect y="11" width="328" height="184" rx="19" fill="url(#home-plate-bevel)" />
      <rect
        width="328"
        height="184"
        rx="19"
        fill="url(#home-plate-front)"
        class="home-artwork-rim"
      />
      <rect x="27" y="31" width="182" height="122" rx="9" class="home-artwork-viewport" />
      <path
        d="M27 121l53-41a10 10 0 0 1 13 0l53 44 32-23a8 8 0 0 1 10 0l21 17v26a9 9 0 0 1-9 9H36a9 9 0 0 1-9-9z"
        class="home-artwork-viewport-fill"
      />
      <circle cx="150" cy="68" r="11" class="home-artwork-sun" />
      <rect x="227" y="31" width="74" height="55" rx="9" class="home-artwork-inset" />
      <rect x="227" y="98" width="74" height="55" rx="9" class="home-artwork-inset" />
      <path d="M242 62h18l9-10h16M242 135h11v-11h16v-10h16" class="home-artwork-detail" />
    </g>
  </svg>
</template>
