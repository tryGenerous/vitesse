<script setup lang="ts">
import { useCartStore } from '~/stores/cart'

const cart = useCartStore()
</script>

<template>
  <div class="landing">
    <!-- shared SVG filter: gives every sketch line a hand-drawn wobble -->
    <svg width="0" height="0" aria-hidden="true" focusable="false" class="landing-defs">
      <defs>
        <filter id="pencil" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>

    <header class="landing-nav">
      <RouterLink to="/" class="landing-logo" title="Vitesse Sports">
        <svg viewBox="0 0 32 32" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#pencil)">
          <path d="M16 3 A13 13 0 1 0 16 29 A13 13 0 1 0 16 3 M16 11 L21 14.5 L19 20.5 L13 20.5 L11 14.5 Z M16 3 L16 11 M21 14.5 L28 12 M19 20.5 L22 27 M13 20.5 L10 27 M11 14.5 L4 12" />
        </svg>
        <span class="landing-brand">Vitesse <small>sports</small></span>
      </RouterLink>

      <nav class="landing-links">
        <RouterLink class="landing-link landing-text" to="/#shop">
          Shop
        </RouterLink>
        <RouterLink class="landing-link landing-text" to="/about">
          About
        </RouterLink>
        <button class="landing-link cart-btn" title="Cart" @click="cart.open()">
          <div i-carbon-shopping-cart />
          <span v-if="cart.count" class="cart-badge">{{ cart.count }}</span>
        </button>
      </nav>
    </header>

    <main class="landing-main">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.landing {
  --paper: #f6f9f3;
  --ink: #143b2b;
  --line: #2f6b50;
  --mid: #6fa586;
  --soft: #c4e0cf;
  --wash: #e2f0e7;

  min-height: 100vh;
  background-color: var(--paper);
  background-image:
    radial-gradient(circle at 1px 1px, rgba(20, 59, 43, .14) 1px, transparent 0);
  background-size: 26px 26px;
  color: var(--ink);
  font-family: 'DM Sans', ui-sans-serif, system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}
.landing-defs { position: absolute; width: 0; height: 0; overflow: hidden; }

.landing-nav {
  max-width: 64rem;
  margin: 0 auto;
  padding: 1.25rem 1.25rem 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.landing-logo {
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  color: var(--ink);
  text-decoration: none;
  transition: transform .3s cubic-bezier(.3, 1.4, .5, 1);
}
.landing-logo:hover { transform: rotate(-4deg) scale(1.04); }
.landing-brand {
  font-family: 'Caveat', cursive;
  font-size: 1.9rem;
  font-weight: 600;
  line-height: 1;
}
.landing-brand small { font-size: .9rem; color: var(--line); }

.landing-links { display: flex; align-items: center; gap: .4rem; }
.landing-link {
  min-width: 2.6rem;
  height: 2.6rem;
  padding: 0 .75rem;
  display: inline-grid;
  place-items: center;
  font-size: 1.35rem;
  color: var(--ink);
  text-decoration: none;
  background: transparent;
  border: 2px solid transparent;
  border-radius: 14px 4px 16px 6px / 6px 16px 4px 14px;
  cursor: pointer;
  transition: border-color .2s, background-color .2s, transform .2s;
}
.landing-text { font-family: 'Caveat', cursive; font-size: 1.5rem; }
.landing-link:hover {
  border-color: var(--ink);
  background: var(--wash);
  transform: rotate(-4deg);
}
.cart-btn { position: relative; }
.cart-badge {
  position: absolute;
  top: -.45rem;
  right: -.45rem;
  min-width: 1.4rem;
  height: 1.4rem;
  padding: 0 .3rem;
  display: grid;
  place-items: center;
  font-family: 'Caveat', cursive;
  font-size: 1rem;
  line-height: 1;
  color: var(--paper);
  background: var(--ink);
  border-radius: 50% 40% 55% 45%;
  transform: rotate(8deg);
}

.landing-main { padding: 0 1rem 3rem; }

@media (prefers-reduced-motion: reduce) {
  .landing-logo, .landing-link { transition: none; }
}
</style>
