<template>
  <div class="field-stamp">
    <section class="standards-note" aria-label="竞赛代码的工程审查依据">
      <div class="standards-kicker">工程审查 · C++ 工作草案与 Core Guidelines</div>
      <h2>左侧这份代码为什么不规范？</h2>
      <dl>
        <div>
          <dt><code>&lt;bits/stdc++.h&gt;</code></dt>
          <dd>
            依赖非标准聚合头，实际用到的头文件不清楚。换到不提供它的工具链，会直接构建失败。
            <div class="standards-links">
              <a
                href="https://eel.is/c++draft/headers#2"
                target="_blank"
                rel="noopener noreferrer"
                @click.stop
                >[headers]/2</a
              >
              <a
                href="https://eel.is/c++draft/cpp.include#6"
                target="_blank"
                rel="noopener noreferrer"
                @click.stop
                >[cpp.include]/6</a
              >
            </div>
          </dd>
        </div>
        <div>
          <dt><code>using namespace std;</code></dt>
          <dd>
            在全局命名空间作用域扩大了后续未限定名查找的范围：名字来源不直接，同名符号也可能冲突。
            <div class="standards-links">
              <a
                href="https://eel.is/c++draft/namespace.udir#2"
                target="_blank"
                rel="noopener noreferrer"
                @click.stop
                >[namespace.udir]/2–3</a
              >
            </div>
          </dd>
        </div>
        <div>
          <dt><code>int a,b;</code> 与单行 <code>main</code></dt>
          <dd>
            一条声明放两个变量，声明、读入和输出都挤成一行。改哪一步，Diff 都得重读整行。
            <div class="standards-links">
              <a
                href="https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#res-name-one"
                target="_blank"
                rel="noopener noreferrer"
                @click.stop
                >ES.10</a
              >
              <a
                href="https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#rl-stmt"
                target="_blank"
                rel="noopener noreferrer"
                @click.stop
                >NL.20</a
              >
            </div>
          </dd>
        </div>
      </dl>
    </section>
  </div>
</template>

<style scoped>
.standards-note {
  width: min(830px, calc(100% - 68px));
  padding: 25px 30px;
  --coral: #ffb59f;
  border: 1px solid #ffffff24;
  border-radius: 20px;
  background: radial-gradient(ellipse 78% 90% at 0 0, #412330, transparent), #0c101d;
  box-shadow: 0 25px 80px #0008;
  color: #c7d0e2;
  font:
    17px/1.5 'Agentic Ellipsis',
    'Agentic WenKai',
    sans-serif;
}
.standards-kicker {
  color: var(--coral);
}
h2 {
  margin: 6px 0 18px;
  color: #f7f9ff;
  font:
    550 30px/1.35 'Agentic Noto Serif',
    'Agentic WenKai',
    serif;
}
dl {
  margin: 0;
}
dl > div {
  display: grid;
  grid-template-columns: 214px minmax(0, 1fr);
  gap: 16px;
  padding: 10px 0;
  border-block-start: 1px solid var(--neoverse-color-border-subtle);
}
dt {
  color: var(--neoverse-color-text-primary);
}
dd {
  margin: 0;
}
code {
  font-family: var(--neoverse-font-family-code, monospace);
  white-space: nowrap;
}
.standards-links {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 8px;
  margin-top: 6px;
}
.standards-links a {
  padding: 2px 7px;
  border: 1px solid var(--neoverse-color-border-subtle);
  border-radius: var(--neoverse-radius-sm);
  background: #ffb59f0a;
  color: var(--coral);
  font: 500 13px/1.35 var(--neoverse-font-family-code, monospace);
  pointer-events: auto;
  text-decoration: none;
  white-space: nowrap;
}
.standards-links a:is(:hover, :focus-visible) {
  border-color: currentColor;
}
@media (prefers-reduced-motion: no-preference) {
  .field-standards-enter-active,
  .field-standards-leave-active {
    transition: opacity 220ms ease-out;
  }
  .field-standards-enter-from,
  .field-standards-leave-to {
    opacity: 0;
  }
  .field-standards-enter-active .standards-note {
    transition: translate 280ms ease-out;
  }
  .field-standards-enter-from .standards-note {
    translate: 0 10px;
  }
}
</style>
