<template>
  <div class="home">
    <!-- Times -->
    <section class="teams-bar">
      <div class="container">
        <div class="teams-grid">
          <RouterLink
            v-for="team in teamsStore.teams"
            :key="team.slug"
            :to="'/time/' + team.slug"
            class="team-chip"
            :style="{ '--tc': team.color_primary }"
          >
            <img v-if="team.logo_url" :src="team.logo_url" :alt="team.name" class="chip-logo" />
            <span class="chip-name">{{ team.name }}</span>
            <span class="chip-count" v-if="team.news_count">{{ team.news_count }}</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Destaques editorial -->
    <section class="featured-wrap">
      <div class="container">
        <div class="section-header">
          <div class="bar" style="background:#c8002e"></div>
          <h2>Destaques</h2>
          <span v-if="newsStore.newCount > 0" class="new-badge">{{ newsStore.newCount }} novas</span>
        </div>
        <FeaturedCarousel v-if="featuredNews.length" :items="featuredNews" />
        <div v-else-if="newsStore.loading" class="sk-featured"></div>
      </div>
    </section>

    <!-- Últimas notícias -->
    <section class="latest-wrap">
      <div class="container">
        <div class="section-header">
          <div class="bar" style="background:#c8002e"></div>
          <h2>Últimas Notícias</h2>
          <LiveIndicator />
        </div>

        <div v-if="newsStore.loading && !newsStore.newsList.length" class="sk-grid">
          <SkeletonCard v-for="i in 6" :key="i" />
        </div>

        <TransitionGroup v-else name="news-list" tag="div" class="news-grid">
          <NewsCard v-for="news in recentNews" :key="news.id" :news="news" />
        </TransitionGroup>

        <div class="load-more-wrap">
          <RouterLink to="/noticias" class="btn-more">Ver todas as notícias →</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { useTeamsStore } from '../stores/teams'
import { useNewsStore } from '../stores/news'
import FeaturedCarousel from '../components/FeaturedCarousel.vue'
import NewsCard from '../components/NewsCard.vue'
import LiveIndicator from '../components/LiveIndicator.vue'
import SkeletonCard from '../components/SkeletonCard.vue'

const teamsStore = useTeamsStore()
const newsStore  = useNewsStore()

const featuredNews = computed(() => newsStore.newsList.filter(n => n.featured))
const recentNews   = computed(() => newsStore.newsList.filter(n => !n.featured).slice(0, 12))

onMounted(async () => {
  await Promise.all([teamsStore.fetchTeams(), newsStore.fetchNews({ has_team: 1, per_page: 40 })])
  newsStore.startPolling(30000)
})
onUnmounted(() => newsStore.stopPolling())
</script>

<style scoped>
.home { padding-bottom: 3rem; }

/* ── Times bar ── */
.teams-bar {
  background: #fff;
  border-bottom: 1px solid #e0e0e0;
  padding: 0.75rem 0;
}
.teams-grid {
  display: flex; gap: 0.6rem; flex-wrap: wrap;
}
.team-chip {
  display: flex; align-items: center; gap: 0.5rem;
  padding: 0.4rem 0.9rem 0.4rem 0.55rem;
  background: #f5f5f5; border: 1px solid #e0e0e0;
  border-radius: 20px; font-size: 0.82rem; font-weight: 600;
  color: #333; transition: all 0.15s;
  border-left: 3px solid var(--tc);
}
.team-chip:hover {
  background: var(--tc); color: #fff;
  border-color: var(--tc); transform: translateY(-1px);
}
.chip-logo { width: 22px; height: 22px; object-fit: contain; }
.chip-name { font-weight: 700; }
.chip-count {
  background: rgba(0,0,0,0.12); color: inherit;
  font-size: 0.68rem; font-weight: 700;
  padding: 0.05rem 0.4rem; border-radius: 20px;
}

/* ── Sections ── */
.featured-wrap, .latest-wrap {
  padding-top: 1.5rem;
}

/* skeleton featured */
.sk-featured {
  height: 420px; border-radius: 6px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e8e8e8 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}
@keyframes shimmer {
  0%   { background-position: -200% 0; }
  100% { background-position:  200% 0; }
}

/* ── News grid ── */
.news-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1rem;
}

/* new badge */
.new-badge {
  margin-left: auto;
  background: #c8002e; color: #fff;
  font-size: 0.7rem; font-weight: 700;
  padding: 0.12rem 0.5rem; border-radius: 20px;
  animation: pulse 2s infinite;
}
@keyframes pulse {
  0%, 100% { opacity: 1; } 50% { opacity: 0.6; }
}

/* ── Load more ── */
.load-more-wrap { margin-top: 1.5rem; text-align: center; }
.btn-more {
  display: inline-block;
  padding: 0.6rem 2rem;
  border: 2px solid #c8002e;
  color: #c8002e; font-weight: 700; font-size: 0.9rem;
  border-radius: 4px; transition: all 0.15s;
}
.btn-more:hover { background: #c8002e; color: #fff; }

/* skeleton grid */
.sk-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1rem;
}
</style>
