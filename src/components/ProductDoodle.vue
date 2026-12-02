<script setup lang="ts">
defineProps<{ kind: string }>()
</script>

<template>
  <svg viewBox="0 0 120 100" class="h-full w-full" fill="none" stroke="#1f3d2b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    <template v-if="kind === 'ball'">
      <circle cx="60" cy="50" r="36" fill="#cfe3c4" />
      <path d="M60 36 L72 45 L67 59 L53 59 L48 45Z" fill="#3f7a52" />
      <path d="M60 36 V15 M72 45 L92 38 M67 59 L80 76 M53 59 L40 76 M48 45 L28 38" />
    </template>
    <template v-else-if="kind === 'shoe'">
      <path d="M12 68 C12 50 20 40 30 36 L42 48 C52 52 66 46 70 40 C84 44 108 56 108 68 Z" fill="#cfe3c4" />
      <path d="M10 68 H110 V78 H10Z" fill="#3f7a52" />
      <path d="M46 52 L52 44 M56 52 L62 44" />
    </template>
    <template v-else-if="kind === 'racket'">
      <ellipse cx="50" cy="38" rx="28" ry="30" fill="#cfe3c4" transform="rotate(-30 50 38)" />
      <path d="M32 24 L66 52 M42 14 L76 42 M28 38 L56 62 M50 10 L74 30" stroke-width="1.8" />
      <path d="M62 62 L98 92" stroke-width="6" />
      <circle cx="98" cy="30" r="9" fill="#3f7a52" />
    </template>
    <template v-else-if="kind === 'dumbbell'">
      <path d="M38 50 H82" stroke-width="6" />
      <rect x="22" y="30" width="16" height="40" rx="4" fill="#3f7a52" />
      <rect x="82" y="30" width="16" height="40" rx="4" fill="#3f7a52" />
      <rect x="10" y="38" width="12" height="24" rx="3" fill="#cfe3c4" />
      <rect x="98" y="38" width="12" height="24" rx="3" fill="#cfe3c4" />
    </template>
    <template v-else-if="kind === 'bottle'">
      <rect x="48" y="8" width="24" height="12" rx="3" fill="#3f7a52" />
      <path d="M50 20 H70 V28 C84 34 84 44 84 52 V86 C84 92 80 94 76 94 H44 C40 94 36 92 36 86 V52 C36 44 36 34 50 28Z" fill="#cfe3c4" />
      <path d="M36 62 H84 M36 74 H84" stroke-dasharray="4 6" />
    </template>
    <template v-else-if="kind === 'mat'">
      <path d="M20 40 H100 V60 H20Z" fill="#cfe3c4" />
      <ellipse cx="100" cy="50" rx="8" ry="10" fill="#3f7a52" />
      <ellipse cx="100" cy="50" rx="2" ry="3" />
      <path d="M30 50 H85" stroke-dasharray="3 7" />
    </template>
    <template v-else-if="kind === 'helmet'">
      <path d="M18 66 C18 30 40 18 62 18 C86 18 104 38 104 66 Z" fill="#cfe3c4" />
      <path d="M14 66 H110 V74 H14Z" fill="#3f7a52" />
      <path d="M44 24 C40 40 40 54 44 66 M62 18 V66 M80 24 C84 40 84 54 80 66" />
    </template>
    <template v-else-if="kind === 'bike'">
      <circle cx="28" cy="68" r="20" fill="#cfe3c4" />
      <circle cx="94" cy="68" r="20" fill="#cfe3c4" />
      <path d="M28 68 L50 36 H78 L94 68 M50 36 L62 68 L28 68 M62 68 L78 36 M44 28 H56 M74 28 L80 36" />
      <circle cx="62" cy="68" r="4" fill="#3f7a52" />
    </template>
  </svg>
</template>
