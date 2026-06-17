<template>
  <div class="live-indicator">
    <span class="dot"></span>
    <span class="label">AO VIVO</span>
  </div>
</template>

<style scoped>
.live-indicator {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background: #fff0f0;
  border: 1px solid #fcc;
  border-radius: 3px;
  padding: 0.18rem 0.6rem;
}
.dot {
  width: 7px;
  height: 7px;
  background: #ef4444;
  border-radius: 50%;
  animation: livePulse 1.6s ease-in-out infinite;
}
.label {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #ef4444;
}
@keyframes livePulse {
  0%, 100% { box-shadow: 0 0 0 0   rgba(239,68,68,0.7); }
  50%       { box-shadow: 0 0 0 6px rgba(239,68,68,0);   }
}
</style>
