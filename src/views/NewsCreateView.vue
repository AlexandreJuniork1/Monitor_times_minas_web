<template>
  <div class="create-view">
    <div class="page-header">
      <div class="container">
        <h1>+ Publicar Notícia</h1>
      </div>
    </div>

    <div class="container form-wrap">
      <form @submit.prevent="submitForm" class="news-form">
        <div class="form-group">
          <label>Time (opcional)</label>
          <select v-model="form.team_id">
            <option :value="null">Notícia geral</option>
            <option v-for="team in teamsStore.teams" :key="team.id" :value="team.id">
              {{ team.mascot_emoji }} {{ team.name }}
            </option>
          </select>
        </div>

        <div class="form-group">
          <label>Título *</label>
          <input v-model="form.title" type="text" required placeholder="Título da notícia" />
        </div>

        <div class="form-group">
          <label>Resumo *</label>
          <textarea v-model="form.excerpt" rows="2" required placeholder="Breve resumo (max 500 caracteres)" maxlength="500"></textarea>
        </div>

        <div class="form-group">
          <label>Conteúdo *</label>
          <textarea v-model="form.content" rows="8" required placeholder="Texto completo..."></textarea>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Categoria</label>
            <select v-model="form.category">
              <option value="geral">Geral</option>
              <option value="resultado">Resultado</option>
              <option value="transferencia">Transferência</option>
              <option value="treino">Treino</option>
              <option value="copa">Copa</option>
            </select>
          </div>
          <div class="form-group">
            <label>Fonte</label>
            <input v-model="form.source" type="text" placeholder="Nome da fonte" />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>URL da imagem</label>
            <input v-model="form.image_url" type="url" placeholder="https://..." />
          </div>
          <div class="form-group">
            <label>URL da fonte</label>
            <input v-model="form.source_url" type="url" placeholder="https://..." />
          </div>
        </div>

        <div class="form-check">
          <label>
            <input type="checkbox" v-model="form.featured" />
            Marcar como destaque
          </label>
        </div>

        <div class="form-actions">
          <RouterLink to="/" class="btn-cancel">Cancelar</RouterLink>
          <button type="submit" :disabled="submitting" class="btn-submit">
            {{ submitting ? 'Publicando...' : 'Publicar' }}
          </button>
        </div>

        <div v-if="success" class="msg success">✅ Publicada com sucesso!</div>
        <div v-if="error" class="msg error">❌ {{ error }}</div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useTeamsStore } from '../stores/teams'
import { useNewsStore } from '../stores/news'

const router     = useRouter()
const teamsStore = useTeamsStore()
const newsStore  = useNewsStore()

const submitting = ref(false)
const success    = ref(false)
const error      = ref(null)

const form = reactive({
  team_id: null, title: '', excerpt: '', content: '',
  category: 'geral', source: '', source_url: '', image_url: '', featured: false,
})

async function submitForm() {
  submitting.value = true; error.value = null; success.value = false
  try {
    const payload = { ...form }
    if (!payload.source_url) delete payload.source_url
    if (!payload.image_url)  delete payload.image_url
    if (!payload.source)     delete payload.source
    const news = await newsStore.createNews(payload)
    success.value = true
    setTimeout(() => router.push(`/noticia/${news.id}`), 1200)
  } catch (e) {
    error.value = e.response?.data?.message || e.message
  } finally {
    submitting.value = false
  }
}

onMounted(() => teamsStore.fetchTeams())
</script>

<style scoped>
.create-view { padding-bottom: 3rem; background: #f4f4f4; min-height: 100vh; }

.page-header {
  background: #fff; border-bottom: 1px solid #e0e0e0;
  padding: 1rem 0;
}
.page-header h1 { font-size: 1.3rem; font-weight: 800; color: #1a1a1a; }

.form-wrap { max-width: 680px; margin: 1.5rem auto 0; }
.news-form {
  background: #fff; border-radius: 6px;
  padding: 1.75rem; border: 1px solid #e0e0e0;
  box-shadow: 0 2px 10px rgba(0,0,0,0.07);
}

.form-group { display: flex; flex-direction: column; gap: 0.3rem; margin-bottom: 1.1rem; }
.form-group label { font-size: 0.82rem; font-weight: 700; color: #444; }
.form-group input,
.form-group select,
.form-group textarea {
  padding: 0.55rem 0.8rem;
  border: 1px solid #ddd; border-radius: 4px;
  font-size: 0.92rem; color: #1a1a1a;
  background: #fff; font-family: inherit;
  transition: border-color 0.15s;
}
.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none; border-color: #c8002e;
  box-shadow: 0 0 0 2px rgba(200,0,46,0.08);
}

.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.form-check label { display: flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; font-weight: 600; color: #444; cursor: pointer; margin-bottom: 1rem; }

.form-actions { display: flex; gap: 0.75rem; justify-content: flex-end; margin-top: 1.25rem; }
.btn-cancel {
  padding: 0.55rem 1.25rem; border-radius: 4px;
  border: 1px solid #ddd; background: #f5f5f5;
  color: #555; font-size: 0.88rem; font-weight: 600;
}
.btn-submit {
  padding: 0.55rem 1.75rem; border-radius: 4px;
  border: none; background: #c8002e; color: #fff;
  font-size: 0.9rem; font-weight: 700; cursor: pointer;
  transition: background 0.15s;
}
.btn-submit:hover { background: #a0001f; }
.btn-submit:disabled { opacity: 0.55; cursor: not-allowed; }

.msg { margin-top: 0.85rem; padding: 0.65rem; border-radius: 4px; font-size: 0.85rem; text-align: center; }
.msg.success { background: #f0fdf4; color: #166534; border: 1px solid #bbf7d0; }
.msg.error   { background: #fef2f2; color: #991b1b; border: 1px solid #fecaca; }
</style>
