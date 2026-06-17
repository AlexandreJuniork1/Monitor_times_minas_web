<template>
  <div class="skeleton-card">
    <div class="sk sk-image"></div>
    <div class="sk-body">
      <div class="sk sk-badge"></div>
      <div class="sk sk-title"></div>
      <div class="sk sk-title short"></div>
      <div class="sk sk-text"></div>
      <div class="sk sk-text shorter"></div>
    </div>
  </div>
</template>

<style scoped>
.skeleton-card {
  background: #fff;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid #e8e8e8;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
}
.sk {
  background: linear-gradient(90deg, #f0f0f0 25%, #e8e8e8 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.6s infinite;
  border-radius: 6px;
}
.sk-image   { height: 200px; border-radius: 0; }
.sk-body    { padding: 1rem; display: flex; flex-direction: column; gap: 0.7rem; }
.sk-badge   { height: 20px; width: 75px; border-radius: 20px; }
.sk-title   { height: 16px; }
.sk-title.short   { width: 60%; }
.sk-text    { height: 12px; }
.sk-text.shorter  { width: 40%; }
@keyframes shimmer {
  0%   { background-position: -200% 0; }
  100% { background-position:  200% 0; }
}
</style>
