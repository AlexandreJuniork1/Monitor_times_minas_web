# ⚽ Minas Monitor — Web

Frontend da plataforma **Minas Monitor**, portal de notícias em tempo real dos 4 principais times de futebol de Minas Gerais: **Atlético Mineiro**, **Cruzeiro**, **América MG** e **Athletic Club**.

Layout inspirado no estilo editorial do G1 — tema claro, limpo e responsivo.

---

## 🛠 Tecnologias

| Tecnologia | Versão |
|---|---|
| Vue.js | 3 (Composition API) |
| Vite | 6 |
| Pinia | Store management |
| Vue Router | 4 |
| Axios | Requisições HTTP |

---

## 📦 Instalação

```bash
# 1. Clonar o repositório
git clone https://github.com/AlexandreJuniork1/Monitor_times_minas_web.git
cd Monitor_times_minas_web

# 2. Instalar dependências
npm install

# 3. Configurar variável de ambiente
# Criar arquivo .env.local na raiz:
echo "VITE_API_URL=http://localhost:8000/api/v1" > .env.local

# 4. Iniciar servidor de desenvolvimento
npm run dev
```

> **Pré-requisito:** A API deve estar rodando em `http://localhost:8000`.
> Veja: [Monitor_times_minas_api](https://github.com/AlexandreJuniork1/Monitor_times_minas_api)

---

## 🏗 Build para produção

```bash
npm run build
# Arquivos gerados em /dist
```

---

## 📱 Páginas

| Rota | Descrição |
|---|---|
| `/` | Home com destaques editoriais e últimas notícias dos times |
| `/noticias` | Todas as notícias com filtro por time |
| `/noticia/:id` | Detalhe da notícia |
| `/time/:slug` | Página do time com notícias e filtro por categoria |
| `/admin/noticia` | Formulário para publicar notícia manualmente |

---

## ⚡ Funcionalidades

- **Notícias em tempo real** — polling automático a cada 30 segundos, exibe contador de notícias novas
- **Layout editorial G1-style** — artigo principal + sidebar na seção de destaques
- **Fallback de imagem inteligente** — usa banner oficial do time (TheSportsDB) quando o artigo não tem foto
- **Tema por time** — cada time tem sua cor primária aplicada nos cards, tags e bordas
- **Filtro por categoria** — resultado, transferência, treino, copa, geral
- **Skeleton loading** — cards de carregamento enquanto busca dados
- **Responsivo** — adaptado para mobile e desktop

---

## 📁 Estrutura

```
src/
├── api/
│   └── index.js              # Configuração do Axios e endpoints
├── assets/
│   └── main.css              # Variáveis e estilos globais
├── components/
│   ├── NavBar.vue             # Header com top-bar vermelha e navegação
│   ├── FeaturedCarousel.vue   # Seção editorial de destaques
│   ├── NewsCard.vue           # Card de notícia com fallback de imagem
│   ├── LiveIndicator.vue      # Indicador "AO VIVO" pulsante
│   └── SkeletonCard.vue       # Skeleton de carregamento
├── stores/
│   ├── news.js                # Store de notícias com polling
│   └── teams.js               # Store de times
├── views/
│   ├── HomeView.vue           # Página inicial
│   ├── NewsView.vue           # Lista de notícias
│   ├── NewsDetailView.vue     # Detalhe da notícia
│   ├── TeamView.vue           # Página do time
│   └── NewsCreateView.vue     # Formulário de publicação
└── router/
    └── index.js               # Definição de rotas
```

---

## 🏟 Times

| Time | Slug | Cor |
|---|---|---|
| Atlético Mineiro | `atletico` | Preto `#000000` |
| Cruzeiro | `cruzeiro` | Azul `#003087` |
| América MG | `america` | Verde `#007A33` |
| Athletic Club | `athletic` | Vermelho `#CC0000` |

---

## 🔗 Repositório da API

[Monitor_times_minas_api](https://github.com/AlexandreJuniork1/Monitor_times_minas_api)
