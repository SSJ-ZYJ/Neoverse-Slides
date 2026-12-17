<script setup lang="ts">
import { useNav } from '@slidev/client'
import { showOverview } from '@slidev/client/state/storage.ts'
import { computed } from 'vue'

const props = defineProps<{ step: number }>()
const { isPlaying, isPresenter, isPrintMode, isPrintWithClicks } = useNav()
// Illustrative probabilities in hundredths. Unlisted tokens account for the remainder.
const rounds = [
  {
    prefix: '外面下雨了，Litia 拿起了',
    sample: '雨伞',
    candidates: [
      ['雨伞', 44],
      ['手机', 21],
      ['钥匙', 18],
      ['书', 5],
    ],
  },
  {
    prefix: '电话响了，Litia 拿起了',
    sample: '手机',
    candidates: [
      ['手机', 52],
      ['钥匙', 21],
      ['书', 11],
      ['雨伞', 6],
    ],
  },
  {
    prefix: '失物招领地图，A',
    sample: '-',
    candidates: [
      ['-', 46],
      ['1', 24],
      ['空格', 15],
      ['，', 7],
    ],
  },
  {
    prefix: '失物招领地图，A-',
    sample: '17',
    candidates: [
      ['17', 48],
      ['1', 26],
      ['7', 14],
      ['空格', 6],
    ],
  },
] as const
// Progress within a round: distribution, sampled ID, model sequence, streamed text.
const cues = [
  { round: 0, progress: 0, caption: '外面下雨了。哪个候选最可能接在「Litia 拿起了」后面？' },
  { round: 0, progress: 3, caption: '这一轮采样选中了「雨伞」，把它接到前缀后面。' },
  { round: 1, progress: 0, caption: '把开头换成「电话响了」。候选不变，概率重新分配。' },
  { round: 1, progress: 3, caption: '这次选中了「手机」。变的是上下文，模型参数没有改变。' },
  { round: 2, progress: 0, caption: '回到作品目录：前缀停在 A，下一小块可能是什么？' },
  { round: 2, progress: 1, caption: '从候选分布采样：这一轮选中了横杠对应的 Token ID。' },
  { round: 2, progress: 2, caption: '把这个 ID 接回序列，下一轮预测的前缀变成 A-。' },
  { round: 2, progress: 3, caption: '服务把 ID 还原成文字，通过流式响应送到屏幕。' },
  {
    round: 3,
    progress: 3,
    caption: '带着 A- 再预测，这次选中 17。流式片段和 Token 不必一一对应。',
  },
] as const
const cue = computed(() => {
  const summary = isPrintMode.value
    ? !isPrintWithClicks.value
    : showOverview.value || (!isPlaying.value && !isPresenter.value)
  return cues[summary ? cues.length - 1 : props.step]
})
const round = computed(() => cue.value.round)
const progress = computed(() => cue.value.progress)
const distribution = computed(() => rounds[round.value])
const remainder = computed(
  () => 100 - distribution.value.candidates.reduce((total, [, points]) => total + points, 0),
)
const sampled = computed(() => (progress.value > 0 ? distribution.value.sample : null))
const probability = (points: number) => (points / 100).toFixed(2)
const branches = [
  {
    title: '模型序列',
    label: '供下一轮预测',
    action: '接回 ID',
    path: 'M0 98H12Q34 98 34 80Q34 62 52 62H127',
  },
  {
    title: '屏幕',
    label: 'Streaming',
    action: '还原文字',
    path: 'M0 98H12Q34 98 34 123V177Q34 202 59 202H127',
  },
]
</script>

<template>
  <div
    class="token-trace neoverse-shared-content"
    :class="{ 'quick-example': round < 2, continued: round === 3 }"
  >
    <div class="flow">
      <div class="distribution" aria-label="下一枚 Token 的候选分布（示意）">
        <div class="distribution-header">
          <div class="distribution-group">
            <math aria-label="给定上下文时下一枚 Token 的条件概率">
              <mi>p</mi>
              <mo>(</mo>
              <mi>next</mi>
              <mo>∣</mo>
              <mi>context</mi>
              <mo>)</mo>
            </math>
            <span>示意</span>
          </div>
          <div class="distribution-group">
            <span v-if="sampled" class="sample-label">已采样</span>
            <span
              >第 <b class="round-index">{{ round + 1 }}</b> 轮</span
            >
          </div>
        </div>
        <div class="distribution-context">
          前缀 <code>{{ distribution.prefix }}</code>
          <span class="remainder"
            >其余 <code>{{ probability(remainder) }}</code></span
          >
        </div>
        <ol :key="round" class="candidates" role="list">
          <li
            v-for="([token, points], index) in distribution.candidates"
            :key="token"
            class="candidate"
            :class="{ sampled: token === sampled }"
            :style="{ '--weight': points / 100, '--rank': index }"
          >
            <span class="sample-marker" aria-hidden="true" />
            <code class="candidate-token">{{ token }}</code>
            <span class="meter" aria-hidden="true"><i /></span>
            <code class="candidate-probability">{{ probability(points) }}</code>
          </li>
        </ol>
      </div>
      <svg
        :key="round"
        class="routes"
        viewBox="0 0 132 264"
        aria-hidden="true"
        :class="{ pending: progress === 0 }"
      >
        <g v-for="(branch, i) in branches" :key="branch.title" :class="{ sent: progress >= i + 2 }">
          <path :d="branch.path" class="rail" pathLength="1" />
          <path :d="branch.path" class="signal" pathLength="1" />
          <path :d="`M122 ${56 + i * 140}l7 6-7 6`" />
          <text x="89" :y="i ? 186 : 46">{{ branch.action }}</text>
        </g>
      </svg>
      <div class="destinations">
        <div
          v-for="(branch, i) in branches"
          :key="branch.title"
          class="endpoint"
          :class="{ received: progress >= i + 2 }"
        >
          <div class="heading">
            {{ branch.title }}<span>{{ branch.label }}</span>
          </div>
          <div v-if="i === 0 || progress >= 3" class="sequence" :class="{ complete: round === 3 }">
            {{ distribution.prefix
            }}<b v-if="progress >= i + 2" :key="round">{{ distribution.sample }}</b>
          </div>
          <div v-else class="waiting">等待流式片段</div>
        </div>
      </div>
    </div>
    <div class="caption" aria-live="polite">
      <span :key="cue.caption">{{ cue.caption }}</span>
    </div>
  </div>
</template>

<style scoped>
.token-trace {
  --travel: 540ms;
  --pick-delay: 0ms;
  --send-delay: var(--pick-delay);
  --arrival: calc(var(--send-delay) + var(--travel));
  color: var(--ink);
  font: 18px/1.5 var(--body);
}
.quick-example {
  --send-delay: 220ms;
}
.continued {
  --pick-delay: 480ms;
}
.flow {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 132px minmax(0, 0.94fr);
  align-items: center;
}
.distribution,
.endpoint {
  border: 1px solid var(--highlight);
  border-radius: var(--neoverse-radius-md);
  background: var(--glass);
}
.distribution {
  display: grid;
  grid-template-rows: 26px 26px minmax(0, 1fr);
  gap: 6px;
  height: 264px;
  padding: 12px 14px;
  background: linear-gradient(145deg, var(--tint), var(--glass) 75%), var(--sheet);
}
.distribution-header,
.distribution-context {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--copy);
  font-size: 15px;
}
.distribution-header {
  justify-content: space-between;
}
.distribution-group {
  display: flex;
  align-items: baseline;
  gap: 9px;
  white-space: nowrap;
}
.distribution-header math {
  color: var(--ink);
  font-family: math;
  font-size: 18px;
}
.round-index {
  color: var(--chapter-tone);
  font: 700 18px/1 var(--mono);
}
.distribution-context code {
  color: var(--chapter-tone);
}
.remainder {
  margin-inline-start: auto;
  white-space: nowrap;
}
.remainder code {
  color: inherit;
}
.distribution code {
  padding: 0;
  background: none;
  font-family: var(--mono);
}
.candidates {
  display: grid;
  grid-template-rows: repeat(4, minmax(0, 1fr));
  gap: 3px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.candidate {
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: 7px 63px minmax(0, 1fr) 48px;
  align-items: center;
  gap: 9px;
  padding-inline: 9px;
  color: var(--copy);
}
.candidate code {
  color: inherit;
  line-height: 1;
}
.candidate-token {
  font-size: 21px;
  font-weight: 600;
}
.candidate-probability {
  justify-self: end;
  font-size: 18px;
  font-variant-numeric: tabular-nums;
}
.sampled {
  color: var(--chapter-tone);
}
.sampled::before {
  content: '';
  position: absolute;
  z-index: -1;
  inset: 0;
  border: 1px solid color-mix(in srgb, var(--chapter-tone) 52%, transparent);
  border-radius: var(--neoverse-radius-xs);
  background: linear-gradient(90deg, var(--highlight), var(--tint));
}
.sample-marker {
  border-block: 5px solid transparent;
  border-inline-start: 7px solid currentColor;
  visibility: hidden;
}
.sampled .sample-marker {
  visibility: visible;
}
.sample-label {
  color: var(--chapter-tone);
  font-size: 14px;
}
.meter,
.meter i {
  display: block;
  height: 8px;
  border-radius: var(--neoverse-radius-pill);
}
.meter {
  background: var(--rule);
}
.meter i {
  position: relative;
  background: color-mix(in srgb, var(--chapter-tone) 42%, var(--copy));
  scale: var(--weight) 1;
  transform-origin: left;
}
.sampled .meter i::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--chapter-tone);
  box-shadow: 0 0 12px color-mix(in srgb, var(--chapter-tone) 42%, transparent);
}
.routes {
  display: block;
  width: 100%;
  overflow: visible;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
}
.pending {
  opacity: 0;
}
.routes g {
  color: var(--highlight);
}
.routes .sent {
  color: var(--chapter-tone);
}
.routes text {
  stroke: none;
  fill: var(--copy);
  text-anchor: middle;
  font: 16px var(--body);
}
.sent text {
  fill: currentColor;
}
.signal {
  stroke-width: 5;
  stroke-dasharray: 0.08 1;
  opacity: 0;
  filter: drop-shadow(0 0 5px currentColor);
}
.destinations {
  display: grid;
  gap: 18px;
}
.endpoint {
  display: grid;
  align-content: center;
  gap: 8px;
  height: 122px;
  padding: 8px 20px;
}
.received {
  border-color: var(--chapter-tone);
}
.heading {
  display: flex;
  align-items: baseline;
  gap: 13px;
  font: 550 20px/1.4 var(--display);
}
.heading span,
.waiting {
  color: var(--copy);
  font: 16px/1.5 var(--body);
}
.waiting {
  line-height: 32px;
}
.sequence {
  white-space: nowrap;
  font: 19px/32px var(--mono);
}
.sequence b {
  display: inline-block;
  color: var(--chapter-tone);
}
.sequence:not(.complete)::after {
  content: '';
  display: inline-block;
  width: 2px;
  height: 1em;
  margin-inline-start: 4px;
  vertical-align: -0.13em;
  background: var(--chapter-tone);
}
.caption {
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid var(--highlight);
  font-size: 19px;
}
.caption span {
  display: block;
}
@media screen and (prefers-reduced-motion: no-preference) {
  .slidev-page-active .field-steps .meter i {
    animation: rank-in 400ms calc(var(--rank) * 45ms) ease-out both;
  }
  .slidev-page-active .field-steps .sampled::before,
  .slidev-page-active .field-steps .sampled .sample-marker,
  .slidev-page-active .field-steps .sampled .meter i::after,
  .slidev-page-active .field-steps .sample-label {
    animation: pick 300ms var(--pick-delay) ease-out backwards;
  }
  .slidev-page-active .field-steps .routes {
    transition: opacity 250ms;
  }
  .slidev-page-active .field-steps .sent .rail {
    stroke-dasharray: 1;
    animation: draw var(--travel) var(--send-delay) ease-in-out both;
  }
  .slidev-page-active .field-steps .sent .signal {
    animation: transmit var(--travel) var(--send-delay) ease-in-out;
  }
  .slidev-page-active .field-steps .received {
    animation: receive 420ms var(--arrival) ease-out backwards;
  }
  .slidev-page-active .field-steps .sequence b,
  .slidev-page-active .field-steps .endpoint:last-child .sequence {
    animation: insert 300ms var(--arrival) ease-out backwards;
  }
  .slidev-page-active .field-steps .sequence::after {
    animation: caret 900ms steps(2) 4;
  }
  .slidev-page-active .field-steps .caption span {
    animation: insert 300ms ease-out;
  }
}
@keyframes rank-in {
  from {
    scale: 0 1;
  }
}
@keyframes pick {
  from {
    opacity: 0;
  }
}
@keyframes draw {
  from {
    stroke-dashoffset: 1;
  }
}
@keyframes transmit {
  0% {
    stroke-dashoffset: 0.08;
  }
  15%,
  85% {
    opacity: 1;
  }
  100% {
    stroke-dashoffset: -1;
  }
}
@keyframes receive {
  from {
    border-color: var(--highlight);
  }
  30% {
    background: var(--tint);
    box-shadow: 0 0 18px var(--highlight);
  }
}
@keyframes insert {
  from {
    opacity: 0;
    translate: 0 8px;
  }
}
@keyframes caret {
  50% {
    opacity: 0;
  }
}
</style>
