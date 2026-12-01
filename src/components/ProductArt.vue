<script setup lang="ts">
defineProps<{
  art: string
}>()
</script>

<template>
  <svg class="product-art" viewBox="0 0 120 100" aria-hidden="true" focusable="false">
    <g v-html="art" />
  </svg>
</template>

<style scoped>
.product-art {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  filter: url(#rough);
}
.product-art :deep(*) {
  fill: none;
  stroke: #15803d;
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.product-art :deep(.fill) {
  fill: #bbf7d0;
}
</style>
