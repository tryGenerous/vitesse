<script setup lang="ts">
import { categories, products } from '~/data/products'

defineOptions({
  name: 'IndexPage',
})

useHead({
  title: 'Vitesse Sports',
})

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const formatPrice = (n: number) => money.format(n)

// category filter
const activeCategory = ref('All')
const visible = computed(() =>
  activeCategory.value === 'All'
    ? products
    : products.filter(p => p.category === activeCategory.value),
)

// cart (persisted in localStorage)
interface CartLine { id: string, qty: number }
const cart = useLocalStorage<CartLine[]>('vitesse-cart', [])
const cartOpen = ref(false)
const justAdded = ref<string | null>(null)
const orderPlaced = ref(false)

const lines = computed(() =>
  cart.value
    .map(l => ({ ...l, product: products.find(p => p.id === l.id) }))
    .filter((l): l is CartLine & { product: NonNullable<typeof l.product> } => !!l.product),
)
const count = computed(() => cart.value.reduce((sum, l) => sum + l.qty, 0))
const subtotal = computed(() => lines.value.reduce((sum, l) => sum + l.product.price * l.qty, 0))

function add(id: string) {
  orderPlaced.value = false
  const line = cart.value.find(l => l.id === id)
  if (line)
    line.qty++
  else
    cart.value.push({ id, qty: 1 })

  justAdded.value = id
  setTimeout(() => {
    if (justAdded.value === id)
      justAdded.value = null
  }, 900)
}

function change(id: string, delta: number) {
  const line = cart.value.find(l => l.id === id)
  if (!line)
    return
  line.qty += delta
  if (line.qty <= 0)
    remove(id)
}

function remove(id: string) {
  cart.value = cart.value.filter(l => l.id !== id)
}

function checkout() {
  // demo only: no payment is taken
  cart.value = []
  orderPlaced.value = true
  cartOpen.value = false
}
</script>

<template>
  <div class="shop">
    <!-- shared sketchy filter: wobbles hand-drawn strokes -->
    <svg class="sr-only" width="0" height="0" aria-hidden="true">
      <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>

    <header class="topbar">
      <a href="#top" class="brand">
        <svg viewBox="0 0 100 100" aria-hidden="true" class="brand-mark">
          <g class="ink" filter="url(#rough)">
            <circle pathLength="1" cx="50" cy="50" r="30" />
            <path pathLength="1" d="M50 8 L50 20" />
            <path pathLength="1" d="M50 80 L50 92" />
            <path pathLength="1" d="M8 50 L20 50" />
            <path pathLength="1" d="M80 50 L92 50" />
          </g>
        </svg>
        <span>Vitesse Sports</span>
      </a>

      <nav class="topnav">
        <a href="#shop">Shop</a>
        <a href="#categories">Categories</a>
      </nav>

      <button class="cart-toggle" type="button" :aria-label="`Open cart, ${count} items`" @click="cartOpen = true">
        <div i-carbon-shopping-cart class="cart-icon" />
        <span class="badge">{{ count }}</span>
      </button>
    </header>

    <section id="top" class="hero">
      <!-- doodles -->
      <svg class="doodle doodle-sun" viewBox="0 0 100 100" aria-hidden="true">
        <g class="ink" filter="url(#rough)">
          <path pathLength="1" d="M52 14 C 76 10, 90 28, 88 52 C 86 78, 68 90, 46 88 C 22 86, 10 68, 12 46 C 14 22, 30 14, 56 16" />
          <path pathLength="1" d="M50 2 L52 9" />
          <path pathLength="1" d="M50 98 L48 91" />
          <path pathLength="1" d="M2 50 L9 48" />
          <path pathLength="1" d="M98 52 L91 50" />
          <path pathLength="1" d="M17 17 L22 22" />
          <path pathLength="1" d="M83 85 L78 80" />
        </g>
      </svg>
      <svg class="doodle doodle-star" viewBox="0 0 100 100" aria-hidden="true">
        <path class="ink" filter="url(#rough)" pathLength="1" d="M50 6 L61 36 L94 37 L67 57 L77 90 L50 71 L23 91 L33 57 L6 37 L39 36 Z" />
      </svg>
      <svg class="doodle doodle-squiggle" viewBox="0 0 160 40" aria-hidden="true">
        <path class="ink" filter="url(#rough)" pathLength="1" d="M4 22 C 16 4, 28 4, 40 22 S 64 40, 76 22 S 100 4, 112 22 S 136 40, 156 18" />
      </svg>

      <p class="eyebrow">
        new season gear is in
      </p>
      <h1 class="headline">
        <span>Gear up</span> for the good stuff.
      </h1>
      <p class="lede">
        Bikes, shoes, balls and camp kit, picked by people who actually use them.
      </p>
      <a href="#shop" class="sketch-btn cta">Shop new arrivals</a>
    </section>

    <section id="categories" class="shop-section">
      <div class="section-head">
        <h2>The shop</h2>
        <div class="chips" role="tablist" aria-label="Categories">
          <button
            v-for="c in categories"
            :key="c"
            type="button"
            class="chip"
            :class="{ active: activeCategory === c }"
            :aria-selected="activeCategory === c"
            role="tab"
            @click="activeCategory = c"
          >
            {{ c }}
          </button>
        </div>
      </div>

      <p v-if="orderPlaced" class="notice">
        Thanks! Your order is placed (demo, nothing was charged).
      </p>

      <div id="shop" class="grid">
        <article v-for="p in visible" :key="p.id" class="item">
          <div class="thumb">
            <ProductArt :art="p.art" class="thumb-art" />
          </div>
          <div class="meta">
            <span class="tag">{{ p.category }}</span>
            <h3>{{ p.name }}</h3>
            <p class="blurb">
              {{ p.blurb }}
            </p>
          </div>
          <div class="row">
            <span class="price">{{ formatPrice(p.price) }}</span>
            <button class="sketch-btn small" type="button" @click="add(p.id)">
              {{ justAdded === p.id ? 'Added!' : 'Add to cart' }}
            </button>
          </div>
        </article>
      </div>
    </section>

    <!-- cart drawer -->
    <div class="overlay" :class="{ show: cartOpen }" @click="cartOpen = false" />
    <aside class="drawer" :class="{ open: cartOpen }" aria-label="Shopping cart">
      <div class="drawer-head">
        <h2>Your cart</h2>
        <button type="button" class="close" aria-label="Close cart" @click="cartOpen = false">
          <div i-carbon-close />
        </button>
      </div>

      <p v-if="!lines.length" class="empty">
        Nothing here yet. Go find some gear.
      </p>

      <ul v-else class="lines">
        <li v-for="l in lines" :key="l.id" class="line">
          <ProductArt :art="l.product.art" class="line-art" />
          <div class="line-info">
            <strong>{{ l.product.name }}</strong>
            <span>{{ formatPrice(l.product.price) }}</span>
          </div>
          <div class="qty">
            <button type="button" aria-label="Decrease" @click="change(l.id, -1)">
              -
            </button>
            <span>{{ l.qty }}</span>
            <button type="button" aria-label="Increase" @click="change(l.id, 1)">
              +
            </button>
          </div>
          <button type="button" class="remove" aria-label="Remove" @click="remove(l.id)">
            <div i-carbon-trash-can />
          </button>
        </li>
      </ul>

      <div class="drawer-foot">
        <div class="total">
          <span>Subtotal</span>
          <strong>{{ formatPrice(subtotal) }}</strong>
        </div>
        <button class="sketch-btn wide" type="button" :disabled="!lines.length" @click="checkout">
          Checkout
        </button>
        <p class="fineprint">
          Demo store: checkout does not take payment.
        </p>
      </div>
    </aside>
  </div>
</template>

<style scoped>
@font-face {
  font-family: 'Caveat';
  src: url('/fonts/caveat-400.woff2') format('woff2');
  font-weight: 400 700;
  font-display: swap;
}

.shop {
  position: relative;
  width: 100%;
  font-family: 'Caveat', 'Segoe Print', cursive;
  color: #14532d;
  text-align: left;
}

.ink {
  fill: none;
  stroke: #15803d;
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 0;
  animation: draw 1.6s cubic-bezier(0.6, 0.1, 0.3, 1) both;
}

/* ---------- top bar ---------- */
.topbar {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 1rem clamp(1rem, 4vw, 3rem);
  border-bottom: 2.5px solid #22c55e;
  background: rgba(255, 255, 255, 0.6);
}
.brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.8rem;
  font-weight: 700;
  color: #14532d;
  text-decoration: none;
}
.brand-mark {
  width: 36px;
  height: 36px;
  overflow: visible;
}
.brand-mark .ink {
  stroke-width: 4;
  animation-delay: 0.1s;
}
.topnav {
  display: flex;
  gap: 1.25rem;
  margin-left: auto;
  font-size: 1.35rem;
}
.topnav a {
  color: #166534;
  text-decoration: none;
  background-image: linear-gradient(transparent 75%, #86efac 75%);
}
.topnav a:hover {
  background-image: linear-gradient(transparent 55%, #4ade80 55%);
}
.cart-toggle {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  color: #14532d;
  background: #fff;
  border: 2px solid #22c55e;
  border-radius: 22px 8px 20px 10px / 10px 20px 8px 22px;
  cursor: pointer;
}
.cart-toggle:hover {
  background: #dcfce7;
}
.cart-icon {
  font-size: 1.5rem;
}
.badge {
  position: absolute;
  top: -8px;
  right: -8px;
  min-width: 22px;
  padding: 0 4px;
  font-size: 1rem;
  line-height: 22px;
  text-align: center;
  color: #fff;
  background: #16a34a;
  border-radius: 12px 6px 12px 6px;
}

/* ---------- hero ---------- */
.hero {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: clamp(3rem, 8vw, 6rem) 1.5rem clamp(3rem, 7vw, 5rem);
  overflow: hidden;
}
.doodle {
  position: absolute;
  overflow: visible;
  opacity: 0.85;
}
.doodle .ink {
  stroke-width: 2.5;
  stroke: #16a34a;
}
.doodle-sun {
  top: 8%;
  left: 6%;
  width: 110px;
  height: 110px;
  animation: spin 40s linear infinite;
}
.doodle-star {
  top: 12%;
  right: 8%;
  width: 90px;
  height: 90px;
  transform: rotate(-14deg);
}
.doodle-squiggle {
  bottom: 8%;
  left: 10%;
  width: 160px;
  height: 40px;
}
.eyebrow {
  margin: 0;
  font-size: 1.4rem;
  font-style: italic;
  color: #15803d;
}
.headline {
  margin: 0.25rem 0 0.5rem;
  font-size: clamp(3rem, 8vw, 5.5rem);
  line-height: 1.02;
  font-weight: 700;
  color: #14532d;
}
.headline span {
  position: relative;
  white-space: nowrap;
}
.headline span::after {
  content: '';
  position: absolute;
  left: -3%;
  right: -3%;
  bottom: 0.08em;
  height: 0.3em;
  background: #bbf7d0;
  border-radius: 4px 14px 6px 12px;
  z-index: -1;
}
.lede {
  max-width: 34rem;
  margin: 0 0 1.75rem;
  font-size: 1.5rem;
  color: #166534;
}
.cta {
  text-decoration: none;
  font-size: 1.7rem;
  padding: 0.5rem 2.5rem;
}

/* ---------- shared buttons ---------- */
.sketch-btn {
  display: inline-block;
  font-family: 'Caveat', cursive;
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: #fff;
  background: #16a34a;
  border: 2.5px solid #14532d;
  border-radius: 14px 26px 10px 24px / 24px 10px 26px 14px;
  box-shadow: 4px 5px 0 #bbf7d0;
  cursor: pointer;
  transition:
    transform 0.15s ease,
    background-color 0.2s ease,
    box-shadow 0.15s ease;
}
.sketch-btn:hover:not(:disabled) {
  background: #15803d;
  transform: rotate(-2deg) translateY(-2px);
  box-shadow: 6px 7px 0 #bbf7d0;
}
.sketch-btn:active:not(:disabled) {
  transform: translateY(2px);
  box-shadow: 2px 2px 0 #bbf7d0;
}
.sketch-btn:disabled {
  cursor: default;
  background: #dcfce7;
  color: #4ade80;
  border-color: #86efac;
  box-shadow: none;
}
.sketch-btn:focus-visible {
  outline: 2px dashed #15803d;
  outline-offset: 4px;
}
.sketch-btn.small {
  padding: 0.15rem 1rem;
  font-size: 1.25rem;
}
.sketch-btn.wide {
  width: 100%;
  padding: 0.4rem 1rem;
}

/* ---------- shop ---------- */
.shop-section {
  padding: 1rem clamp(1rem, 4vw, 3rem) 2rem;
}
.section-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
}
.section-head h2 {
  margin: 0;
  font-size: 2.8rem;
  font-weight: 700;
}
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.chip {
  padding: 0.1rem 0.9rem;
  font-family: 'Caveat', cursive;
  font-size: 1.25rem;
  color: #166534;
  background: #fff;
  border: 2px solid #86efac;
  border-radius: 16px 6px 14px 8px / 8px 14px 6px 16px;
  cursor: pointer;
  transition: background-color 0.15s ease;
}
.chip:hover {
  background: #dcfce7;
}
.chip.active {
  color: #fff;
  background: #15803d;
  border-color: #14532d;
}

.notice {
  margin: 0 0 1rem;
  padding: 0.5rem 1rem;
  font-size: 1.3rem;
  background: #dcfce7;
  border: 2px dashed #22c55e;
  border-radius: 10px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 1.75rem;
}

.item {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1rem 1.1rem 1.1rem;
  background: rgba(255, 255, 255, 0.7);
  border: 2.5px solid #22c55e;
  border-radius: 26px 10px 22px 8px / 10px 22px 8px 26px;
  box-shadow: 6px 7px 0 #bbf7d0;
  transition: transform 0.2s ease;
}
.item:hover {
  transform: rotate(-0.6deg) translateY(-3px);
}
.thumb {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 150px;
  background: #f0fdf4;
  border: 2px dashed #86efac;
  border-radius: 14px 6px 12px 8px;
}
.thumb-art {
  width: 150px;
  height: 125px;
}
.tag {
  font-size: 1.1rem;
  color: #16a34a;
  text-transform: lowercase;
}
.meta h3 {
  margin: 0.1rem 0 0.2rem;
  font-size: 1.7rem;
  line-height: 1.1;
}
.blurb {
  margin: 0;
  font-size: 1.2rem;
  color: #166534;
  opacity: 0.85;
}
.row {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}
.price {
  font-size: 1.8rem;
  font-weight: 700;
}

/* ---------- cart drawer ---------- */
.overlay {
  position: fixed;
  inset: 0;
  z-index: 20;
  background: rgba(20, 83, 45, 0.25);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s ease;
}
.overlay.show {
  opacity: 1;
  pointer-events: auto;
}
.drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 21;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: min(400px, 92vw);
  padding: 1.5rem;
  background: #f0fdf4;
  border-left: 2.5px solid #22c55e;
  box-shadow: -8px 0 0 #bbf7d0;
  transform: translateX(105%);
  transition: transform 0.3s cubic-bezier(0.6, 0.1, 0.3, 1);
}
.drawer.open {
  transform: translateX(0);
}
.drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.drawer-head h2 {
  margin: 0;
  font-size: 2.2rem;
}
.close {
  font-size: 1.6rem;
  color: #14532d;
  background: none;
  border: none;
  cursor: pointer;
}
.empty {
  font-size: 1.4rem;
  color: #166534;
}
.lines {
  flex: 1;
  overflow-y: auto;
  margin: 0;
  padding: 0;
  list-style: none;
}
.line {
  display: grid;
  grid-template-columns: 44px 1fr auto auto;
  align-items: center;
  gap: 0.6rem;
  padding: 0.6rem 0;
  border-bottom: 2px dashed #86efac;
}
.line-art {
  width: 44px;
  height: 36px;
}
.line-info {
  display: flex;
  flex-direction: column;
  font-size: 1.3rem;
}
.line-info span {
  color: #166534;
}
.qty {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 1.3rem;
}
.qty button {
  width: 26px;
  height: 26px;
  font-family: inherit;
  font-size: 1.2rem;
  color: #14532d;
  background: #fff;
  border: 2px solid #22c55e;
  border-radius: 50%;
  cursor: pointer;
}
.remove {
  font-size: 1.3rem;
  color: #16a34a;
  background: none;
  border: none;
  cursor: pointer;
}
.drawer-foot {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.total {
  display: flex;
  justify-content: space-between;
  font-size: 1.6rem;
}
.fineprint {
  margin: 0;
  font-size: 1.05rem;
  text-align: center;
  opacity: 0.7;
}

@keyframes draw {
  from {
    stroke-dashoffset: 1;
  }
  to {
    stroke-dashoffset: 0;
  }
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 720px) {
  .topnav {
    display: none;
  }
  .doodle-squiggle,
  .doodle-star {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ink,
  .doodle-sun {
    animation: none;
  }
  .item:hover {
    transform: none;
  }
}
</style>

<route lang="yaml">
meta:
  layout: home
</route>
