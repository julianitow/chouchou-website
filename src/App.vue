<!-- src/App.vue -->
<template>
  <div id="app">
    <Navbar />
    <div v-if="$route.path !== '/articles'">
      <Header />
      <Presentation />
      <Ability v-for="(ability, index) in abilities" :key="index" :ability="ability" :index="index" />
      <Contact />
    </div>
    <div v-else style="height: 100%;">
      <Articles />
    </div>
    <Footer />
  </div>
</template>

<script lang="ts">
import Navbar from './components/Navbar.vue';
import Ability from './views/Ability.vue';
import Articles from './views/Articles.vue';
import Header from './views/Header.vue';
import Footer from './views/Footer.vue';
import Presentation from './views/Presentation.vue';
import Contact from './views/Contact.vue';

import { IContent } from './interfaces';

enum KEY { Escape = 'Escape' }

export default {
  name: 'App',
  data(): any {
    const presentation: IContent = {
      title: 'Presentation',
      content: 'Content of presentation',
      image: {
        filename: '',
        content: '',
      }
    };
    const roadsRights: IContent = {
      title: 'Droit Routier',
      content: 'Content of droit routier',
      image: {
        filename: '',
        content: '',
      }
    };

    const penalRights: IContent = {
      title: 'Droit Pénal',
      content: 'Content of droit pénal',
      image: {
        filename: '',
        content: '',
      }
    };
    const abilities = [roadsRights, penalRights];
    return {
      presentation,
      abilities,
    }
  },
  mounted() {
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
    fetchData(): void {
      this.mockData();
    },
    mockData(): void {

    }
  },
  components: {
    Navbar,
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
</style>
