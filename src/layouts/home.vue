<script setup lang="ts">
import { useCartStore } from '~/stores/cart'

const cart = useCartStore()
</script>

<template>
  <header class="mx-auto flex max-w-6xl items-center justify-between px-5 pt-5">
    <RouterLink to="/" class="hand-title flex items-center gap-2 text-4xl">
      <div i-carbon-campsite style="color: var(--g-mid)" /> Sporty Sprout
    </RouterLink>
    <button class="sketch-btn flex items-center gap-2 !text-xl" @click="cart.open = true">
      <div i-carbon-shopping-bag /> Bag
      <span class="count">{{ cart.count }}</span>
    </button>
  </header>
  <main px-4 py-8 text="center">
    <RouterView />
    <TheFooter />
  </main>
  <CartDrawer />
</template>

<style scoped>
.count {
  min-width: 1.6rem;
  padding: 0 .3rem;
  background: var(--g-dark);
  color: #eef5e6;
  border-radius: 50% 40% 55% 45%;
  font-size: 1.1rem;
}
</style>
