import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { teamsApi } from '../api'

export const useTeamsStore = defineStore('teams', () => {
  const teams = ref([])
  const currentTeam = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const teamBySlug = computed(() => (slug) =>
    teams.value.find((t) => t.slug === slug),
  )

  async function fetchTeams() {
    loading.value = true
    error.value = null
    try {
      const { data } = await teamsApi.getAll()
      teams.value = data
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  async function fetchTeam(slug) {
    loading.value = true
    error.value = null
    try {
      const { data } = await teamsApi.getBySlug(slug)
      currentTeam.value = data
      return data
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  return { teams, currentTeam, loading, error, teamBySlug, fetchTeams, fetchTeam }
})
