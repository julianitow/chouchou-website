<template>
  <div id="container">
    <div class="cards-container" v-if="selectedArticle.title === undefined && ready === true">
      <div class="card" v-for="(a, index) in articles" :key="index" @click="selectedArticle = a">
        <div class=" card-content">
          <div class="image">
            <img :src="a.image.content as string" alt="Illustration" />
          </div>
          <div class="actu-content">
            <h3>{{ a.title }}</h3>
            <p>{{ a.summary }}</p>
            <div class="keywords">
              <span v-for="(keyword, kIndex) in a.keywords" :key="kIndex" class="keyword">
                #{{ keyword }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-else-if="selectedArticle.title !== undefined && ready === true">
      <Article :article=selectedArticle />
    </div>
    <div v-else class="cards-container">
      <LoadingSpinner />
    </div>
  </div>
</template>

<script lang="ts">
import Article from './Article.vue';
import { _ArticleService } from "../services";
import { IArticle } from '../interfaces/IArticle';
import { IFile } from "../interfaces/IFile";
import LoadingSpinner from '../components/Loading-spinner.vue';

export default {
  components: {
    Article,
    LoadingSpinner,
  },
  data() {
    let articles: IArticle[] = [];
    let selectedArticle: IArticle = {} as any;
    return {
      articles,
      ready: false,
      selectedArticle,
    };
  },
  methods: {
    toImage(file: IFile): string {
      const arrayBuffer = new Uint8Array((file.content as any).data);
      const filenameSplit = file.name.split('.');
      const imageFormat = filenameSplit[filenameSplit.length - 1];
      const blob = new Blob([arrayBuffer], { type: `image/${imageFormat}` });
      return URL.createObjectURL(blob);
    },
    async fetchArticles(): Promise<void> {
      this.articles = await _ArticleService.fetchAll();
      for (const a of this.articles) {
        a.image.content = this.toImage(a.image);
      }
      this.ready = true;
      console.log(this.articles);
    },
    setMarginContent(): void {
      const navbar = document.getElementsByClassName('navbar')[0] as HTMLElement;
      const cardsContainer = document.getElementById('container') as HTMLElement;
      const height = navbar.clientHeight;
      cardsContainer.style['margin-top'] = `${height + 10}px`;
    }
  },
  mounted() {
    this.fetchArticles();
    this.setMarginContent();
  }
};
</script>

<style scoped>
.cards-container {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin: 16px;
  justify-content: center;
}

.card {
  border: 1px solid #ccc;
  padding: 16px;
  max-width: 400px;
  cursor: pointer;
  transition: box-shadow 0.3s ease;
  background-color: #fff;
  display: flex;
  width: 300px;
  height: 200px;
}

.card:hover {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  transform: translateY(-4px);
}

.card-content {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 16px;
}

.image {
  flex: 0 0 150px;
  height: 100%;
}

.image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.actu-content {
  height: inherit;
}

.actu-content p {
  font-size: 0.9em;
  color: #555;
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  /* Nombre de lignes visibles */
  -webkit-box-orient: vertical;
}

.actu-content h3 {
  color: black;
  font-size: 1.2em;
  margin: 0 0 8px;
}

.actu-content p {
  font-size: 0.9em;
  color: #555;
  margin: 0;
}

.keywords {
  margin-top: 8px;
}

.keyword {
  font-size: 0.8em;
  color: #007BFF;
}
</style>
