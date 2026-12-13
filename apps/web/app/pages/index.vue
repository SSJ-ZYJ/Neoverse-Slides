<script setup lang="ts">
import { NuxtLink } from '#components'
import { UiAction } from '@neoverse-ui/vue'
import { portalCopy, siteConfig } from '~/utils/portal'

const copy = portalCopy.home
</script>

<template>
  <main class="home page-width">
    <section class="home-stage" aria-labelledby="home-title">
      <header class="home-copy">
        <p class="home-eyebrow">{{ copy.eyebrow }}</p>
        <h1 id="home-title">{{ siteConfig.name }}</h1>
        <p class="home-lede">{{ siteConfig.description }}</p>
        <div class="home-actions">
          <UiAction :as="NuxtLink" :to="siteConfig.paths.library" variant="primary" size="lg">
            {{ copy.browse }}
            <template #trailing>→</template>
          </UiAction>
        </div>
      </header>

      <HomeArtwork />
    </section>

    <section class="home-ledger" :aria-label="copy.features">
      <article v-for="(fact, index) in copy.facts" :key="fact.title" class="home-ledger-item">
        <span class="home-ledger-index" aria-hidden="true">{{
          String(index + 1).padStart(2, '0')
        }}</span>
        <div>
          <h2>{{ fact.title }}</h2>
          <p>{{ fact.description }}</p>
        </div>
      </article>
    </section>
  </main>
</template>
