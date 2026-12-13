<script setup lang="ts">
import { portalCopy, siteConfig } from '~/utils/portal'

const copy = portalCopy.footer
const beianUrl = 'https://beian.miit.gov.cn/'
</script>

<template>
  <footer class="site-footer material-glass-subtle">
    <div class="site-footer-inner page-width">
      <div class="site-footer-brand">
        <img class="brand-mark" src="/brand-mark.svg" width="32" height="32" alt="" />
        <div class="site-footer-copy">
          <p class="site-footer-title">{{ siteConfig.name }}</p>
          <p>{{ copy.note }}</p>
        </div>
      </div>
      <div class="site-footer-meta">
        <span>{{ copy.credit }}</span>
        <a :href="beianUrl" target="_blank" rel="noopener noreferrer" :title="copy.beian">
          {{ siteConfig.icp }}
        </a>
      </div>
    </div>
  </footer>
</template>
