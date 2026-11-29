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
</script>

<template>
  <div class="sketch min-h-[calc(100vh-10rem)] flex flex-col items-center justify-center gap-10">
    <!-- hidden SVG filter that roughens edges like pen-on-paper -->
    <div class="sketch-bg" aria-hidden="true" />

    <svg width="0" height="0" class="absolute" aria-hidden="true">
      <filter id="rough">
        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="3" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" />
      </filter>
    </svg>

    <!-- logo -->
    <div class="flex flex-col items-center gap-5">
      <div class="sketch-box sketch-logo h-28 w-28 flex items-center justify-center bg-stone-900">
        <div i-carbon-campsite class="text-6xl text-white" />
      </div>

      <div class="text-center">
        <a
          href="https://github.com/antfu/vitesse"
          target="_blank"
          rel="noreferrer"
          class="sketch-title inline-block bg-white px-4 text-6xl text-black no-underline"
        >
          Vitesse
        </a>
        <p class="mt-3 text-xl text-black">
          {{ t('intro.desc') }}
        </p>
        <p class="mx-auto mt-4 max-w-md text-lg text-black leading-snug">
          A little starter for making things fast: Vue 3 and Vite on the front,
          Pinia for state, UnoCSS for styling, and i18n ready out of the box.
          Type your name below and we'll say hi.
        </p>
        <div class="mt-4 flex flex-wrap justify-center gap-2 text-lg">
          <span class="sketch-chip border-2 bg-white px-3 py-1 text-black">Vue 3</span>
          <span class="sketch-chip bg-stone-200 px-3 py-1 text-black">Vite</span>
          <span class="sketch-chip bg-white px-3 py-1 text-black">UnoCSS</span>
          <span class="sketch-chip bg-stone-300 px-3 py-1 text-black">Pinia</span>
        </div>
      </div>
    </div>

    <!-- name card -->
    <div class="sketch-box sketch-card max-w-sm w-full flex flex-col gap-4 bg-white p-6 text-left">
      <label for="input" class="text-2xl text-black">
        {{ t('intro.whats-your-name') }}
      </label>

      <input
        id="input"
        v-model="name"
        type="text"
        autocomplete="off"
        :placeholder="t('intro.whats-your-name')"
        class="sketch-box sketch-input w-full bg-transparent px-4 py-2 text-xl text-black placeholder:text-stone-500 focus:outline-none"
        @keydown.enter="go"
      >

      <button
        class="sketch-box sketch-btn w-full bg-stone-900 px-4 py-2 text-2xl text-white disabled:cursor-not-allowed disabled:opacity-40"
        :disabled="!name"
        @click="go"
      >
        {{ t('button.go') }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.sketch-bg {
  position: fixed;
  inset: 0;
  z-index: -1;
  background-color: #ffffff;
  background-image: radial-gradient(circle at 1px 1px, #a8a29e 1px, transparent 0);
  background-size: 24px 24px;
}

.sketch {
  font-family: 'Caveat', 'Comic Sans MS', 'Segoe Print', cursive;
  color: #292524;
}

/* wobbly, uneven hand-drawn outlines */
.sketch-box {
  border: 3px solid #292524;
  border-radius: 255px 18px 225px 14px / 14px 225px 16px 255px;
  box-shadow: 4px 5px 0 0 rgba(41, 37, 36, 0.85);
  filter: url(#rough);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.sketch-chip {
  border: 2px solid #292524;
  border-radius: 255px 12px 200px 10px / 12px 200px 10px 255px;
  transform: rotate(-2deg);
}

.sketch-chip:nth-child(even) {
  transform: rotate(2deg);
}

.sketch-logo {
  border-radius: 18px 255px 16px 225px / 225px 16px 255px 18px;
}

.sketch-title {
  border: 3px solid #292524;
  border-radius: 14px 200px 12px 180px / 180px 14px 200px 12px;
  box-shadow: 3px 4px 0 0 rgba(41, 37, 36, 0.85);
  padding-top: 0;
  padding-bottom: 0;
  line-height: 1.2;
}

.sketch-card {
  transform: rotate(-0.6deg);
}

.sketch-input {
  border-radius: 12px 220px 10px 200px / 200px 10px 220px 12px;
}

.sketch-input:focus {
  background: #fef9c3;
  transform: rotate(0.4deg);
}

.sketch-btn {
  box-shadow: 4px 5px 0 0 rgba(41, 37, 36, 0.85);
  cursor: pointer;
}

.sketch-btn:hover:not(:disabled) {
  transform: rotate(-1deg) translateY(-2px);
}

.sketch-btn:active:not(:disabled) {
  transform: translate(2px, 3px);
  box-shadow: 1px 1px 0 0 rgba(41, 37, 36, 0.85);
}
</style>

<route lang="yaml">
meta:
  layout: home
</route>
