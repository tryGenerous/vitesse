<script setup lang="ts">
import { useCartStore } from '~/stores/cart'

const cart = useCartStore()
const done = ref(false)
function checkout() {
  cart.clear()
  done.value = true
}
watch(() => cart.open, (o) => {
  if (o)
    done.value = false
})
</script>

<template>
  <div v-if="cart.open" class="fixed inset-0 z-50 flex justify-end" style="background: rgba(31,61,43,.35)" @click.self="cart.open = false">
    <aside class="sketch-box h-full w-full max-w-sm overflow-auto p-5 text-left" style="border-radius: 30px 0 0 30px; background: #f8fbf3">
      <div class="flex items-center justify-between">
        <h2 class="hand-title text-5xl">
          Your bag
        </h2>
        <button class="icon-btn text-2xl" title="Close" @click="cart.open = false">
          <div i-carbon-close />
        </button>
      </div>
      <div class="squiggle my-2 w-32" />

      <p v-if="done" class="my-8 text-center text-2xl">
        Thank you! Your gear is on its way. 🌿
      </p>
      <p v-else-if="!cart.lines.length" class="my-8 text-center text-xl" style="color: var(--g-mid)">
        Your bag is empty. Go grab some gear!
      </p>

      <ul v-else class="space-y-3">
        <li v-for="l in cart.lines" :key="l.product.id" class="flex items-center gap-3 border-b-2 border-dashed pb-3" style="border-color: var(--g-mid)">
          <div class="h-14 w-16 shrink-0">
            <ProductDoodle :kind="l.product.doodle" />
          </div>
          <div class="flex-1 leading-tight">
            <div class="text-lg">
              {{ l.product.name }}
            </div>
            <div style="color: var(--g-mid)">
              ${{ (l.product.price * l.qty).toFixed(2) }}
            </div>
          </div>
          <div class="flex items-center gap-2 text-xl">
            <button class="qty" @click="cart.remove(l.product.id)">
              −
            </button>
            {{ l.qty }}
            <button class="qty" @click="cart.add(l.product.id)">
              +
            </button>
          </div>
        </li>
      </ul>

      <div v-if="cart.lines.length" class="mt-6">
        <div class="hand-title flex justify-between text-4xl">
          <span>Total</span><span>${{ cart.total.toFixed(2) }}</span>
        </div>
        <button class="sketch-btn mt-4 w-full" @click="checkout">
          Checkout
        </button>
      </div>
    </aside>
  </div>
</template>

<style scoped>
.qty {
  width: 1.8rem;
  height: 1.8rem;
  line-height: 1;
  border: 2px solid var(--g-dark);
  border-radius: 50% 40% 55% 45%;
  background: var(--g-light);
}
.qty:hover { background: #b9d9aa; }
</style>
