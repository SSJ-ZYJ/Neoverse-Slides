<script setup lang="ts">
const steps = [
  ['Tokenization', '分词', '分词器把文本切成片段，给每个片段一个 ID。'],
  ['Embedding', '嵌入', '查嵌入表，把每个 ID 映射成一个向量。'],
  ['Prefill', '预填充', '集中处理整份输入，缓存各位置的键和值（KV Cache）。'],
  ['Decoding', '解码', '选出下一枚 Token，接回序列，再预测下一枚。'],
]
const pieces = ['展位', 'A', '-', '17']
</script>

<template>
  <div class="pipeline neoverse-shared-content">
    <div
      v-for="([name, title, detail], i) in steps"
      :key="name"
      v-click="i || '+0'"
      class="station"
    >
      <div class="diagram" aria-hidden="true">
        <svg v-if="i" class="link" viewBox="0 0 30 18">
          <path d="M1 9h27m-7-7 7 7-7 7" pathLength="1" />
        </svg>
        <svg v-if="i === 3" viewBox="0 0 180 108">
          <path
            class="return"
            pathLength="1"
            d="M151 70v5q0 19-19 19H54q-19 0-19-19v-4m-6 6 6-7 6 7"
          />
          <rect v-for="x in [16, 61]" :key="x" :x="x" y="19" width="38" height="42" rx="6" />
          <text x="35" y="47">…</text>
          <text x="80" y="47">A</text>
          <path d="M107 40h16m-6-6 6 6-6 6" />
          <rect x="132" y="19" width="38" height="42" rx="6" class="next" />
          <text x="151" y="47" class="query">?</text>
        </svg>
        <svg v-else viewBox="0 0 180 108">
          <g
            v-for="(piece, j) in pieces"
            :key="piece"
            :transform="`translate(${j * 45 + 3} 0)`"
            :style="{ '--index': j }"
          >
            <template v-if="i === 0">
              <rect y="9" width="39" height="36" rx="6" />
              <text x="19.5" y="33">{{ piece }}</text>
              <path d="M20 51v13m-4-4 4 4 4-4" />
              <text x="19.5" y="91" class="id">ID</text>
            </template>
            <template v-else-if="i === 1">
              <rect
                v-for="k in 6"
                :key="k"
                class="cell"
                x="4"
                :y="k * 15 - 7"
                width="30"
                height="11"
                rx="2"
                :opacity="0.23 + ((j * 2 + k * 3) % 7) * 0.12"
              />
            </template>
            <template v-else>
              <rect y="10" width="39" height="40" rx="5" />
              <text x="19.5" y="37">K</text>
              <rect y="58" width="39" height="40" rx="5" />
              <text x="19.5" y="85">V</text>
            </template>
          </g>
        </svg>
      </div>
      <strong>{{ title }}</strong>
      <div class="label">{{ name }}</div>
      <div class="detail">{{ detail }}</div>
    </div>
  </div>
</template>

<style scoped>
.pipeline {
  --gap: 32px;
  --shift: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--gap);
  margin: 12px 0 18px;
  text-align: center;
  font: 18px/1.5 var(--body);
  color: var(--copy);
}
/* Center only the revealed stages, keeping the final column widths throughout. */
.pipeline:has(.station:nth-child(4).slidev-vclick-hidden) {
  --shift: 0.5;
}
.pipeline:has(.station:nth-child(3).slidev-vclick-hidden) {
  --shift: 1;
}
.pipeline:has(.station:nth-child(2).slidev-vclick-hidden) {
  --shift: 1.5;
}
.station:not(.slidev-vclick-hidden) {
  transform: translateX(calc((100% + var(--gap)) * var(--shift)));
}
.station:not(.slidev-vclick-hidden) + .station.slidev-vclick-hidden {
  transform: translateX(calc((100% + var(--gap)) * (var(--shift) - 0.5)));
}
.station {
  --signal: color-mix(in srgb, var(--chapter-tone) 64%, var(--copy));
  --title: var(--ink);
}
.station:has(+ .slidev-vclick-hidden),
.station:last-child {
  --signal: var(--chapter-tone);
  --title: var(--chapter-tone);
  --focus: 1;
}
.diagram {
  position: relative;
  isolation: isolate;
  margin-bottom: 14px;
  color: var(--signal);
}
.diagram::before {
  content: '';
  position: absolute;
  inset: -18px -16px;
  z-index: -1;
  opacity: var(--focus, 0);
  background: radial-gradient(ellipse, var(--highlight), transparent 70%);
}
svg {
  display: block;
  width: 100%;
  max-width: 200px;
  margin: auto;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.6;
}
.link {
  position: absolute;
  top: 50%;
  right: 100%;
  translate: 0 -50%;
  width: var(--gap);
}
rect {
  fill: var(--tint);
  stroke: color-mix(in srgb, currentColor 44%, var(--rule));
  stroke-width: 1;
}
.cell {
  fill: currentColor;
  stroke: none;
}
text {
  fill: var(--ink);
  text-anchor: middle;
  stroke: none;
  font: 700 17px var(--body);
}
.id,
.query {
  fill: currentColor;
  font-family: var(--mono);
}
.next {
  fill: var(--highlight);
  stroke: currentColor;
  stroke-dasharray: 4 3;
}
strong {
  display: block;
  color: var(--title);
  font: 24px/1.3 var(--display);
}
.label {
  margin: 2px 0 10px;
  font: 17px/1.35 var(--mono);
}
.detail {
  text-wrap: balance;
}
@media screen and (prefers-reduced-motion: no-preference) {
  .slidev-page-active .field-steps .diagram::before {
    transition: opacity 400ms var(--settle);
  }
  .slidev-page-active .field-steps .station:not(.slidev-vclick-hidden) {
    transition:
      transform 520ms var(--settle),
      opacity 360ms var(--settle) 160ms;
  }
  .slidev-page-active .field-steps .station:not(.slidev-vclick-hidden) :is(g, .id) {
    animation: assemble 400ms var(--settle) backwards;
    animation-delay: calc(150ms + var(--index) * 60ms);
  }
  .slidev-page-active .field-steps .station:first-child .id {
    animation-delay: calc(340ms + var(--index) * 60ms);
  }
  .slidev-page-active .field-steps .station:not(.slidev-vclick-hidden) :is(.return, .link path) {
    stroke-dasharray: 1;
    animation: loop 540ms 180ms var(--settle) backwards;
  }
}
@keyframes assemble {
  from {
    opacity: 0;
    translate: 0 -14px;
  }
}
@keyframes loop {
  from {
    stroke-dashoffset: 1;
  }
}
</style>
