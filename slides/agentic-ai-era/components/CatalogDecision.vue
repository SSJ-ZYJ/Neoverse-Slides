<script setup lang="ts">
defineProps<{ decided: boolean }>()
</script>

<template>
  <div class="catalog-decision neoverse-shared-content" :data-decided="decided">
    <section class="options" aria-label="RFC · 征求意见">
      <div class="decision-label"><b>RFC</b> 征求意见</div>
      <ol role="list">
        <li class="option rejected">
          <span class="letter">A</span>
          <div>
            <strong>遮盖后转成图片</strong>
            <p>旧文字不能直接复制；也搜不到作品和展位。</p>
          </div>
        </li>
        <li class="option chosen">
          <span class="letter">B</span>
          <div>
            <strong>从原始记录生成公开版</strong>
            <p>还能搜索和复制；要有原始记录和公开模板。</p>
          </div>
        </li>
      </ol>
    </section>
    <section class="record" aria-label="ADR · 架构决策记录">
      <div class="decision-label"><b>ADR</b> 架构决策记录</div>
      <div class="record-content">
        <div class="pending" :aria-hidden="decided">
          <p class="record-title">先听两位同学怎么说</p>
          <dl>
            <div>
              <dt>逛展</dt>
              <dd>我搜「地图」，能看到展位 A-17 吗？</dd>
            </div>
            <div>
              <dt>参展</dt>
              <dd>别人复制整份目录，会带出我的手机号吗？</dd>
            </div>
          </dl>
        </div>
        <div class="resolution" :aria-hidden="!decided">
          <p class="record-title">采用 B · 从原始记录重新生成</p>
          <dl>
            <div>
              <dt>为什么</dt>
              <dd>只把作品名和展位号交给模板；新增内部字段也不会默认公开。</dd>
            </div>
            <div>
              <dt>边界</dt>
              <dd>需要原始记录和公开模板；只有一份现成 PDF 时不能直接套用。</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.catalog-decision {
  --join: 44px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.06fr);
  gap: var(--join);
  margin-top: 24px;
  color: var(--copy);
}
.decision-label {
  color: var(--copy);
  font-size: 15px;
}
.decision-label b {
  margin-inline-end: 8px;
  color: var(--chapter-tone);
  font: 620 20px/1 var(--body);
}
.options ol {
  display: grid;
  gap: 10px;
  margin: 14px 0 0;
  padding: 0;
  list-style: none;
}
.option {
  position: relative;
  display: grid;
  grid-template-columns: 24px minmax(0, 1fr);
  gap: 12px;
  align-items: baseline;
  padding: 12px 10px;
  border-block-start: 1px solid var(--rule);
}
.letter {
  color: var(--chapter-tone);
  font: 600 18px/1 var(--body);
}
.option strong,
.record-title {
  color: var(--ink);
  font: 550 20px/1.4 var(--display);
}
.option p,
.record dl {
  margin: 5px 0 0;
  font-size: 17px;
  line-height: 1.5;
}
.chosen::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 100%;
  width: var(--join);
  border-block-start: 1px solid var(--chapter-tone);
  scale: 0 1;
  transform-origin: left;
}
.record {
  padding: 15px 20px;
  border-inline-start: 1px dashed var(--highlight);
  background: var(--glass);
}
.record-content {
  display: grid;
  margin-top: 13px;
}
.record-content > div {
  grid-area: 1 / 1;
}
.record-content > [aria-hidden='true'] {
  visibility: hidden;
}
.resolution[aria-hidden='true'] {
  opacity: 0;
  translate: -8px 0;
}
.record-title {
  margin: 0 0 9px;
}
.record dl {
  display: grid;
  gap: 8px;
}
.record dl > div {
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr);
  gap: 8px;
}
.record dt {
  color: var(--chapter-tone);
}
.record dd {
  margin: 0;
}
.catalog-decision[data-decided='true'] .rejected {
  opacity: 0.58;
}
.catalog-decision[data-decided='true'] .chosen {
  border-color: var(--chapter-tone);
  background: var(--tint);
}
.catalog-decision[data-decided='true'] .chosen::after {
  scale: 1;
}
.catalog-decision[data-decided='true'] .record {
  border-color: var(--chapter-tone);
}
@media (prefers-reduced-motion: no-preference) {
  .option {
    transition:
      opacity 250ms ease,
      background-color 250ms ease,
      border-color 250ms ease;
  }
  .chosen::after {
    transition: scale 260ms ease-out;
  }
  .resolution {
    transition:
      opacity 280ms ease,
      translate 280ms ease;
  }
  .record {
    transition: border-color 250ms ease;
  }
}
</style>
