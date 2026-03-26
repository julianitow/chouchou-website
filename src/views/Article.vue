<template>
  <div class="article-container">
    <!-- Header Section -->
    <header v-if="article?.image" class="article-header">
      <img
      @load="qualityImageLoaded === false ? onImageLoaded() : $event.preventDefault()"
      :id="`img-${article?.id}`"
      :src="article.image.content" 
      :alt="article.image.name"
      class="article-banner" />
    </header>

    <!-- Title and Metadata -->
    <section class="article-metadata">
      <h1 class="article-title">{{ article?.title }}</h1>
      <p class="article-summary">{{ article?.summary }}</p>
      <div class="article-info">
        <span class="article-author">Par {{ article?.author === 'DEFAULT' ? 'Laurène Vitte' : article?.author }}</span>
        <span class="article-date"> le {{ parseDate() }} </span>
        <!--<span class="article-date">{{ formattedDate }}</span>-->
      </div>
      <div class="article-keywords">
        <span v-for="keyword in article?.keywords" :key="keyword" class="article-keyword">
          #{{ keyword }}
        </span>
      </div>
    </section>

    <!-- Content Section -->
    <section class="article-content">
      <div v-html="article?.content"></div>
    </section>
  </div>
</template>
<style scoped>
.article-container {
  font-family: Arial, sans-serif;
  max-width: 800px;
  margin: 0 auto;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  background-color: #fff;
}

.article-header {
  width: 100%;
  height: 250px;
  overflow: hidden;
}

.article-banner {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.article-metadata {
  padding: 16px;
  border-bottom: 1px solid #ddd;
}

.article-title {
  font-size: 24px;
  margin: 0;
  color: #333;
}

.article-summary {
  font-size: 16px;
  margin: 8px 0;
  color: #666;
}

.article-info {
  font-size: 14px;
  color: #999;
  margin-bottom: 8px;
}

.article-keywords {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.article-keyword {
  background-color: #f0f0f0;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  color: #555;
}

.article-content {
  color: black;
  padding: 16px;
  max-width: 100%;
}

.article-content :deep(*) {
  overflow-wrap: break-word !important;
  word-break: normal !important;
  white-space: normal !important;
  word-spacing: normal !important;
  hyphens: none !important;
  /* Pas de césure automatique */
}

.article-content :deep(p),
.article-content :deep(li) {
  margin-bottom: 1em;
  text-align: justify;
}

.article-content :deep(ul) {
  padding-left: 20px;
  margin-bottom: 1em;
}

.article-content :deep(h3),
.article-content :deep(h4) {
  margin: 1em 0;
}

.content-iframe {
  width: 100%;
  height: 500px;
  border: none;
}
</style>

<script lang="ts">
import { defineComponent } from "vue";
import { _ArticleService, Utils } from "../services";

export default defineComponent({
  props: {
    article: Object,
  },
  data() {
    return {
      qualityImageLoaded: false,
    }
  },
  mounted() {
    this.setMarginContent();
  },
  methods: {
    async onImageLoaded(): Promise<void> {
      const qualityImageBuffer = await _ArticleService.fetchImage(this.article?.id);
      const imgElement = document.getElementById(`img-${this.article?.id}`);
      if (imgElement !== null) {
        const image = Utils.bufferToImage(qualityImageBuffer, 'png');
        imgElement.setAttribute('src', image);
        this.qualityImageLoaded = true;
      }
    },
    parseDate(): string {
      if (this.article === undefined) {
        throw new Error('Article not defined');
      }
      return (this.article.createdAt as string).split('T')[0].replace(/-/g, '/');
    },
    setMarginContent(): void {
      const footer = document.getElementById('footer');
      if (footer !== null) {
        footer.style.display = 'none';
      }
      const navbar = document.getElementsByClassName('navbar')[0] as HTMLElement;
      const articleContainer = document.getElementsByClassName('article-container')[0] as HTMLElement;
      const height = navbar.clientHeight;
      navbar.classList.remove('hidden');
      navbar.classList.add('visible');
      articleContainer.style['margin-top'] = `${height + 10}px`;
    }
  }
});
</script>
