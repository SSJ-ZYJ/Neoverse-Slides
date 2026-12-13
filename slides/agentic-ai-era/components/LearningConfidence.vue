<script setup lang="ts">
import { useId } from 'vue'

const shade = useId()
const curve = 'M84 279C110 269 128 72 196 72S278 254 370 254 491 164 559 131 679 103 728 103'
</script>

<template>
  <svg
    class="learning-confidence neoverse-shared-content"
    viewBox="0 0 780 354"
    role="img"
    aria-label="达克效应的流行示意：横轴为知识与经验，纵轴为自信程度。曲线先升至峰顶，再落入低谷，随后逐渐回升，不代表实测数据。"
  >
    <defs>
      <linearGradient :id="shade" x1="0%" x2="0%" y1="0%" y2="100%">
        <stop offset="0%" stop-opacity="0.22" />
        <stop offset="100%" stop-opacity="0.025" />
      </linearGradient>
    </defs>
    <path class="guides" d="M68 110H736M68 175H736M68 240H736" />
    <path :d="`${curve}V313H84Z`" :fill="`url(#${shade})`" />
    <path class="axes" d="M68 50v263h674M62 57l6-7 6 7m660 250 8 6-8 6" />
    <path class="curve" :d="curve" />
    <g class="markers">
      <circle cx="196" cy="72" r="5" />
      <circle cx="370" cy="254" r="5" />
    </g>
    <g class="notes">
      <text x="68" y="32">自信程度</text>
      <text x="742" y="340" text-anchor="end">知识与经验</text>
      <text x="742" y="32" text-anchor="end">达克效应 · 流行示意</text>
      <text x="124" y="292">初学</text>
    </g>
    <g class="stages">
      <text x="196" y="49" text-anchor="middle">愚昧之巅</text>
      <text x="370" y="289" text-anchor="middle">绝望之谷</text>
      <text x="543" y="198">开悟坡</text>
      <text x="728" y="80" text-anchor="end">逐步积累</text>
    </g>
  </svg>
</template>

<style scoped>
.learning-confidence {
  display: block;
  width: min(100%, 780px);
  margin: 18px auto 0;
}
.guides,
.axes,
.curve {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.guides {
  stroke: var(--rule);
}
.axes {
  stroke: var(--copy);
  stroke-width: 1.5;
}
.curve,
.markers {
  stroke: var(--chapter-tone);
  stroke-width: 3;
}
.markers {
  fill: var(--sheet);
}
stop {
  stop-color: var(--chapter-tone);
}
.notes {
  fill: var(--copy);
  font: 17px / 1 var(--body);
}
.stages {
  fill: var(--ink);
  font: 550 22px / 1.25 var(--display);
}
</style>
