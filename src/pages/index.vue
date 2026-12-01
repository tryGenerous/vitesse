<script setup lang="ts">
defineOptions({
  name: 'IndexPage',
})
const user = useUserStore()
const name = ref(user.savedName)

const router = useRouter()
function go() {
  if (name.value)
    router.push(`/hi/${encodeURIComponent(name.value)}`)
}

const { t } = useI18n()
useHead({
  title: () => t('button.home'),
})

// ---- shop content (demo data) ----
const cart = ref(0)
const added = ref<string | null>(null)
function addToCart(productName: string) {
  cart.value++
  added.value = productName
  setTimeout(() => {
    if (added.value === productName)
      added.value = null
  }, 1400)
}

const products = [
  { name: 'Doodle Tote', price: 18, icon: 'i-carbon-shopping-bag', note: 'Heavy cotton, pink ink print', tag: 'Best seller' },
  { name: 'Sketch Mug', price: 14, icon: 'i-carbon-cafe', note: '350 ml, dishwasher safe', tag: 'New' },
  { name: 'Sticker Pack', price: 6, icon: 'i-carbon-bee', note: '12 waterproof vinyl stickers', tag: '' },
  { name: 'Campsite Sketchbook', price: 22, icon: 'i-carbon-notebook', note: 'A5, 120 gsm, dotted pages', tag: 'Staff pick' },
]

const perks = [
  { icon: 'i-carbon-delivery-truck', title: 'Free shipping', text: 'On all orders over $40' },
  { icon: 'i-carbon-renew', title: '30-day returns', text: 'No questions, no fuss' },
  { icon: 'i-carbon-sprout', title: 'Plant-based inks', text: 'Printed by small local studios' },
  { icon: 'i-carbon-security', title: 'Secure checkout', text: 'Encrypted and quick' },
]

const reviews = [
  { who: 'Mara K.', text: 'The tote is sturdier than I expected and the pink ink is even prettier in person.' },
  { who: 'Jonas P.', text: 'Bought the sketchbook for my daily doodles. The dotted pages are perfect.' },
  { who: 'Ines R.', text: 'Fast delivery, lovely packaging, and the stickers survived a rainy hike.' },
]

const faqs = [
  { q: 'How long does shipping take?', a: 'Most orders leave our studio within 2 business days and arrive in 3 to 5 days.' },
  { q: 'Can I return something I don\'t love?', a: 'Yes. You have 30 days from delivery to send items back for a full refund.' },
  { q: 'Do you ship internationally?', a: 'We ship to most countries in Europe and North America. Rates are shown at checkout.' },
  { q: 'Are the products handmade?', a: 'Designs are drawn by hand and printed in small batches, so every run is a little different.' },
]

const email = ref('')
const subscribed = ref(false)
function subscribe() {
  if (email.value.includes('@')) {
    subscribed.value = true
    email.value = ''
  }
}
</script>

<template>
  <section class="shop font-pen">
    <nav class="topbar" aria-label="Shop">
      <a class="logo font-hand" href="#top">Vitesse</a>
      <div class="topbar-links">
        <a href="#products">Shop</a>
        <a href="#reviews">Reviews</a>
        <a href="#faq">FAQ</a>
        <a href="#newsletter">Newsletter</a>
      </div>
      <button class="cart-btn font-hand" :aria-label="`Cart, ${cart} items`">
        <span i-carbon-shopping-cart />
        <span class="cart-count">{{ cart }}</span>
      </button>
    </nav>

    <div class="announce">
      Free shipping over &#36;40 &middot; Handmade in small batches &middot; Rated 4.9 by 2,000+ doodlers
    </div>

    <div id="top" class="hero-wrap">
      <!-- hand-drawn sparkles -->
      <svg class="doodle sparkle s1" viewBox="0 0 40 40" aria-hidden="true">
        <path d="M20 3 C22 14 26 18 37 20 C26 22 22 26 20 37 C18 26 14 22 3 20 C14 18 18 14 20 3 Z" />
      </svg>
      <svg class="doodle sparkle s2" viewBox="0 0 40 40" aria-hidden="true">
        <path d="M20 6 C21 15 25 19 34 20 C25 21 21 25 20 34 C19 25 15 21 6 20 C15 19 19 15 20 6 Z" />
      </svg>
      <svg class="doodle squiggle s3" viewBox="0 0 90 30" aria-hidden="true">
        <path d="M3 18 C12 4, 22 4, 30 16 S 48 28, 56 14 S 74 4, 87 12" />
      </svg>

      <header class="hero">
        <div class="badge">
          <svg class="badge-ring" viewBox="0 0 200 200" aria-hidden="true">
            <path d="M100 12 C160 6 192 50 188 100 C184 156 140 190 96 186 C44 182 10 146 14 98 C18 46 52 14 110 17" />
            <path class="ring-2" d="M104 22 C152 24 180 62 178 104 C174 150 136 178 98 176 C54 172 24 140 26 100" />
          </svg>
          <div class="badge-icon" i-carbon-campsite />
        </div>

        <h1 class="title font-hand">
          <a rel="noreferrer" href="https://github.com/antfu/vitesse" target="_blank">Vitesse</a>
        </h1>
        <svg class="underline" viewBox="0 0 320 26" aria-hidden="true">
          <path d="M6 16 C 60 4, 110 22, 160 12 S 260 4, 314 14" />
          <path class="thin" d="M24 22 C 90 14, 200 24, 292 18" />
        </svg>

        <p class="desc">
          <em>{{ t('intro.desc') }}</em>
        </p>
        <p class="tagline">
          Hand-drawn goods for everyday adventures.
        </p>
      </header>

      <div class="sk form-card">
        <label class="card-label font-hand" for="input">{{ t('intro.whats-your-name') }}</label>

        <TheInput
          v-model="name"
          class="ink-input"
          :placeholder="t('intro.whats-your-name')"
          autocomplete="false"
          @keydown.enter="go"
        />

        <button
          class="ink-btn font-hand"
          :disabled="!name"
          @click="go"
        >
          {{ t('button.go') }}
        </button>
        <p class="form-note">
          Enter your name for a personal welcome.
        </p>

        <svg class="arrow" viewBox="0 0 120 70" aria-hidden="true">
          <path d="M6 10 C 30 60, 80 66, 110 30" />
          <path d="M96 26 L110 30 L106 42" />
        </svg>
      </div>
    </div>

    <!-- products -->
    <section id="products" class="block">
      <div class="section-head">
        <h2 class="font-hand">
          Best sellers
        </h2>
        <p>Little things we drew, printed and packed ourselves.</p>
      </div>
      <div class="product-grid">
        <article v-for="p in products" :key="p.name" class="sk product">
          <span v-if="p.tag" class="tag font-hand">{{ p.tag }}</span>
          <div class="product-art">
            <div :class="p.icon" class="product-icon" />
          </div>
          <h3 class="font-hand">
            {{ p.name }}
          </h3>
          <p class="note">
            {{ p.note }}
          </p>
          <div class="product-foot">
            <span class="price font-hand">&#36;{{ p.price }}</span>
            <button class="ink-btn small font-hand" @click="addToCart(p.name)">
              {{ added === p.name ? 'Added!' : 'Add to cart' }}
            </button>
          </div>
        </article>
      </div>
    </section>

    <!-- perks -->
    <section class="perks block">
      <div v-for="p in perks" :key="p.title" class="perk">
        <div :class="p.icon" class="perk-icon" />
        <h3 class="font-hand">
          {{ p.title }}
        </h3>
        <p>{{ p.text }}</p>
      </div>
    </section>

    <!-- reviews -->
    <section id="reviews" class="block">
      <div class="section-head">
        <h2 class="font-hand">
          Loved by doodlers
        </h2>
        <p class="stars" aria-label="Rated 4.9 out of 5">
          &#9733;&#9733;&#9733;&#9733;&#9733; <span>4.9 / 5</span>
        </p>
      </div>
      <div class="review-grid">
        <figure v-for="r in reviews" :key="r.who" class="sk review">
          <blockquote>&ldquo;{{ r.text }}&rdquo;</blockquote>
          <figcaption class="font-hand">
            &mdash; {{ r.who }}
          </figcaption>
        </figure>
      </div>
    </section>

    <!-- faq -->
    <section id="faq" class="faq block">
      <div class="section-head">
        <h2 class="font-hand">
          Questions
        </h2>
      </div>
      <details v-for="f in faqs" :key="f.q" class="sk-line">
        <summary class="font-hand">
          {{ f.q }}
          <span i-carbon-chevron-down class="chev" />
        </summary>
        <p>{{ f.a }}</p>
      </details>
    </section>

    <!-- newsletter -->
    <section id="newsletter" class="block">
      <div class="sk news">
        <h2 class="font-hand">
          Get 10% off your first order
        </h2>
        <p>Sign up for new drops, sketches and the occasional wobbly newsletter.</p>
        <form v-if="!subscribed" class="news-form" @submit.prevent="subscribe">
          <input
            v-model="email"
            type="email"
            required
            placeholder="you@example.com"
            aria-label="Email address"
            class="plain-input"
          >
          <button class="ink-btn small font-hand" type="submit">
            Subscribe
          </button>
        </form>
        <p v-else class="thanks font-hand">
          Thanks! Check your inbox for your code.
        </p>
      </div>
    </section>

    <!-- shop footer -->
    <footer class="shop-footer">
      <div class="foot-cols">
        <div>
          <h4 class="font-hand">
            Shop
          </h4>
          <a href="#products">All products</a>
          <a href="#products">New arrivals</a>
          <a href="#products">Gift cards</a>
        </div>
        <div>
          <h4 class="font-hand">
            Help
          </h4>
          <a href="#faq">Shipping</a>
          <a href="#faq">Returns</a>
          <a href="mailto:hello@example.com">Contact</a>
        </div>
        <div>
          <h4 class="font-hand">
            Company
          </h4>
          <a href="https://github.com/antfu/vitesse" target="_blank" rel="noreferrer">About</a>
          <a href="#newsletter">Journal</a>
          <a href="#newsletter">Careers</a>
        </div>
      </div>
      <p class="copy">
        &copy; {{ new Date().getFullYear() }} Vitesse Doodle Co. &middot; Drawn by hand.
      </p>
    </footer>
  </section>
</template>

<style scoped>
.shop {
  position: relative;
  width: min(1080px, 100%);
  margin: 0 auto;
  color: var(--ink);
  font-size: 1.3rem;
}

/* ---------- shared sketch box: wobbly border + offset pink shadow ---------- */
.sk {
  position: relative;
  isolation: isolate;
}
.sk::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -2;
  background: #fffafc;
  border: 3px solid var(--ink);
  border-radius: 255px 18px 225px 20px / 20px 225px 16px 255px;
  filter: url(#rough);
  pointer-events: none;
}
.sk::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -3;
  transform: translate(8px, 8px);
  background: var(--pink);
  border-radius: 255px 18px 225px 20px / 20px 225px 16px 255px;
  filter: url(#rough);
  pointer-events: none;
}

/* ---------- doodles ---------- */
.doodle {
  position: absolute;
  fill: none;
  stroke: var(--ink);
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  filter: url(#rough);
  pointer-events: none;
}
.doodle.sparkle {
  fill: var(--pink);
  stroke-width: 2;
}
.s1 {
  width: 54px;
  top: 14%;
  left: 0;
  transform: rotate(-12deg);
}
.s2 {
  width: 34px;
  top: 30%;
  right: 0;
  transform: rotate(10deg);
}
.s3 {
  width: 110px;
  bottom: 4%;
  left: 0;
  stroke: var(--pink);
  stroke-width: 4;
}

/* ---------- top bar ---------- */
.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.5rem 0.25rem;
  border-bottom: 3px solid var(--ink);
  font-size: 1.15rem;
}
.logo {
  font-size: 2rem;
  font-weight: 700;
  color: var(--ink);
  text-decoration: none;
}
.topbar-links {
  display: flex;
  gap: 1.5rem;
}
.topbar-links a,
.foot-cols a,
.copy {
  color: var(--ink);
  text-decoration: none;
  background-image: linear-gradient(var(--pink), var(--pink));
  background-size: 0 3px;
  background-repeat: no-repeat;
  background-position: 0 100%;
  transition: background-size 0.25s ease;
}
.topbar-links a:hover,
.foot-cols a:hover {
  background-size: 100% 3px;
}
.cart-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem 0.75rem;
  font-size: 1.4rem;
  color: var(--ink);
  background: var(--pink-soft);
  border: 2.5px solid var(--ink);
  border-radius: 255px 12px 225px 14px / 14px 225px 12px 255px;
  cursor: pointer;
}
.cart-count {
  min-width: 1.5em;
  text-align: center;
  font-weight: 700;
}

.announce {
  margin: 1rem auto 0;
  padding: 0.35rem 1rem;
  width: fit-content;
  max-width: 100%;
  text-align: center;
  font-size: 1.05rem;
  color: #fff2f7;
  background: var(--ink);
  border-radius: 255px 14px 225px 16px / 16px 225px 14px 255px;
}

/* ---------- hero ---------- */
.hero-wrap {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2.5rem 0 1rem;
}
.hero {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.badge {
  position: relative;
  width: 150px;
  height: 150px;
  display: grid;
  place-items: center;
  margin-bottom: 0.5rem;
  background-image: repeating-linear-gradient(-45deg, var(--pink-soft) 0 2px, transparent 2px 11px);
  border-radius: 50%;
}
.badge-ring {
  position: absolute;
  inset: -6px;
  width: calc(100% + 12px);
  height: calc(100% + 12px);
  fill: none;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linecap: round;
  filter: url(#rough);
}
.badge-ring .ring-2 {
  stroke: var(--pink);
  stroke-width: 2.5;
}
.badge-icon {
  font-size: 4rem;
  color: var(--ink);
  transform: rotate(-6deg);
}
.title {
  margin: 0;
  font-weight: 700;
  font-size: clamp(4.5rem, 14vw, 8rem);
  line-height: 0.95;
  color: var(--ink);
  text-shadow: 5px 5px 0 var(--pink-soft);
}
.title a {
  color: inherit;
  text-decoration: none;
  display: inline-block;
  transition: transform 0.25s ease;
}
.title a:hover {
  transform: rotate(-2deg) scale(1.03);
}
.title a:focus-visible {
  outline: 3px dashed var(--pink);
  outline-offset: 8px;
  border-radius: 6px;
}
.underline {
  width: min(320px, 80vw);
  height: 26px;
  margin-top: -0.25rem;
  fill: none;
  stroke: var(--pink);
  stroke-width: 6;
  stroke-linecap: round;
  filter: url(#rough);
}
.underline .thin {
  stroke: var(--ink);
  stroke-width: 2.5;
}
.desc {
  margin: 1rem 0 0;
  font-size: 1.5rem;
  color: var(--ink-soft);
}
.desc em {
  font-style: normal;
}
.tagline {
  margin: 0.25rem 0 0;
  font-size: 1.1rem;
  color: var(--ink-soft);
}

/* ---------- form card ---------- */
.form-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  margin-top: 2.5rem;
  padding: 2rem 2.5rem 2.25rem;
  min-width: min(440px, 88vw);
}
.card-label {
  font-size: 2rem;
  font-weight: 700;
}
.form-note {
  margin: 0;
  font-size: 1rem;
  color: var(--ink-soft);
}
:deep(.ink-input) {
  width: min(320px, 80vw) !important;
  padding: 0.5rem 0.25rem !important;
  font-family: 'Patrick Hand', cursive;
  font-size: 1.8rem;
  color: var(--ink) !important;
  background: transparent !important;
  border: none !important;
  border-bottom: 3px solid var(--ink) !important;
  border-radius: 0 !important;
  outline: none;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;
}
:deep(.ink-input::placeholder) {
  color: #b5295f;
  opacity: 1;
}
:deep(.ink-input:focus) {
  border-bottom-color: var(--pink) !important;
  background: var(--pink-soft) !important;
}

/* ---------- buttons ---------- */
.ink-btn {
  position: relative;
  padding: 0.5rem 2.5rem;
  font-size: 1.9rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #fff2f7;
  background: var(--ink);
  border: none;
  border-radius: 255px 14px 225px 16px / 16px 225px 14px 255px;
  box-shadow: 5px 5px 0 var(--pink);
  cursor: pointer;
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;
}
.ink-btn.small {
  padding: 0.25rem 1.1rem;
  font-size: 1.3rem;
}
.ink-btn:hover:not(:disabled) {
  transform: rotate(-2deg) translate(-2px, -2px);
  box-shadow: 8px 8px 0 var(--pink);
}
.ink-btn:active:not(:disabled) {
  transform: translate(3px, 3px);
  box-shadow: 2px 2px 0 var(--pink);
}
.ink-btn:focus-visible {
  outline: 3px dashed var(--pink);
  outline-offset: 5px;
}
.ink-btn:disabled {
  background: #d9719f;
  cursor: default;
  box-shadow: none;
}
.arrow {
  position: absolute;
  right: -92px;
  bottom: -40px;
  width: 110px;
  fill: none;
  stroke: var(--ink);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  filter: url(#rough);
  pointer-events: none;
}

/* ---------- sections ---------- */
.block {
  margin-top: 4.5rem;
}
.section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
  margin-bottom: 1.5rem;
}
.section-head h2,
.news h2 {
  margin: 0;
  font-size: 3rem;
  font-weight: 700;
  line-height: 1;
}
.section-head p {
  margin: 0;
  color: var(--ink-soft);
}
.stars {
  color: var(--pink) !important;
  font-size: 1.4rem;
  letter-spacing: 0.1em;
}
.stars span {
  color: var(--ink);
  letter-spacing: normal;
  font-size: 1.1rem;
}

/* products */
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 2.25rem 1.75rem;
}
.product {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 1.5rem 1.25rem 1.25rem;
  text-align: left;
}
.product-art {
  display: grid;
  place-items: center;
  height: 130px;
  margin-bottom: 0.5rem;
  background-image: repeating-linear-gradient(-45deg, var(--pink-soft) 0 2px, transparent 2px 11px);
  border: 2.5px dashed var(--ink);
  border-radius: 12px 40px 10px 36px;
}
.product-icon {
  font-size: 4.5rem;
  color: var(--ink);
  transition: transform 0.3s ease;
}
.product:hover .product-icon {
  transform: rotate(-8deg) scale(1.08);
}
.product h3 {
  margin: 0;
  font-size: 1.9rem;
  font-weight: 700;
  line-height: 1.1;
}
.note {
  margin: 0;
  font-size: 1.05rem;
  color: var(--ink-soft);
}
.product-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 0.75rem;
}
.price {
  font-size: 2rem;
  font-weight: 700;
}
.tag {
  position: absolute;
  top: -12px;
  right: 14px;
  z-index: 2;
  padding: 0 0.6rem;
  font-size: 1.1rem;
  color: var(--ink);
  background: var(--pink);
  border: 2px solid var(--ink);
  border-radius: 255px 10px 225px 12px / 12px 225px 10px 255px;
  transform: rotate(4deg);
}

/* perks */
.perks {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  text-align: center;
  padding: 1.5rem 0;
  border-top: 3px dashed var(--ink);
  border-bottom: 3px dashed var(--ink);
}
.perk p {
  margin: 0.25rem 0 0;
  font-size: 1.05rem;
  color: var(--ink-soft);
}
.perk h3 {
  margin: 0.4rem 0 0;
  font-size: 1.6rem;
  font-weight: 700;
}
.perk-icon {
  font-size: 2.5rem;
  color: var(--pink);
  stroke: var(--ink);
}

/* reviews */
.review-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 2rem 1.75rem;
}
.review {
  margin: 0;
  padding: 1.5rem 1.5rem 1.25rem;
  text-align: left;
}
.review blockquote {
  margin: 0;
  font-size: 1.3rem;
  line-height: 1.35;
}
.review figcaption {
  margin-top: 0.75rem;
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--ink-soft);
}

/* faq */
.faq {
  max-width: 760px;
  margin-left: auto;
  margin-right: auto;
}
.sk-line {
  margin-bottom: 0.9rem;
  padding: 0.75rem 1.1rem;
  border: 2.5px solid var(--ink);
  border-radius: 255px 14px 225px 16px / 16px 225px 14px 255px;
  background: #fffafc;
  text-align: left;
}
.sk-line[open] {
  background: var(--pink-soft);
}
.sk-line summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  cursor: pointer;
  font-size: 1.6rem;
  font-weight: 700;
  list-style: none;
}
.sk-line summary::-webkit-details-marker {
  display: none;
}
.sk-line summary:focus-visible {
  outline: 3px dashed var(--pink);
  outline-offset: 4px;
}
.chev {
  flex-shrink: 0;
  font-size: 1.3rem;
  transition: transform 0.25s ease;
}
.sk-line[open] .chev {
  transform: rotate(180deg);
}
.sk-line p {
  margin: 0.5rem 0 0.25rem;
  font-size: 1.15rem;
  color: var(--ink);
}

/* newsletter */
.news {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
  padding: 2.5rem 2rem;
  text-align: center;
}
.news p {
  margin: 0;
  color: var(--ink-soft);
}
.news-form {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 0.5rem;
}
.plain-input {
  width: min(340px, 70vw);
  padding: 0.4rem 0.9rem;
  font-family: 'Patrick Hand', cursive;
  font-size: 1.3rem;
  color: var(--ink);
  background: #fff;
  border: 2.5px solid var(--ink);
  border-radius: 255px 12px 225px 14px / 14px 225px 12px 255px;
  outline: none;
}
.plain-input:focus {
  box-shadow: 4px 4px 0 var(--pink);
}
.thanks {
  margin-top: 0.5rem;
  font-size: 1.6rem;
  color: var(--ink) !important;
}

/* shop footer */
.shop-footer {
  margin-top: 4.5rem;
  padding: 2rem 0 1rem;
  border-top: 3px solid var(--ink);
}
.foot-cols {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 1.5rem;
  text-align: left;
}
.foot-cols h4 {
  margin: 0 0 0.4rem;
  font-size: 1.7rem;
  font-weight: 700;
}
.foot-cols a {
  display: block;
  width: fit-content;
  margin-bottom: 0.25rem;
  font-size: 1.1rem;
}
.copy {
  margin: 2rem 0 0;
  font-size: 1rem;
  text-align: center;
  color: var(--ink-soft);
  background: none;
}

@media (max-width: 720px) {
  .topbar-links {
    display: none;
  }
  .arrow {
    display: none;
  }
  .s1,
  .s2,
  .s3 {
    display: none;
  }
  .form-card {
    padding: 1.75rem 1.5rem 2rem;
    min-width: 0;
    width: 88vw;
  }
  .section-head h2,
  .news h2 {
    font-size: 2.4rem;
  }
}
</style>

<route lang="yaml">
meta:
  layout: home
</route>
