<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ start: string; items: [string, number][] }>()
const colors = ['#6ff2e6', '#ffb599', '#9c9bff', '#b2c5dc']

function time(minutes: number) {
  const hours = Math.floor(minutes / 60)
  return `${String(hours).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`
}

const schedule = computed(() => {
  const [hour, minute] = props.start.split(':').map(Number)
  const start = hour * 60 + minute
  let total = 0
  const rows = props.items.map(([label, minutes], index) => {
    const offset = total
    total += minutes
    const range = `${time(start + offset)}–${time(start + total)}`
    return { label, minutes, offset, range, color: colors[index] }
  })
  return { rows, total }
})
</script>

<template>
  <ul>
    <li v-for="row in schedule.rows" :key="row.label">
      <span class="range">{{ row.range }}</span>
      {{ row.label }}
      <span :style="{ color: row.color }">{{ row.minutes }} 分钟</span>
    </li>
  </ul>
  <div class="meeting-total">
    <svg aria-hidden="true" viewBox="-240 -240 480 480" fill="none" data-slidev-check-ignore>
      <!-- pathLength makes one dash unit equal to one minute. -->
      <circle r="140" stroke="#343b61" />
      <circle r="145" stroke="#59608e" :pathLength="schedule.total" stroke-dasharray=".16 .84" />
      <circle
        r="190"
        stroke="#7486b6"
        :pathLength="schedule.total"
        stroke-dasharray=".12 .88"
        stroke-width="3"
      />
      <circle
        r="190"
        stroke="#b7cdff"
        :pathLength="schedule.total"
        stroke-dasharray=".16 9.84"
        stroke-width="9"
      />
      <g
        v-for="row in schedule.rows"
        :key="row.offset"
        :transform="`rotate(${(360 * row.offset) / schedule.total - 90})`"
        :stroke="row.color"
        :stroke-dasharray="`${row.minutes - 0.4} ${schedule.total}`"
        stroke-dashoffset="-.2"
      >
        <circle r="169" :pathLength="schedule.total" stroke-width="27" class="halo" />
        <circle r="174" :pathLength="schedule.total" stroke-width="4" class="rim" />
      </g>
      <circle
        r="164"
        stroke="#f0f7ff"
        :pathLength="schedule.total"
        stroke-dasharray=".16 .84"
        stroke-dashoffset="-.42"
        stroke-width="16"
      />
    </svg>
    <strong>{{ schedule.total }}</strong>
    分钟
  </div>
</template>

<style scoped>
li {
  display: grid;
  grid-template-columns: 128px 1fr auto;
  align-items: baseline;
  min-height: 68px;
  border-bottom: 1px solid #303544;
  font-size: 20px;
  font-variant-numeric: tabular-nums;
  align-content: center;
}
span {
  font-size: 17px;
}
.range {
  font-size: 16px;
}
.meeting-total {
  position: relative;
  grid-area: 1 / 2 / 3;
  height: 380px;
  display: grid;
  place-content: center;
  text-align: center;
  font-size: 20px;
  letter-spacing: 0.12em;
  color: var(--copy);
}
strong {
  margin-bottom: 10px;
  font-size: 82px;
  letter-spacing: -0.055em;
  line-height: 1.15;
  color: var(--ink);
}
svg {
  position: absolute;
  inset: 50% auto auto 50%;
  translate: -50% -50%;
  z-index: -1;
  width: 432px;
  background: radial-gradient(circle closest-side, #09102c, #121839 65%, transparent 90%);
}
.halo {
  filter: blur(16px);
  opacity: 0.68;
}
.rim {
  filter: drop-shadow(0 0 4px currentColor);
}
</style>
