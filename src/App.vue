<!-- src/App.vue -->
<template>
  <div id="app">
    <Navbar />
    <div id="page-content">
      <div v-if="$route.path !== '/articles'" id="container">
        <Header />
        <Presentation :previewContent="previewContent"/>
        <Ability v-if="ready" v-for="(ability, index) in abilities" :key="index" :ability="ability" :index="index" />
        <LoadingSpinner v-else-if="!ready" style="margin: auto;" />
        <Contact />
      </div>
      <div v-else style="height: 100%;">
        <Articles />
      </div>
    </div>
    <Footer />
  </div>
</template>

<script lang="ts">
import Navbar from './components/Navbar.vue';
import LoadingSpinner from './components/Loading-spinner.vue';

import Ability from './views/Ability.vue';
import Articles from './views/Articles.vue';
import Header from './views/Header.vue';
import Footer from './views/Footer.vue';
import Presentation from './views/Presentation.vue';
import Contact from './views/Contact.vue';

import { _AbilityService, Utils } from './services';

enum KEY { Escape = 'Escape' }

export default {
  name: 'App',
  data(): any {
    return {
      abilities: [],
      ready: false,
      previewContent: undefined,
    }
  },
  created() {
    this.checkPreviewState();
  },
  mounted() {
    this.fetchData();
    document.addEventListener('touchend', (e: TouchEvent) => {
      if (!e.target) return;
      if ((e.target as HTMLElement).style.display) {
        (e.target as HTMLElement).style.display = 'none';
      }
    });
    document.addEventListener('keydown', (e: KeyboardEvent) => {
      if (e.key !== KEY.Escape) return;
      const popups = document.getElementsByClassName('popup')
      for (const popup of popups) {
        if ((popup as HTMLElement).style.display) {
          (popup as HTMLElement).style.display = 'none';
        }
      }
    });
  },
  methods: {
    async fetchData(): Promise<void> {
      this.abilities = await _AbilityService.fetchAll(true);
      for (const a of this.abilities) {
        a.image.content = Utils.toImage(a.image);
      }
      this.ready = true;
    },
    checkPreviewState(): void {
      const preview = new URL(window.location.href).searchParams.get('preview');
      if (preview !== null) {
        this.previewContent = JSON.parse(preview)
      }
    }
  },
  components: {
    Navbar,
    LoadingSpinner,
    Header,
    Ability,
    Articles,
    Footer,
    Presentation,
    Contact,
  },
};
</script>

<style>
@font-face {
  font-family: 'Saudagar';
  src: url('/assets/fonts/Saudagar.ttf');
}

@font-face {
  font-family: 'Quicksand';
  src: url('/assets/fonts/Quicksand.ttf');
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: Avenir, Helvetica, Arial, sans-serif;
}

.title-container {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}

.title {
  font-family: 'Saudagar';
  font-size: 65px;
  letter-spacing: 0.1em;
  margin: 0;
  text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.3);
}

.subtitle {
  font-family: 'Quicksand', sans-serif;
}

.content {
  font-family: 'Quicksand', sans-serif;
  padding: 50px;
  text-align: justify;
  line-height: 1.6;
  color: #323232;
}

html, body, #app {
  height: 100%;
  margin: 0;
}

#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

#page-content {
  flex: 1; /* prend toute la place disponible */
}

</style>
