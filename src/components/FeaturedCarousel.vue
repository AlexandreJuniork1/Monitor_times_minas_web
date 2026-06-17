<template>
  <div v-if="items.length" class="featured-section">
    <!-- Artigo principal (esquerda) -->
    <RouterLink :to="'/noticia/' + main.id" class="main-card">
      <div class="main-img-wrap">
        <img
          v-if="main.image_url || main.team?.banner_url"
          :src="main.image_url || main.team.banner_url"
          :alt="main.title"
          class="main-img"
        />
        <div v-else class="main-img-fallback" :style="fallbackStyle(main)">
          <img v-if="main.team?.logo_url" :src="main.team.logo_url" :alt="main.team?.name" class="fallback-logo" />
          <span v-else class="fallback-emoji">{{ main.team?.mascot_emoji || '⚽' }}</span>
        </div>
        <div class="main-overlay" :style="overlayStyle(main)"></div>
        <div class="main-content">
          <span v-if="main.team" class="team-tag" :style="{ background: main.team.color_primary }">
            {{ main.team.mascot_emoji }} {{ main.team.name }}
          </span>
          <span v-else class="team-tag general">⚽ Geral</span>
          <h2 class="main-title">{{ main.title }}</h2>
          <p class="main-excerpt">{{ main.excerpt }}</p>
          <span class="main-source">{{ main.source }}</span>
        </div>
      </div>
    </RouterLink>

    <!-- Artigos secundários (direita) -->
    <div class="side-list">
      <RouterLink
        v-for="item in sideItems"
        :key="item.id"
        :to="'/noticia/' + item.id"
        class="side-card"
      >
        <div class="side-img-wrap">
          <img
            v-if="item.image_url || item.team?.banner_url"
            :src="item.image_url || item.team.banner_url"
            :alt="item.title"
            class="side-img"
          />
          <div v-else class="side-img-fallback" :style="fallbackStyle(item)">
            <img v-if="item.team?.logo_url" :src="item.team.logo_url" :alt="item.team?.name" class="side-fallback-logo" />
            <span v-else>{{ item.team?.mascot_emoji || '⚽' }}</span>
          </div>
        </div>
        <div class="side-body">
          <span v-if="item.team" class="team-tag-sm" :style="{ color: item.team.color_primary }">
            {{ item.team.mascot_emoji }} {{ item.team.name }}
          </span>
          <p class="side-title">{{ item.title }}</p>
          <span class="side-source">{{ item.source }}</span>
        </div>
      </RouterLink>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  items: { type: Array, default: () => [] },
})

const main = computed(() => props.items[0] || null)
const sideItems = computed(() => props.items.slice(1, 4))

function fallbackStyle(item) {
  const c = item.team?.color_primary || '#888'
  return { background: `linear-gradient(135deg, ${c}33 0%, ${c}11 100%)` }
}

function overlayStyle(item) {
  const c = item.team?.color_primary || '#000'
  return { background: `linear-gradient(to top, ${c}f0 0%, ${c}40 40%, transparent 70%)` }
}
</script>

<style scoped>
.featured-section {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 1rem;
  margin-bottom: 2rem;
}

/* ── Artigo principal ── */
.main-card {
  display: block; position: relative; border-radius: 6px;
  overflow: hidden; border: 1px solid #e0e0e0;
  box-shadow: 0 2px 10px rgba(0,0,0,0.09);
  height: 420px;
  transition: box-shadow 0.2s;
}
.main-card:hover { box-shadow: 0 6px 24px rgba(0,0,0,0.15); }
.main-card:hover .main-img { transform: scale(1.03); }

.main-img-wrap { position: relative; width: 100%; height: 100%; }
.main-img {
  width: 100%; height: 100%; object-fit: cover;
  transition: transform 0.5s ease;
}
.main-img-fallback {
  width: 100%; height: 100%;
  display: flex; align-items: center; justify-content: center;
}
.fallback-logo { width: 100px; height: 100px; object-fit: contain; opacity: 0.3; }
.fallback-emoji { font-size: 4rem; opacity: 0.25; }

.main-overlay {
  position: absolute; inset: 0;
}
.main-content {
  position: absolute; bottom: 0; left: 0; right: 0;
  padding: 1.5rem 1.5rem 1.25rem;
}
.team-tag {
  display: inline-block;
  font-size: 0.68rem; font-weight: 700;
  padding: 0.15rem 0.55rem; border-radius: 3px;
  color: #fff; text-transform: uppercase;
  margin-bottom: 0.55rem;
}
.team-tag.general { background: #555; }
.main-title {
  font-size: 1.45rem; font-weight: 800;
  color: #fff; line-height: 1.3;
  text-shadow: 0 1px 6px rgba(0,0,0,0.4);
  margin-bottom: 0.45rem;
  display: -webkit-box;
  -webkit-line-clamp: 3; -webkit-box-orient: vertical;
  overflow: hidden;
}
.main-card:hover .main-title { text-decoration: underline; }
.main-excerpt {
  font-size: 0.85rem; color: rgba(255,255,255,0.85);
  line-height: 1.5; margin-bottom: 0.5rem;
  display: -webkit-box;
  -webkit-line-clamp: 2; -webkit-box-orient: vertical;
  overflow: hidden;
}
.main-source { font-size: 0.73rem; color: rgba(255,255,255,0.65); font-weight: 600; }

/* ── Sidebar ── */
.side-list {
  display: flex; flex-direction: column; gap: 0;
  border: 1px solid #e0e0e0; border-radius: 6px;
  overflow: hidden; background: #fff;
  box-shadow: 0 2px 10px rgba(0,0,0,0.07);
}

.side-card {
  display: flex; gap: 0.7rem;
  padding: 0.75rem;
  border-bottom: 1px solid #eeeeee;
  transition: background 0.15s;
  flex: 1;
  align-items: flex-start;
}
.side-card:last-child { border-bottom: none; }
.side-card:hover { background: #fafafa; }

.side-img-wrap {
  flex-shrink: 0; width: 80px; height: 64px;
  border-radius: 4px; overflow: hidden;
  border: 1px solid #eee;
}
.side-img { width: 100%; height: 100%; object-fit: cover; }
.side-img-fallback {
  width: 100%; height: 100%;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.3rem;
}
.side-fallback-logo { width: 40px; height: 40px; object-fit: contain; opacity: 0.35; }

.side-body { flex: 1; display: flex; flex-direction: column; gap: 0.25rem; }
.team-tag-sm {
  font-size: 0.68rem; font-weight: 700;
  text-transform: uppercase; letter-spacing: 0.04em;
}
.side-title {
  font-size: 0.83rem; font-weight: 600;
  color: #1a1a1a; line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 3; -webkit-box-orient: vertical;
  overflow: hidden;
}
.side-card:hover .side-title { color: #c8002e; }
.side-source { font-size: 0.7rem; color: #999; margin-top: auto; }

@media (max-width: 768px) {
  .featured-section { grid-template-columns: 1fr; }
  .main-card { height: 300px; }
  .side-list { display: none; }
}
</style>
