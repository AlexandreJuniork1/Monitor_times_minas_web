<template>
  <RouterLink :to="'/time/' + team.slug" class="team-card" :style="cardStyle">
    <div class="card-glow"></div>
    <div class="card-top">
      <div class="mascot" :style="{ animationDelay: delay + 's' }">{{ team.mascot_emoji }}</div>
      <img v-if="team.logo_url" :src="team.logo_url" :alt="team.name" class="team-logo" />
    </div>
    <div class="card-body">
      <h3>{{ team.full_name }}</h3>
      <p class="city">📍 {{ team.city }} · {{ team.founded_year }}</p>
      <p class="mascot-name">Mascote: <strong>{{ team.mascot }}</strong></p>
      <div class="stats">
        <span class="stat">📰 {{ team.news_count || 0 }} notícias</span>
      </div>
    </div>
  </RouterLink>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  team:  { type: Object, required: true },
  index: { type: Number, default: 0 },
})

const delay = computed(() => props.index * 0.15)

const cardStyle = computed(() => ({
  '--primary':   props.team.color_primary,
  '--secondary': props.team.color_secondary,
  '--text':      props.team.color_text,
}))
</script>

<style scoped>
.team-card {
  position: relative;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, var(--primary) 0%, color-mix(in srgb, var(--primary) 60%, #000) 100%);
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid rgba(255,255,255,0.1);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  animation: fadeInUp 0.5s ease both;
}
.team-card:hover {
  transform: translateY(-6px) scale(1.01);
  box-shadow: 0 16px 48px rgba(0,0,0,0.5), 0 0 0 1px var(--primary), 0 0 40px color-mix(in srgb, var(--primary) 30%, transparent);
}
.card-glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 80% 20%, rgba(255,255,255,0.08) 0%, transparent 60%);
  pointer-events: none;
}
.card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 1.25rem 1.25rem 0;
}
.mascot {
  font-size: 3.5rem;
  animation: mascotFloat 4s ease-in-out infinite;
  filter: drop-shadow(0 4px 8px rgba(0,0,0,0.4));
}
.team-logo {
  width: 60px;
  height: 60px;
  object-fit: contain;
  border-radius: 8px;
  opacity: 0.9;
}
.card-body {
  padding: 1rem 1.25rem 1.25rem;
  color: var(--text);
}
.card-body h3 { font-size: 1.05rem; font-weight: 800; margin-bottom: 0.35rem; }
.city { font-size: 0.8rem; opacity: 0.75; margin-bottom: 0.25rem; }
.mascot-name { font-size: 0.82rem; opacity: 0.85; margin-bottom: 0.75rem; }
.stats .stat { font-size: 0.82rem; opacity: 0.9; }
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes mascotFloat {
  0%, 100% { transform: translateY(0)     rotate(-3deg); }
  50%       { transform: translateY(-10px) rotate( 3deg); }
}
</style>
