<template>
  <RouterLink :to="'/noticia/' + news.id" class="news-card">
    <div class="card-img-wrap">
      <img
        v-if="news.image_url || news.team?.banner_url"
        :src="news.image_url || news.team.banner_url"
        :alt="news.title"
        class="card-img"
        loading="lazy"
      />
      <div v-else class="card-img-fallback" :style="fallbackStyle">
        <img v-if="news.team?.logo_url" :src="news.team.logo_url" :alt="news.team.name" class="fallback-logo" />
        <span v-else class="fallback-emoji">{{ news.team?.mascot_emoji || '⚽' }}</span>
      </div>
      <span v-if="news.featured" class="badge-dest">Destaque</span>
    </div>

    <div class="card-body">
      <div class="card-meta">
        <span
          v-if="news.team"
          class="team-tag"
          :style="{ background: news.team.color_primary, color: news.team.color_text || '#fff' }"
        >{{ news.team.mascot_emoji }} {{ news.team.name }}</span>
        <span v-else class="team-tag general">⚽ Geral</span>
        <span class="cat-tag">{{ news.category }}</span>
      </div>
      <h3 class="card-title">{{ news.title }}</h3>
      <p class="card-excerpt">{{ news.excerpt }}</p>
      <div class="card-footer">
        <span class="date">{{ formatDate(news.published_at) }}</span>
        <span v-if="news.source" class="source">{{ news.source }}</span>
      </div>
    </div>

    <div class="accent-bar" :style="{ background: news.team?.color_primary || '#c8002e' }"></div>
  </RouterLink>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({ news: { type: Object, required: true } })

const fallbackStyle = computed(() => {
  const c = props.news.team?.color_primary || '#888'
  return { background: `linear-gradient(135deg, ${c}22 0%, ${c}08 100%)` }
})

function formatDate(d) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
}
</script>

<style scoped>
.news-card {
  background: #fff;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid #e8e8e8;
  box-shadow: 0 1px 4px rgba(0,0,0,0.07);
  display: flex; flex-direction: column;
  position: relative;
  transition: box-shadow 0.2s, transform 0.2s;
  color: #1a1a1a;
}
.news-card:hover {
  box-shadow: 0 4px 18px rgba(0,0,0,0.13);
  transform: translateY(-2px);
}
.news-card:hover .card-img { transform: scale(1.03); }

.card-img-wrap { position: relative; overflow: hidden; height: 190px; flex-shrink: 0; }
.card-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.45s ease; display: block; }
.card-img-fallback {
  width: 100%; height: 100%;
  display: flex; align-items: center; justify-content: center;
  background: #f0f0f0;
}
.fallback-logo {
  width: 70px; height: 70px;
  object-fit: contain; opacity: 0.35;
  transition: opacity 0.3s;
}
.news-card:hover .fallback-logo { opacity: 0.55; }
.fallback-emoji { font-size: 2.5rem; opacity: 0.25; }

.badge-dest {
  position: absolute; top: 0.5rem; right: 0.5rem;
  background: #c8002e; color: #fff;
  font-size: 0.68rem; font-weight: 700;
  padding: 0.18rem 0.5rem; border-radius: 3px;
  text-transform: uppercase; letter-spacing: 0.05em;
}

.card-body { padding: 0.85rem; flex: 1; display: flex; flex-direction: column; gap: 0.45rem; }

.card-meta { display: flex; gap: 0.35rem; flex-wrap: wrap; align-items: center; }
.team-tag {
  font-size: 0.68rem; font-weight: 700;
  padding: 0.15rem 0.55rem; border-radius: 3px;
  color: #fff; text-transform: uppercase; letter-spacing: 0.04em;
}
.team-tag.general { background: #888; }
.cat-tag {
  font-size: 0.68rem;
  padding: 0.15rem 0.5rem; border-radius: 3px;
  background: #f0f0f0; color: #666;
  text-transform: capitalize;
}

.card-title {
  font-size: 0.92rem; font-weight: 700;
  line-height: 1.4; color: #1a1a1a;
  display: -webkit-box;
  -webkit-line-clamp: 3; -webkit-box-orient: vertical;
  overflow: hidden;
}
.news-card:hover .card-title { color: #c8002e; }

.card-excerpt {
  font-size: 0.8rem; color: #666;
  line-height: 1.5; flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 2; -webkit-box-orient: vertical;
  overflow: hidden;
}
.card-footer {
  display: flex; gap: 0.65rem; justify-content: space-between;
  font-size: 0.72rem; color: #999;
  margin-top: 0.3rem;
}
.source { font-weight: 600; }

.accent-bar {
  position: absolute; bottom: 0; left: 0; right: 0;
  height: 3px; opacity: 0.7;
  transition: opacity 0.2s;
}
.news-card:hover .accent-bar { opacity: 1; }
</style>
