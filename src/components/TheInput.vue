<script setup lang="ts">
const { modelValue } = defineModels<{
  modelValue: string
}>()
</script>

<template>
  <input
    id="input"
    v-model="modelValue"
    v-bind="$attrs"
    type="text"
    class="sketch-input"
  >
</template>

<style scoped>
.sketch-input {
  width: 280px;
  padding: 0.4rem 1rem;
  text-align: center;
  font-size: 1.3rem;
  font-family: inherit;
  color: var(--g-dark);
  background: #fbfdf8;
  border: 3px solid var(--g-dark);
  border-radius: 12px 40px 14px 36px / 36px 14px 40px 12px;
  outline: none;
  transition: box-shadow 0.15s;
}
.sketch-input::placeholder { color: #7da588; }
.sketch-input:focus { box-shadow: 4px 4px 0 var(--g-mid); }
</style>
