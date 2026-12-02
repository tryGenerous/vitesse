<script setup lang="ts">
import type { Category } from '~/data/products'
import { categories, products } from '~/data/products'

defineOptions({
  name: 'IndexPage',
})

useHead({
  title: 'Sporty Sprout – sports equipment',
})

const active = ref<Category | 'All'>('All')
const shown = computed(() => active.value === 'All' ? products : products.filter(p => p.category === active.value))
const tilts = [-1.2, 0.8, -0.5, 1.2, -0.9, 0.6]
</script>

<template>
  <div class="mx-auto max-w-6xl">
    <!-- hero -->
    <section class="sketch-box relative mx-auto mb-12 flex flex-col items-center gap-6 px-8 py-10 md:flex-row" style="transform: rotate(-0.6deg)">
      <div class="flex-1 text-left">
        <span class="tag-hero">Free shipping over $75</span>
        <h1 class="hand-title mt-3 text-6xl leading-none md:text-7xl">
          Gear up. Get out. Grow.
        </h1>
        <div class="squiggle my-3 w-40" />
        <p class="text-xl" style="color: var(--g-mid)">
          Honest sports equipment for runners, ballers, lifters and wanderers.
        </p>
        <a href="#shop" class="sketch-btn mt-5 inline-block">Shop now ↓</a>
      </div>
      <div class="bob h-48 w-56 shrink-0">
        <ProductDoodle kind="ball" />
      </div>
    </section>

    <!-- filters -->
    <section id="shop" class="mb-8">
      <h2 class="hand-title mb-3 text-5xl">
        The shop
      </h2>
      <div class="flex flex-wrap justify-center gap-3">
        <button
          v-for="c in ['All', ...categories]" :key="c"
          class="chip" :class="{ on: active === c }"
          @click="active = c as any"
        >
          {{ c }}
        </button>
      </div>
    </section>

    <!-- grid -->
    <section class="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
      <ProductCard v-for="(p, i) in shown" :key="p.id" :product="p" :tilt="tilts[i % tilts.length]" />
    </section>

    <!-- perks -->
    <section class="mt-16 grid gap-6 text-xl sm:grid-cols-3">
      <div class="perk">
        <div i-carbon-delivery text-4xl /> Fast delivery
      </div>
      <div class="perk">
        <div i-carbon-rotate-360 text-4xl /> 30-day returns
      </div>
      <div class="perk">
        <div i-carbon-leaf text-4xl /> Planet-friendly packaging
      </div>
    </section>
  </div>
</template>

<style scoped>
.tag-hero {
  display: inline-block;
  padding: 0 .9rem;
  font-size: 1.1rem;
  background: var(--g-light);
  border: 2px solid var(--g-dark);
  border-radius: 16px 4px 16px 4px;
}
.chip {
  font-family: 'Caveat', cursive;
  font-size: 1.5rem;
  padding: 0 1.2rem;
  border: 3px solid var(--g-dark);
  border-radius: 28px 8px 26px 10px / 10px 26px 8px 28px;
  background: #f8fbf3;
  transition: all .15s;
}
.chip:hover { transform: rotate(-2deg); }
.chip.on { background: var(--g-dark); color: #eef5e6; box-shadow: 3px 3px 0 var(--g-mid); }
.perk {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: .3rem;
  padding: 1rem;
  border: 3px dashed var(--g-mid);
  border-radius: 30px 10px 28px 12px / 12px 28px 10px 30px;
  color: var(--g-mid);
}
</style>

<route lang="yaml">
meta:
  layout: home
</route>
