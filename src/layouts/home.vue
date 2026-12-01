<template>
  <main class="sketch-home">
    <div class="sketch-paper" aria-hidden="true" />
    <RouterView />
    <TheFooter />
    <div class="sketch-label">
      [Home Layout]
    </div>
  </main>
</template>

<style scoped>
.sketch-home {
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  overflow-x: hidden;
  font-family: 'Caveat', 'Segoe Print', cursive;
  color: #14532d;
  background-color: #f0fdf4;
  background-image:
    radial-gradient(circle at 15% 12%, #d9f5e4 0, transparent 38%),
    radial-gradient(circle at 88% 88%, #bfeccf 0, transparent 42%);
}

/* paper grain */
.sketch-paper {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.35;
  mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.1  0 0 0 0 0.5  0 0 0 0 0.2  0 0 0 0.35 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}

.sketch-label {
  padding: 1.5rem 0 0.5rem;
  font-size: 0.9rem;
  opacity: 0.5;
  text-align: center;
}

/* green footer icons */
.sketch-home :deep(nav) {
  color: #166534;
  font-family: 'Caveat', cursive;
}
.sketch-home :deep(.icon-btn) {
  color: #15803d;
  opacity: 0.8;
}
.sketch-home :deep(.icon-btn:hover) {
  color: #14532d;
  opacity: 1;
}
</style>
