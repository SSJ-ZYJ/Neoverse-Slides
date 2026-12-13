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
      <div class="label">{{ name }}</div>
      <div class="diagram" aria-hidden="true">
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
          <text x="151" y="47">?</text>
        </svg>
        <svg v-else viewBox="0 0 180 108">
          <g
            v-for="(piece, j) in pieces"
            :key="piece"
            :transform="`translate(${j * 45 + 3} 0)`"
            :style="{ '--index': j }"
          >
            <template v-if="i === 0">
              <rect y="9" width="39" height="34" rx="6" />
              <text x="19.5" y="32">{{ piece }}</text>
              <path d="M20 48v13m-4-4 4 4 4-4" />
              <text x="19.5" y="88" class="id">ID</text>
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
      <div>{{ detail }}</div>
    </div>
  </div>
</template>

<style scoped>
.pipeline {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 36px;
  margin: 26px 0 22px;
  font: 18px/1.5 var(--body);
  color: var(--copy);
}
.label {
  font: 17px/1.5 var(--mono);
  color: var(--chapter-tone);
}
.diagram {
  position: relative;
  margin: 9px 0;
  color: var(--chapter-tone);
  background: linear-gradient(90deg, transparent, var(--tint), transparent);
}
.station + .station .diagram::before {
  content: '⟶';
  position: absolute;
  top: 50%;
  left: -36px;
  width: 36px;
  text-align: center;
  translate: 0 -50%;
  font: 24px/1 var(--display);
}
svg {
  display: block;
  margin: auto;
  width: 180px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
}
rect {
  fill: var(--tint);
  stroke: var(--highlight);
}
.cell {
  fill: currentColor;
}
text {
  fill: var(--ink);
  text-anchor: middle;
  stroke: none;
  font: 17px var(--mono);
}
.id {
  fill: currentColor;
}
.next {
  stroke: currentColor;
  stroke-dasharray: 4 3;
}
strong {
  display: block;
  margin-bottom: 8px;
  color: var(--ink);
  font: 550 21px/1.5 var(--display);
}
@media screen and (prefers-reduced-motion: no-preference) {
  .field-steps .station:not(.slidev-vclick-hidden) :is(g, .id) {
    animation: assemble 420ms ease-out backwards;
    animation-delay: calc(var(--index) * 70ms);
  }
  .field-steps .station:first-child .id {
    animation-delay: calc(300ms + var(--index) * 70ms);
  }
  .field-steps .station:not(.slidev-vclick-hidden) .return {
    stroke-dasharray: 1;
    animation: loop 800ms 200ms ease-in-out backwards;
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
