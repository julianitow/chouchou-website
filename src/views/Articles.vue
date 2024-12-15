<template>
  <div class="cards-container">
    <div class="card" v-for="(item, index) in articles" :key="index">
      <div class=" card-content">
        <div class="image">
          <img :src="item.image.content" alt="Illustration" />
        </div>
        <div class="actu-content">
          <h3>{{ item.title }}</h3>
          <p>{{ item.summary }}</p>
          <div class="keywords">
            <span v-for="(keyword, kIndex) in item.keywords" :key="kIndex" class="keyword">
              #{{ keyword }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { _ArticleService } from "../services";
import { IArticle } from '../interfaces/IArticle';
import { IFile } from "../interfaces/IFile";

export default {
  data() {
    let articles: IArticle[] = [];
    return {
      articles,
      cards: [
        {
          title: "Titre 1",
          summary: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut sit amet eleifend augue, fringilla blandit ligula. Curabitur tempus nisl nisl, eget interdum lacus rhoncus et. Etiam libero eros, ornare sit amet rhoncus sed, dictum ut nulla. Phasellus mollis quis leo vel ultricies. Morbi ultricies tincidunt tortor, at consequat ligula malesuada vel.",
          image: "https://placehold.co/150",
          keywords: ["actualité", "info", "top"],
          showKeywords: false,
        },
        {
          title: "Titre 2",
          summary: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut sit amet eleifend augue, fringilla blandit ligula. Curabitur tempus nisl nisl, eget interdum lacus rhoncus et. Etiam libero eros, ornare sit amet rhoncus sed, dictum ut nulla. Phasellus mollis quis leo vel ultricies. Morbi ultricies tincidunt tortor, at consequat ligula malesuada vel.",
          image: "https://placehold.co/150",
          keywords: ["buzz", "monde", "analyse"],
          showKeywords: false,
        },
        {
          title: "Titre 3",
          summary: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut sit amet eleifend augue, fringilla blandit ligula. Curabitur tempus nisl nisl, eget interdum lacus rhoncus et. Etiam libero eros, ornare sit amet rhoncus sed, dictum ut nulla. Phasellus mollis quis leo vel ultricies. Morbi ultricies tincidunt tortor, at consequat ligula malesuada vel.",
          image: "https://placehold.co/150",
          keywords: ["breaking", "vuejs", "design"],
          showKeywords: false,
        },
      ],
      ready: false,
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
    toggleKeywords(index) {
      this.cards[index].showKeywords = !this.cards[index].showKeywords;
    },
    setMarginContent(): void {
      const navbar = document.getElementsByClassName('navbar')[0] as HTMLElement;
      const cardsContainer = document.getElementsByClassName('cards-container')[0] as HTMLElement;
      const height = navbar.clientHeight;
      cardsContainer.style['margin-top'] = `${height + 10}px`;
    }
  },
  mounted() {
    this.setMarginContent();
    this.fetchArticles();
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

.image img {
  width: 150px;
  height: 150px;
  border-radius: 4px;
  object-fit: cover;
}

.actu-content {
  flex: 1;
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
