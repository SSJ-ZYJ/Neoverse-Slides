<script setup lang="ts">
const pieces = [
  ['展位', '完整词'],
  ['A', '单个字母'],
  ['-', '标点'],
  ['17', '一组数字'],
]
const characterCount = pieces.reduce((count, [text]) => count + text.length, 0)
</script>

<template>
  <div class="token-split neoverse-shared-content">
    <div class="example-head">
      <span>同一段文本 · 切分示意</span>
      <span v-click="2" class="example-count">
        {{ characterCount }} 个字符 → <strong>{{ pieces.length }} 个 Token</strong>
      </span>
    </div>
    <div class="pieces">
      <div
        v-for="([text, kind], index) in pieces"
        :key="text"
        class="piece"
        :style="{ '--offset': index - (pieces.length - 1) / 2, '--index': index }"
      >
        <span v-click="1" class="piece-box" aria-hidden="true"></span>
        {{ text }}
        <span v-click="2" class="piece-kind">{{ kind }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.token-split {
  margin: 24px 0 18px;
  padding: 15px 22px 0;
  border: 1px solid var(--rule);
  border-radius: var(--neoverse-radius-md);
  background: var(--glass);
}
.example-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  color: var(--copy);
  font: 17px/1.5 var(--body);
}
.example-count strong {
  color: var(--chapter-tone);
}
.pieces {
  display: flex;
  justify-content: center;
  padding: 26px 0 62px;
}
.piece {
  position: relative;
  isolation: isolate;
  color: var(--ink);
  font: 52px/1.4 var(--mono);
}
.piece:has(.piece-box:not(.slidev-vclick-hidden)) {
  translate: calc(var(--offset) * 72px);
}
.piece-box {
  position: absolute;
  inset: 0 -20px;
  z-index: -1;
  border: 1px solid var(--highlight);
  border-radius: var(--neoverse-radius-md);
  background: var(--tint);
}
.piece-box.slidev-vclick-hidden {
  translate: 0;
}
.piece-kind {
  position: absolute;
  inset-block-start: calc(100% + 11px);
  inset-inline-start: 50%;
  transform: translateX(-50%);
  color: var(--copy);
  font: 18px/1.4 var(--body);
  white-space: nowrap;
}
@media screen and (prefers-reduced-motion: no-preference) {
  .field-steps .piece {
    transition: translate 420ms cubic-bezier(0.2, 0.75, 0.25, 1);
  }
  .field-steps .piece-kind:not(.slidev-vclick-hidden) {
    transition-delay: calc(var(--index) * 45ms);
  }
}
</style>
