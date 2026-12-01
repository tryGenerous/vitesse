<template>
  <div class="sketch-page">
    <!-- SVG filter that gives every hand-drawn edge its wobble -->
    <svg class="sketch-defs" aria-hidden="true" width="0" height="0" focusable="false">
      <filter id="rough" x="-3%" y="-3%" width="106%" height="106%">
        <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="4" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>

    <main class="sketch-main">
      <RouterView />
      <TheFooter />
      <div class="layout-tag">
        [Home Layout]
      </div>
    </main>
  </div>
</template>

<style scoped>
.sketch-page {
  --ink: #2a0819;
  --ink-soft: #7a1446;
  --paper: #fff2f7;
  --pink: #ff4fa0;
  --pink-soft: #ffc2dc;

  min-height: 100vh;
  color: var(--ink);
  background-color: var(--paper);
  background-image: radial-gradient(circle at 1px 1px, rgba(255, 79, 160, 0.22) 1.2px, transparent 0);
  background-size: 22px 22px;
  overflow-x: hidden;
}

.sketch-defs {
  position: absolute;
  width: 0;
  height: 0;
}

.sketch-main {
  position: relative;
  min-height: 100vh;
  padding: 2.5rem 1rem 2rem;
  box-sizing: border-box;
  text-align: center;
  color: var(--ink);
}

.layout-tag {
  margin-top: 1.25rem;
  font-size: 0.875rem;
  color: var(--ink-soft);
  opacity: 0.7;
}

/* footer icons, inked */
.sketch-main :deep(nav a) {
  color: var(--ink);
  font-size: 1.6rem;
  transition:
    transform 0.2s ease,
    color 0.2s ease;
}
.sketch-main :deep(nav a:hover) {
  color: var(--pink);
  transform: rotate(-8deg) scale(1.15);
}
.sketch-main :deep(nav a:focus-visible) {
  outline: 3px dashed var(--pink);
  outline-offset: 4px;
}
</style>
