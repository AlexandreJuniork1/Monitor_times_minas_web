<template>
  <header class="site-header" :class="{ scrolled }">
    <div class="top-bar">
      <div class="container top-bar-inner">
        <RouterLink to="/" class="brand-logo">⚽ <strong>Minas Monitor</strong></RouterLink>
        <span class="tagline">Futebol de Minas Gerais</span>
      </div>
    </div>
    <nav class="nav-bar">
      <div class="container nav-inner">
        <div class="nav-links">
          <RouterLink to="/" class="nav-link" exact-active-class="active">Início</RouterLink>
          <RouterLink to="/noticias" class="nav-link" active-class="active">Notícias</RouterLink>
          <RouterLink
            v-for="team in teamsStore.teams"
            :key="team.slug"
            :to="'/time/' + team.slug"
            class="nav-link team-link"
            :style="{ '--tc': team.color_primary }"
            active-class="active"
          >{{ team.mascot_emoji }} {{ team.name }}</RouterLink>
        </div>
        <RouterLink to="/admin/noticia" class="btn-pub">+ Publicar</RouterLink>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useTeamsStore } from '../stores/teams'
const teamsStore = useTeamsStore()
const scrolled = ref(false)
function onScroll() { scrolled.value = window.scrollY > 30 }
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.site-header {
  position: sticky; top: 0; z-index: 100;
  background: #fff;
  border-bottom: 1px solid #e0e0e0;
  transition: box-shadow 0.2s;
}
.site-header.scrolled { box-shadow: 0 2px 10px rgba(0,0,0,0.12); }

.top-bar {
  background: #c8002e;
  color: #fff;
  padding: 0.28rem 0;
}
.top-bar-inner {
  display: flex; align-items: center; gap: 1rem;
}
.brand-logo {
  font-size: 0.92rem; font-weight: 900;
  letter-spacing: 0.03em; color: #fff;
}
.tagline { font-size: 0.75rem; opacity: 0.8; }

.nav-bar { background: #fff; }
.nav-inner {
  display: flex; align-items: center;
  justify-content: space-between;
  height: 42px; gap: 0.5rem;
}
.nav-links {
  display: flex; align-items: center;
  overflow-x: auto; scrollbar-width: none; flex: 1;
}
.nav-links::-webkit-scrollbar { display: none; }

.nav-link {
  font-size: 0.82rem; font-weight: 600;
  color: #333; padding: 0 0.9rem;
  height: 42px; display: flex; align-items: center;
  white-space: nowrap;
  border-bottom: 3px solid transparent;
  transition: color 0.15s, border-color 0.15s;
}
.nav-link:hover { color: #c8002e; border-bottom-color: #c8002e; }
.nav-link.active { color: #c8002e; border-bottom-color: #c8002e; font-weight: 700; }
.team-link:hover { color: var(--tc); border-bottom-color: var(--tc); }
.team-link.active { color: var(--tc); border-bottom-color: var(--tc); }

.btn-pub {
  flex-shrink: 0; padding: 0.32rem 0.85rem;
  background: #c8002e; color: #fff; border-radius: 4px;
  font-size: 0.78rem; font-weight: 700;
  transition: background 0.15s; white-space: nowrap;
}
.btn-pub:hover { background: #a0001f; }
</style>
