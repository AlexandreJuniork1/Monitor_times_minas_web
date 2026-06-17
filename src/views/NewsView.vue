<template>
  <div class="news-view">
    <!-- Page header -->
    <div class="page-header">
      <div class="container">
        <div class="header-inner">
          <h1>Notícias</h1>
          <LiveIndicator />
        </div>
        <!-- Filtros -->
        <div class="filters">
          <button
            v-for="team in [{ slug: null, name: 'Todos', mascot_emoji: '⚽', color_primary: '#c8002e' }, ...teamsStore.teams]"
            :key="team.slug || 'all'"
            class="filter-btn"
            :class="{ active: activeTeam === team.slug }"
            :style="activeTeam === team.slug ? { background: team.color_primary, color: '#fff', borderColor: team.color_primary } : {}"
            @click="activeTeam = team.slug"
          >{{ team.mascot_emoji }} {{ team.name }}</button>
        </div>
      </div>
    </div>

    <div class="container page-body">
      <!-- Loading -->
      <div v-if="newsStore.loading && !newsStore.newsList.length" class="sk-grid">
        <SkeletonCard v-for="i in 9" :key="i" />
      </div>

      <!-- Grid -->
      <TransitionGroup v-else name="news-list" tag="div" class="news-grid">
        <NewsCard v-for="news in filtered" :key="news.id" :news="news" />
      </TransitionGroup>

      <div v-if="!newsStore.loading && !filtered.length" class="empty">
        Nenhuma notícia encontrada para este filtro.
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useTeamsStore } from '../stores/teams'
import { useNewsStore } from '../stores/news'
import NewsCard from '../components/NewsCard.vue'
import LiveIndicator from '../components/LiveIndicator.vue'
import SkeletonCard from '../components/SkeletonCard.vue'

const teamsStore = useTeamsStore()
const newsStore  = useNewsStore()
const activeTeam = ref(null)

const filtered = computed(() => {
  if (!activeTeam.value) return newsStore.newsList
  return newsStore.newsList.filter(n => n.team?.slug === activeTeam.value)
})

onMounted(async () => {
  await Promise.all([teamsStore.fetchTeams(), newsStore.fetchNews({ per_page: 80 })])
  newsStore.startPolling(30000)
})
onUnmounted(() => newsStore.stopPolling())
</script>

<style scoped>
.news-view { padding-bottom: 3rem; }

.page-header {
  background: #fff;
  border-bottom: 1px solid #e0e0e0;
  padding: 1rem 0 0;
}
.header-inner {
  display: flex; align-items: center; gap: 1rem;
  margin-bottom: 0.75rem;
}
.header-inner h1 {
  font-size: 1.4rem; font-weight: 800; color: #1a1a1a;
}

.filters {
  display: flex; gap: 0.4rem; flex-wrap: wrap; padding-bottom: 0.75rem;
}
.filter-btn {
  padding: 0.32rem 0.85rem;
  border: 1px solid #ddd; border-radius: 20px;
  font-size: 0.8rem; font-weight: 600;
  background: #f5f5f5; color: #444; cursor: pointer;
  transition: all 0.15s;
}
.filter-btn:hover { background: #eee; border-color: #ccc; }
.filter-btn.active { font-weight: 700; }

.page-body { padding-top: 1.5rem; }

.news-grid, .sk-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1rem;
}

.empty {
  padding: 3rem 0; text-align: center; color: #999; font-size: 0.9rem;
}
</style>
