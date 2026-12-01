<script setup lang="ts">
import { categories, products } from '~/data/products'
import { useCartStore } from '~/stores/cart'

defineOptions({
  name: 'IndexPage',
})

useHead({
  title: 'Vitesse Sports',
})

const cart = useCartStore()
const category = ref('All')
const filtered = computed(() =>
  category.value === 'All' ? products : products.filter(p => p.category === category.value),
)

const checkedOut = ref(false)
function checkout() {
  cart.clear()
  checkedOut.value = true
  cart.close()
}

function money(n: number) {
  return `$${n.toFixed(2)}`
}
</script>

<template>
  <div class="shop">
    <!-- hero -->
    <section class="hero">
      <svg class="doodle sun" viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" filter="url(#pencil)">
        <g class="rays">
          <path d="M50 6 L50 15 M82 18 L76 25 M94 50 L85 50 M82 82 L76 75 M50 94 L50 85 M18 82 L24 75 M6 50 L15 50 M18 18 L24 25" />
        </g>
        <path d="M50 30 C64 28 72 40 70 52 C68 66 54 72 42 68 C30 64 28 50 32 40 C36 32 42 30 50 30" />
      </svg>
      <svg class="doodle spark s1" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" filter="url(#pencil)">
        <path d="M12 2 Q13 11 22 12 Q13 13 12 22 Q11 13 2 12 Q11 11 12 2 Z" />
      </svg>
      <svg class="doodle spark s2" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" filter="url(#pencil)">
        <path d="M12 2 Q13 11 22 12 Q13 13 12 22 Q11 13 2 12 Q11 11 12 2 Z" />
      </svg>

      <!-- ball with motion lines -->
      <svg class="draw ball" viewBox="0 0 220 160" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" filter="url(#pencil)">
        <path pathLength="1" style="--d: .1s" d="M130 20 A46 46 0 1 0 130.01 20" />
        <path pathLength="1" style="--d: .4s" d="M110 56 L132 72 L124 98 L96 98 L88 72 Z M110 56 L110 38 M132 72 L152 66 M124 98 L134 118 M96 98 L86 118 M88 72 L66 66" />
        <path pathLength="1" style="--d: .8s" d="M22 60 L62 60 M10 84 L56 84 M30 108 L60 108" />
      </svg>

      <h1 class="title font-hand">
        Vitesse
        <svg class="underline" viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" filter="url(#pencil)">
          <path pathLength="1" d="M6 20 C60 8 140 6 230 14 C260 17 280 12 294 8" vector-effect="non-scaling-stroke" />
        </svg>
      </h1>
      <p class="tagline font-hand">
        Gear for every game, run and ride.
      </p>

      <div class="hero-cta">
        <a class="sketch-btn font-hand" href="#shop">Shop the gear</a>
        <button class="sketch-ghost font-hand" @click="cart.open()">
          View cart<span v-if="cart.count"> ({{ cart.count }})</span>
        </button>
      </div>

      <p v-if="checkedOut" class="thanks font-hand">
        Thanks for your order! (demo — no payment taken)
      </p>
    </section>

    <!-- catalogue -->
    <section id="shop" class="catalogue">
      <div class="filters" role="tablist" aria-label="Categories">
        <button
          v-for="c in categories"
          :key="c"
          class="chip font-hand"
          :class="{ active: category === c }"
          :aria-selected="category === c"
          role="tab"
          @click="category = c"
        >
          {{ c }}
        </button>
      </div>

      <ul class="grid">
        <li
          v-for="p in filtered"
          :key="p.id"
          class="card"
          :style="{ '--tilt': p.tilt + 'deg' }"
        >
          <span class="tag font-hand">{{ p.category }}</span>
          <svg class="product-icon" viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#pencil)">
            <path :d="p.icon" />
          </svg>
          <h2 class="font-hand card-name">{{ p.name }}</h2>
          <p class="blurb">{{ p.blurb }}</p>
          <div class="row">
            <span class="price font-hand">{{ money(p.price) }}</span>
            <button class="add font-hand" @click="cart.add(p.id)">
              + add
            </button>
          </div>
        </li>
      </ul>
    </section>

    <!-- cart drawer -->
    <div v-if="cart.isOpen" class="scrim" @click="cart.close()" />
    <aside class="drawer" :class="{ open: cart.isOpen }" aria-label="Shopping cart">
      <header class="drawer-head">
        <h2 class="font-hand">your cart</h2>
        <button class="close font-hand" aria-label="Close cart" @click="cart.close()">
          ✕
        </button>
      </header>

      <p v-if="!cart.lines.length" class="empty font-hand">
        nothing here yet… grab a ball!
      </p>

      <ul class="lines">
        <li v-for="l in cart.lines" :key="l.product.id" class="line">
          <svg viewBox="0 0 32 32" width="36" height="36" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#pencil)">
            <path :d="l.product.icon" />
          </svg>
          <div class="line-info">
            <span class="font-hand line-name">{{ l.product.name }}</span>
            <div class="qty">
              <button aria-label="Decrease" @click="cart.setQty(l.product.id, l.qty - 1)">−</button>
              <span>{{ l.qty }}</span>
              <button aria-label="Increase" @click="cart.setQty(l.product.id, l.qty + 1)">+</button>
            </div>
          </div>
          <span class="price font-hand">{{ money(l.product.price * l.qty) }}</span>
        </li>
      </ul>

      <footer class="drawer-foot">
        <div class="total font-hand">
          <span>total</span>
          <span>{{ money(cart.total) }}</span>
        </div>
        <button class="sketch-btn font-hand checkout" :disabled="!cart.lines.length" @click="checkout">
          checkout
        </button>
      </footer>
    </aside>
  </div>
</template>

<style scoped>
.shop { color: var(--ink); }

/* ---------- hero ---------- */
.hero {
  position: relative;
  max-width: 64rem;
  margin: 0 auto;
  padding: 1.5rem 1rem 2.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.doodle { position: absolute; color: var(--line); }
.sun { width: 8rem; top: 0; right: 0; }
.sun .rays { transform-origin: 50px 50px; animation: spin 40s linear infinite; }
.spark { width: 1.6rem; color: var(--mid); }
.s1 { top: 8rem; left: 6%; animation: twinkle 3.5s ease-in-out infinite; }
.s2 { top: 14rem; right: 9%; width: 1.1rem; animation: twinkle 4.2s ease-in-out infinite .8s; }

.ball { width: min(16rem, 60vw); height: auto; margin-top: .5rem; color: var(--ink); }
.draw path { stroke-dasharray: 1; stroke-dashoffset: 0; }
.ball path { animation: draw 1.4s cubic-bezier(.6, .1, .3, 1) both; animation-delay: var(--d, 0s); }
.underline path { animation: draw 1.4s cubic-bezier(.6, .1, .3, 1) .9s both; }

.title {
  position: relative;
  margin: .25rem 0 0;
  font-size: clamp(5.5rem, 17vw, 10rem);
  line-height: .95;
  font-weight: 600;
  color: var(--ink);
  text-shadow: 4px 4px 0 var(--wash);
}
.underline {
  position: absolute;
  left: 4%;
  bottom: .05em;
  width: 92%;
  height: .26em;
  color: var(--mid);
  overflow: visible;
}
.tagline {
  margin: 1.25rem 0 0;
  font-size: clamp(1.6rem, 3.4vw, 2.2rem);
  color: var(--line);
}

.hero-cta {
  margin-top: 2rem;
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
  justify-content: center;
  align-items: center;
}
.sketch-btn,
.sketch-ghost {
  padding: .45rem 2.2rem .55rem;
  font-size: 1.8rem;
  line-height: 1.2;
  text-decoration: none;
  cursor: pointer;
  transition: transform .18s, box-shadow .18s, background-color .2s;
}
.sketch-btn {
  color: var(--paper);
  background: var(--ink);
  border: 2px solid var(--ink);
  border-radius: 14px 255px 16px 225px / 225px 16px 255px 14px;
  box-shadow: 5px 5px 0 var(--mid);
  display: inline-block;
}
.sketch-ghost {
  color: var(--ink);
  background: rgba(255, 255, 255, .7);
  border: 2px solid var(--ink);
  border-radius: 255px 14px 225px 16px / 16px 225px 14px 255px;
  box-shadow: 5px 5px 0 var(--soft);
}
.sketch-btn:hover,
.sketch-ghost:hover:not(:disabled) {
  transform: rotate(-2deg) translate(-1px, -2px);
  box-shadow: 7px 8px 0 var(--mid);
}
.sketch-btn:hover { background: var(--line); }
.sketch-btn:active,
.sketch-ghost:active { transform: translate(3px, 3px); box-shadow: 1px 1px 0 var(--mid); }
.sketch-btn:disabled { opacity: .4; cursor: not-allowed; box-shadow: none; transform: none; }
.sketch-btn:focus-visible,
.sketch-ghost:focus-visible { outline: 2px dashed var(--mid); outline-offset: 4px; }

.thanks {
  margin: 1.5rem 0 0;
  font-size: 1.6rem;
  color: var(--line);
}

/* ---------- catalogue ---------- */
.catalogue {
  max-width: 68rem;
  margin: 0 auto;
  padding-top: 2.5rem;
  scroll-margin-top: 1rem;
}
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: .75rem 1rem;
  justify-content: center;
}
.chip {
  padding: .15rem 1rem .25rem;
  font-size: 1.4rem;
  color: var(--ink);
  background: transparent;
  border: 2px solid var(--ink);
  border-radius: 255px 12px 225px 14px / 14px 225px 12px 255px;
  cursor: pointer;
  transition: background-color .2s, transform .2s, box-shadow .2s;
}
.chip:hover { background: var(--wash); transform: rotate(-2deg); }
.chip.active {
  color: var(--paper);
  background: var(--ink);
  box-shadow: 3px 3px 0 var(--mid);
}

.grid {
  list-style: none;
  margin: 2.75rem 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
  gap: 2.75rem 2rem;
}
.card {
  position: relative;
  padding: 2rem 1.25rem 1.1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: .5rem;
  background: #fff;
  border: 2px solid var(--ink);
  border-radius: 22px 6px 26px 8px / 8px 24px 6px 20px;
  box-shadow: 5px 5px 0 var(--soft);
  transform: rotate(var(--tilt, 0deg));
  transition: transform .3s cubic-bezier(.3, 1.4, .5, 1), box-shadow .3s;
}
/* washi-tape strip on top of each card */
.card::before {
  content: '';
  position: absolute;
  top: -.8rem;
  left: 50%;
  width: 4.2rem;
  height: 1.3rem;
  transform: translateX(-50%) rotate(-4deg);
  background: var(--wash);
  opacity: .9;
  border-left: 1px dashed rgba(20, 59, 43, .25);
  border-right: 1px dashed rgba(20, 59, 43, .25);
}
.card:hover {
  transform: rotate(0deg) translateY(-6px) scale(1.03);
  box-shadow: 8px 10px 0 var(--mid);
}
.tag {
  position: absolute;
  top: .6rem;
  right: .9rem;
  font-size: 1.1rem;
  color: var(--line);
}
.product-icon { width: 4.6rem; height: 4.6rem; color: var(--ink); }
.card-name { margin: 0; font-size: 1.7rem; line-height: 1.1; font-weight: 600; }
.blurb { margin: 0; font-size: .92rem; line-height: 1.45; color: var(--line); min-height: 4.2em; }

.row {
  width: 100%;
  margin-top: auto;
  padding-top: .6rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.price { font-size: 1.9rem; font-weight: 600; }
.add {
  padding: .15rem .9rem .25rem;
  font-size: 1.4rem;
  color: var(--paper);
  background: var(--ink);
  border: 2px solid var(--ink);
  border-radius: 14px 255px 16px 225px / 225px 16px 255px 14px;
  cursor: pointer;
  transition: transform .18s, background-color .2s;
}
.add:hover { background: var(--line); transform: rotate(-3deg) scale(1.05); }
.add:active { transform: scale(.95); }

/* ---------- cart drawer ---------- */
.scrim {
  position: fixed;
  inset: 0;
  z-index: 40;
  background: rgba(20, 59, 43, .18);
}
.drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 50;
  width: min(24rem, 92vw);
  padding: 1.25rem 1.25rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background: var(--paper);
  border-left: 2px solid var(--ink);
  box-shadow: -8px 0 0 var(--soft);
  transform: translateX(105%);
  transition: transform .35s cubic-bezier(.3, 1, .4, 1);
}
.drawer.open { transform: translateX(0); }
.drawer-head { display: flex; align-items: center; justify-content: space-between; }
.drawer-head h2 { margin: 0; font-size: 2.2rem; font-weight: 600; }
.close {
  font-size: 1.5rem;
  line-height: 1;
  width: 2.2rem;
  height: 2.2rem;
  color: var(--ink);
  background: transparent;
  border: 2px solid var(--ink);
  border-radius: 14px 4px 16px 6px / 6px 16px 4px 14px;
  cursor: pointer;
}
.close:hover { background: var(--wash); }
.empty { margin: 1rem 0; font-size: 1.5rem; color: var(--line); }

.lines { list-style: none; margin: 0; padding: 0; flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: .9rem; }
.line {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: .75rem;
  padding: .6rem .75rem;
  background: #fff;
  border: 2px solid var(--ink);
  border-radius: 16px 5px 18px 6px / 6px 18px 5px 16px;
  box-shadow: 3px 3px 0 var(--soft);
}
.line svg { color: var(--ink); }
.line-info { display: flex; flex-direction: column; gap: .2rem; min-width: 0; }
.line-name { font-size: 1.4rem; line-height: 1.1; }
.qty { display: flex; align-items: center; gap: .5rem; font-size: 1rem; }
.qty button {
  width: 1.7rem;
  height: 1.7rem;
  line-height: 1;
  color: var(--ink);
  background: var(--wash);
  border: 1.5px solid var(--ink);
  border-radius: 50%;
  cursor: pointer;
}
.qty button:hover { background: var(--soft); }
.line .price { font-size: 1.4rem; }

.drawer-foot { display: flex; flex-direction: column; gap: .9rem; }
.total { display: flex; justify-content: space-between; font-size: 1.9rem; font-weight: 600; }
.checkout { width: 100%; font-size: 1.8rem; text-align: center; cursor: pointer; }
.checkout:disabled { opacity: .4; cursor: not-allowed; }

/* ---------- animations ---------- */
@keyframes draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes twinkle { 0%, 100% { opacity: .35; transform: scale(.85); } 50% { opacity: 1; transform: scale(1.05); } }

@media (max-width: 640px) {
  .sun { width: 5.5rem; }
  .s1 { top: 6rem; }
  .s2 { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .sun .rays, .spark, .ball path, .underline path { animation: none !important; }
  .drawer { transition: none; }
}
</style>

<route lang="yaml">
meta:
  layout: home
</route>
