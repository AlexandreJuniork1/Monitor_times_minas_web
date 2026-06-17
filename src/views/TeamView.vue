<template>
  <div class="team-view" v-if="team">
    <!-- Hero -->
    <div class="team-hero" :style="heroStyle">
      <div class="hero-overlay"></div>
      <div class="container hero-inner">
        <img v-if="team.logo_url" :src="team.logo_url" :alt="team.name" class="team-logo" />
        <div class="hero-text">
          <span class="hero-emoji">{{ team.mascot_emoji }}</span>
          <h1>{{ team.full_name }}</h1>
          <p class="hero-sub">{{ team.city }} · Fundado em {{ team.founded_year }}</p>
          <p class="hero-desc">{{ team.description }}</p>
        </div>
      </div>
    </div>

    <!-- Notícias do time -->
    <div class="container team-body">
      <div class="section-header">
        <div class="bar" :style="{ background: team.color_primary }"></div>
        <h2>Notícias — {{ team.name }}</h2>
        <div class="cat-filters">
          <button
            v-for="cat in categories"
            :key="cat.key"
            class="cat-btn"
            :class="{ active: activeCat === cat.key }"
            :style="activeCat === cat.key ? { background: team.color_primary, color: '#fff', borderColor: team.color_primary } : {}"
            @click="activeCat = cat.key"
          >{{ cat.label }}</button>
        </div>
      </div>

      <div v-if="newsStore.loading && !teamNews.length" class="sk-grid">
        <SkeletonCard v-for="i in 6" :key="i" />
      </div>

      <TransitionGroup v-else name="news-list" tag="div" class="news-grid">
        <NewsCard v-for="news in filteredNews" :key="news.id" :news="news" />
      </TransitionGroup>

      <div v-if="!newsStore.loading && !filteredNews.length" class="empty">
        Nenhuma notícia encontrada.
      </div>
    </div>
  </div>

  <div v-else-if="teamsStore.loading" class="container" style="padding:3rem 0;text-align:center;color:#999">
    Carregando...
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useTeamsStore } from '../stores/teams'
import { useNewsStore } from '../stores/news'
import NewsCard from '../components/NewsCard.vue'
import SkeletonCard from '../components/SkeletonCard.vue'

const route      = useRoute()
const teamsStore = useTeamsStore()
const newsStore  = useNewsStore()

const activeCat = ref('todos')
const teamNews  = ref([])
const categories = [
  { key: 'todos', label: 'Todos' },
  { key: 'resultado', label: 'Resultados' },
  { key: 'transferencia', label: 'Transferências' },
  { key: 'treino', label: 'Treinos' },
  { key: 'copa', label: 'Copas' },
  { key: 'geral', label: 'Geral' },
]

const team = computed(() => teamsStore.currentTeam)

const filteredNews = computed(() =>
  activeCat.value === 'todos' ? teamNews.value : teamNews.value.filter(n => n.category === activeCat.value)
)

const heroStyle = computed(() => {
  if (!team.value) return {}
  if (team.value.banner_url) {
    return {
      backgroundImage: `url(${team.value.banner_url})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }
  }
  return { background: team.value.color_primary }
})

async function load(slug) {
  await teamsStore.fetchTeam(slug)
  await newsStore.fetchNews({ team_slug: slug, per_page: 40 })
  teamNews.value = newsStore.newsList
}

onMounted(() => load(route.params.slug))
watch(() => route.params.slug, slug => { activeCat.value = 'todos'; load(slug) })
</script>

<style scoped>
.team-view { padding-bottom: 3rem; }

/* Hero */
.team-hero {
  position: relative; overflow: hidden;
  min-height: 260px;
  display: flex; align-items: flex-end;
}
.hero-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.35) 60%, transparent 100%);
}
.hero-inner {
  position: relative;
  display: flex; align-items: flex-end; gap: 1.5rem;
  padding-bottom: 1.75rem; padding-top: 3rem;
}
.team-logo {
  width: 80px; height: 80px; object-fit: contain;
  filter: drop-shadow(0 4px 12px rgba(0,0,0,0.5));
  flex-shrink: 0;
}
.hero-text { color: #fff; }
.hero-emoji { font-size: 1.4rem; }
.hero-text h1 {
  font-size: 1.9rem; font-weight: 900;
  line-height: 1.2; margin: 0.2rem 0;
  text-shadow: 0 2px 8px rgba(0,0,0,0.4);
}
.hero-sub { font-size: 0.82rem; color: rgba(255,255,255,0.7); margin-bottom: 0.35rem; }
.hero-desc { font-size: 0.88rem; color: rgba(255,255,255,0.85); max-width: 560px; }

/* Body */
.team-body { padding-top: 1.5rem; }

.section-header {
  display: flex; align-items: center;
  gap: 0.6rem; margin-bottom: 1rem;
  padding-bottom: 0.6rem; border-bottom: 2px solid #e0e0e0;
  flex-wrap: wrap;
}
.section-header .bar { width: 4px; height: 18px; border-radius: 2px; flex-shrink: 0; }
.section-header h2 { font-size: 0.9rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; }
.cat-filters { display: flex; gap: 0.4rem; flex-wrap: wrap; margin-left: auto; }
.cat-btn {
  padding: 0.25rem 0.7rem; border: 1px solid #ddd;
  border-radius: 20px; font-size: 0.75rem; font-weight: 600;
  background: #f5f5f5; color: #555; cursor: pointer;
  transition: all 0.15s;
}
.cat-btn:hover { background: #eee; }

.news-grid, .sk-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1rem;
}
.empty { padding: 2.5rem 0; text-align: center; color: #999; font-size: 0.9rem; }
</style>
