<template>
  <div id="app">
    <NavBar />
    <main class="main-content">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>
    <footer class="site-footer">
      <div class="container footer-inner">
        <div class="footer-brand">
          <strong>⚽ Minas Monitor</strong>
          <span>Acompanhe os times de Minas Gerais</span>
        </div>
        <div class="footer-teams">
          <RouterLink
            v-for="team in teamsStore.teams"
            :key="team.slug"
            :to="'/time/' + team.slug"
            class="footer-team"
            :style="{ '--tc': team.color_primary }"
          >{{ team.mascot_emoji }} {{ team.name }}</RouterLink>
        </div>
        <p class="footer-copy">Conteúdo agregado de fontes abertas. Notícias via Google News e Trivela.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import NavBar from './components/NavBar.vue'
import { useTeamsStore } from './stores/teams'
const teamsStore = useTeamsStore()
onMounted(() => teamsStore.fetchTeams())
</script>

<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
.main-content { min-height: calc(100vh - 160px); }

.site-footer {
  background: #1a1a1a;
  color: #aaa;
  padding: 1.75rem 0 1.25rem;
  margin-top: 3rem;
}
.footer-inner {
  display: flex; flex-direction: column; gap: 0.85rem; align-items: center; text-align: center;
}
.footer-brand {
  display: flex; flex-direction: column; gap: 0.2rem;
}
.footer-brand strong { font-size: 1rem; color: #fff; }
.footer-brand span { font-size: 0.8rem; color: #888; }
.footer-teams { display: flex; gap: 0.5rem; flex-wrap: wrap; justify-content: center; }
.footer-team {
  font-size: 0.78rem; font-weight: 600;
  padding: 0.22rem 0.65rem; border-radius: 20px;
  border: 1px solid #333; color: #aaa;
  transition: background 0.15s, color 0.15s;
}
.footer-team:hover { background: var(--tc); color: #fff; border-color: var(--tc); }
.footer-copy { font-size: 0.72rem; color: #555; }
</style>
