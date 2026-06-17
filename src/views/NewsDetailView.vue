<template>
  <div class="news-detail">
    <div v-if="newsStore.currentNews">
      <!-- Hero -->
      <div class="detail-hero">
        <img
          v-if="newsStore.currentNews.image_url || newsStore.currentNews.team?.banner_url"
          :src="newsStore.currentNews.image_url || newsStore.currentNews.team.banner_url"
          :alt="newsStore.currentNews.title"
          class="hero-img"
        />
        <div
          v-else
          class="hero-placeholder"
          :style="{ background: newsStore.currentNews.team?.color_primary || '#e0e0e0' }"
        >
          <img
            v-if="newsStore.currentNews.team?.logo_url"
            :src="newsStore.currentNews.team.logo_url"
            class="hero-placeholder-logo"
          />
        </div>
      </div>

      <!-- Conteúdo -->
      <div class="container detail-body">
        <div class="breadcrumb">
          <RouterLink to="/noticias">← Notícias</RouterLink>
          <span v-if="newsStore.currentNews.team">
            /
            <RouterLink :to="'/time/' + newsStore.currentNews.team.slug"
              :style="{ color: newsStore.currentNews.team.color_primary }">
              {{ newsStore.currentNews.team.name }}
            </RouterLink>
          </span>
        </div>

        <article class="article">
          <div class="article-meta">
            <span
              v-if="newsStore.currentNews.team"
              class="team-tag"
              :style="{ background: newsStore.currentNews.team.color_primary }"
            >{{ newsStore.currentNews.team.mascot_emoji }} {{ newsStore.currentNews.team.name }}</span>
            <span v-else class="team-tag general">⚽ Geral</span>
            <span class="cat-tag">{{ newsStore.currentNews.category }}</span>
          </div>

          <h1>{{ newsStore.currentNews.title }}</h1>
          <p class="article-excerpt">{{ newsStore.currentNews.excerpt }}</p>

          <div class="article-info">
            <span>{{ formatDate(newsStore.currentNews.published_at) }}</span>
            <span v-if="newsStore.currentNews.source">{{ newsStore.currentNews.source }}</span>
            <a
              v-if="newsStore.currentNews.source_url"
              :href="newsStore.currentNews.source_url"
              target="_blank"
              rel="noopener"
              class="source-link"
            >🔗 Ver fonte original</a>
          </div>

          <div class="article-divider"></div>
          <div class="article-content" v-html="newsStore.currentNews.content.replace(/\n/g,'<br>')"></div>

          <div class="team-cta" v-if="newsStore.currentNews.team">
            <RouterLink
              :to="'/time/' + newsStore.currentNews.team.slug"
              class="cta-btn"
              :style="{ background: newsStore.currentNews.team.color_primary }"
            >
              {{ newsStore.currentNews.team.mascot_emoji }}
              Ver mais sobre {{ newsStore.currentNews.team.name }}
            </RouterLink>
          </div>
        </article>
      </div>
    </div>

    <div v-else-if="newsStore.loading" class="container" style="padding:3rem 0">
      <div class="sk sk-title"></div>
      <div class="sk sk-text"></div>
    </div>
    <div v-else class="container empty">Notícia não encontrada.</div>
  </div>
</template>

<script setup>
import { computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useNewsStore } from '../stores/news'

const route     = useRoute()
const newsStore = useNewsStore()

function formatDate(d) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })
}

onMounted(() => newsStore.fetchNewsById(route.params.id))
watch(() => route.params.id, id => newsStore.fetchNewsById(id))
</script>

<style scoped>
.news-detail { padding-bottom: 4rem; background: #f4f4f4; }

/* Hero */
.detail-hero {
  width: 100%; max-height: 420px; overflow: hidden;
  background: #f0f0f0;
}
.hero-img { width: 100%; max-height: 420px; object-fit: cover; display: block; }
.hero-placeholder {
  height: 220px; display: flex; align-items: center; justify-content: center;
}
.hero-placeholder-logo { width: 90px; height: 90px; object-fit: contain; opacity: 0.25; }

/* Body */
.detail-body { max-width: 780px; padding-top: 1.5rem; padding-bottom: 3rem; }

.breadcrumb {
  font-size: 0.8rem; color: #999;
  display: flex; gap: 0.4rem; align-items: center;
  margin-bottom: 1.25rem;
}
.breadcrumb a { color: #c8002e; }
.breadcrumb a:hover { text-decoration: underline; }

.article { background: #fff; border-radius: 6px; padding: 2rem; box-shadow: 0 2px 10px rgba(0,0,0,0.07); }

.article-meta { display: flex; gap: 0.4rem; margin-bottom: 0.85rem; flex-wrap: wrap; }
.team-tag {
  font-size: 0.72rem; font-weight: 700;
  padding: 0.15rem 0.6rem; border-radius: 3px;
  color: #fff; text-transform: uppercase;
}
.team-tag.general { background: #888; }
.cat-tag {
  font-size: 0.72rem; padding: 0.15rem 0.6rem;
  border-radius: 3px; background: #f0f0f0; color: #666;
  text-transform: capitalize;
}

h1 {
  font-size: 1.7rem; font-weight: 800;
  line-height: 1.3; color: #1a1a1a; margin-bottom: 0.75rem;
}
.article-excerpt {
  font-size: 1rem; color: #444; line-height: 1.65;
  font-weight: 500; margin-bottom: 0.85rem; border-left: 3px solid #e0e0e0;
  padding-left: 0.85rem;
}

.article-info {
  display: flex; gap: 1rem; font-size: 0.78rem;
  color: #999; flex-wrap: wrap; margin-bottom: 1rem;
}
.source-link { color: #c8002e; text-decoration: underline; }

.article-divider { height: 1px; background: #e8e8e8; margin-bottom: 1.25rem; }
.article-content { font-size: 0.97rem; color: #333; line-height: 1.8; }

.team-cta { margin-top: 2rem; text-align: center; }
.cta-btn {
  display: inline-block; padding: 0.7rem 1.75rem;
  border-radius: 4px; color: #fff; font-weight: 700;
  font-size: 0.9rem; transition: opacity 0.15s;
}
.cta-btn:hover { opacity: 0.85; }

/* Loading skeleton */
.sk {
  background: linear-gradient(90deg, #eeeeee 25%, #e8e8e8 50%, #eeeeee 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 6px; margin-bottom: 1rem;
}
.sk-title { height: 28px; }
.sk-text { height: 14px; }
@keyframes shimmer {
  0%   { background-position: -200% 0; }
  100% { background-position:  200% 0; }
}
.empty { padding: 4rem 0; text-align: center; color: #999; }
</style>
