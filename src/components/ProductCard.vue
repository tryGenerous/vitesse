<script setup lang="ts">
import type { Product } from '~/data/products'
import { useCartStore } from '~/stores/cart'

defineProps<{ product: Product, tilt: number }>()
const cart = useCartStore()
</script>

<template>
  <article class="card sketch-box flex flex-col p-4 text-left" :style="{ '--tilt': tilt + 'deg' }">
    <div class="doodle-wrap mb-3 h-36">
      <ProductDoodle :kind="product.doodle" />
    </div>
    <span class="tag">{{ product.category }}</span>
    <h3 class="hand-title mt-1 text-3xl leading-none">
      {{ product.name }}
    </h3>
    <p class="mt-1 flex-1 text-base" style="color: var(--g-mid)">
      {{ product.blurb }}
    </p>
    <div class="mt-3 flex items-center justify-between">
      <span class="hand-title text-3xl">${{ product.price.toFixed(2) }}</span>
      <button class="sketch-btn !text-xl !px-4" @click="cart.add(product.id)">
        + Add
      </button>
    </div>
  </article>
</template>

<style scoped>
.card {
  transform: rotate(var(--tilt));
  transition: transform 0.2s;
}
.card:hover { transform: rotate(0deg) translateY(-4px); }
.doodle-wrap {
  background: repeating-linear-gradient(-45deg, transparent 0 8px, rgba(63,122,82,.08) 8px 10px);
  border: 2px dashed var(--g-mid);
  border-radius: 20px 6px 22px 8px;
  padding: 10px;
}
.tag {
  align-self: flex-start;
  font-size: 0.9rem;
  padding: 0 .7rem;
  background: var(--g-light);
  border: 2px solid var(--g-dark);
  border-radius: 14px 4px 14px 4px;
}
</style>
