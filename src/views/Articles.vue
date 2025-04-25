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
import { _ArticleService, Utils } from "../services";
import { IArticle } from '../interfaces/IArticle';
import LoadingSpinner from '../components/Loading-spinner.vue';

import * as utils from '../utils';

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
    async fetchArticles(): Promise<void> {
      this.articles = await _ArticleService.fetchAll();
      for (const a of this.articles) {
        a.image.content = Utils.toImage(a.image);
        a.content = a.content.replace('&nbsp', ' ');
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
    utils.setContainerPadding();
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
  min-width: 400px;
  max-width: 500px;
  cursor: pointer;
  transition: box-shadow 0.3s ease;
  background-color: #fff;
  display: flex;
  /* Increased from 300px */
  height: 250px;
  /* Increased from 200px */
  overflow: hidden;
}

.card-content {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  /* Changed from center to allow content to flow from top */
  gap: 16px;
  height: 100%;
}

.card:hover {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  transform: translateY(-4px);
}


.image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image {
  flex: 0 0 150px;
  height: 100%;
}

.actu-content {
  height: inherit;
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow: hidden;
}

.actu-content h3 {
  color: black;
  font-size: 1.2em;
  margin: 0 0 8px;
  width: 100%;
  /* Ensure title takes full width */
  word-wrap: break-word;
  /* Allow long words to break */
}

.actu-content p {
  font-size: 0.9em;
  text-align: justify;
  color: #555;
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 8;
  /* Increased number of visible lines */
  -webkit-box-orient: vertical;
  flex: 1;
}

.keywords {
  display: none;
  /* Hide keywords */
}

.keyword {
  font-size: 0.8em;
  color: #007BFF;
}
</style>
