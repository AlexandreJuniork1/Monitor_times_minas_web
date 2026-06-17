import { defineStore } from 'pinia'
import { ref } from 'vue'
import { newsApi } from '../api'

export const useNewsStore = defineStore('news', () => {
  const newsList    = ref([])
  const currentNews = ref(null)
  const pagination  = ref(null)
  const loading     = ref(false)
  const error       = ref(null)
  const newCount    = ref(0)

  let pollingTimer  = null
  let lastFetchedAt = null
  let lastParams    = {}

  async function fetchNews(params = {}) {
    loading.value = true
    error.value   = null
    lastParams    = params
    try {
      const { data } = await newsApi.getAll(params)
      if (lastFetchedAt && newsList.value.length) {
        const incoming = data.data || data
        const prevIds  = new Set(newsList.value.map(n => n.id))
        newCount.value = incoming.filter(n => !prevIds.has(n.id)).length
      }
      newsList.value  = data.data   || data
      pagination.value = data.current_page ? {
        currentPage: data.current_page,
        lastPage:    data.last_page,
        total:       data.total,
        perPage:     data.per_page,
      } : null
      lastFetchedAt = Date.now()
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  async function fetchNewsById(id) {
    loading.value = true
    error.value   = null
    try {
      const { data } = await newsApi.getById(id)
      currentNews.value = data
      return data
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  async function createNews(payload) {
    const { data } = await newsApi.create(payload)
    return data
  }

  function startPolling(intervalMs) {
    stopPolling()
    pollingTimer = setInterval(() => fetchNews(lastParams), intervalMs || 30000)
  }

  function stopPolling() {
    if (pollingTimer) { clearInterval(pollingTimer); pollingTimer = null }
  }

  function clearNewCount() { newCount.value = 0 }

  return {
    newsList, currentNews, pagination, loading, error, newCount,
    fetchNews, fetchNewsById, createNews, startPolling, stopPolling, clearNewCount,
  }
})
