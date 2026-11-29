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
  <div class="relative min-h-[calc(100vh-10rem)] flex flex-col items-center justify-center gap-8">
    <!-- ambient background glow -->
    <div class="pointer-events-none absolute inset-0 -z-10">
      <div class="absolute left-1/2 top-1/4 h-72 w-72 rounded-full bg-teal-400/20 blur-3xl -translate-x-1/2 dark:bg-teal-500/10" />
      <div class="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl dark:bg-cyan-600/10" />
    </div>

    <!-- logo badge -->
    <div class="flex flex-col items-center gap-5">
      <div class="h-24 w-24 flex items-center justify-center rounded-3xl from-teal-400 to-cyan-600 bg-gradient-to-br shadow-2xl shadow-teal-500/40 ring-1 ring-white/30">
        <div i-carbon-campsite class="logo-spin text-5xl text-white" />
      </div>

      <div class="text-center">
        <a
          href="https://github.com/antfu/vitesse"
          target="_blank"
          rel="noreferrer"
          class="from-teal-500 to-cyan-500 bg-gradient-to-r bg-clip-text text-5xl text-transparent font-bold tracking-tight no-underline"
        >
          Vitesse
        </a>
        <p class="mt-2 text-sm text-gray-500 font-medium tracking-widest uppercase dark:text-gray-400">
          {{ t('intro.desc') }}
        </p>
      </div>
    </div>

    <!-- name card -->
    <div class="max-w-sm w-full flex flex-col gap-4 border border-gray-200 rounded-2xl bg-white/70 p-6 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-white/5">
      <label for="input" class="text-left text-sm text-gray-600 font-medium dark:text-gray-300">
        {{ t('intro.whats-your-name') }}
      </label>

      <input
        id="input"
        v-model="name"
        type="text"
        autocomplete="off"
        :placeholder="t('intro.whats-your-name')"
        class="w-full border border-gray-300 rounded-xl bg-transparent px-4 py-3 text-gray-800 transition dark:border-gray-600 focus:border-transparent dark:text-gray-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
        @keydown.enter="go"
      >

      <button
        class="w-full rounded-xl bg-teal-600 px-4 py-3 text-white font-semibold shadow-lg shadow-teal-600/30 transition active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-gray-400 hover:bg-teal-700 disabled:opacity-60 disabled:shadow-none hover:shadow-teal-700/40 dark:disabled:bg-gray-600"
        :disabled="!name"
        @click="go"
      >
        {{ t('button.go') }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.logo-spin {
  animation: logo-spin 4s linear infinite;
}

@keyframes logo-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .logo-spin {
    animation: none;
  }
}
</style>

<route lang="yaml">
meta:
  layout: home
</route>
