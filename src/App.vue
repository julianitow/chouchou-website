<!-- src/App.vue -->
<template>
  <div id="app">
    <Navbar />
    <Home /> 
    <Presentation />
    <Abilities />
    <Footer />
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue';
import Abilities from './views/Abilities.vue';
import Home from './views/Home.vue';
import Footer from './views/Footer.vue';
import Presentation from './views/Presentation.vue';

export default {
  name: 'App',
  components: {
    Navbar,
    Home,
    Abilities,
    Footer,
    Presentation
  },
  methods: {
    scrollTo(section) {
      console.log('CLICKED')
      const element = document.getElementById(section);
      if (element) {
        window.scrollTo({
          top: element.offsetTop,
          behavior: 'smooth'
        });
      }
    }
  }
};
</script>

<style>
@font-face {
  font-family: 'Saudagar';
  src: url('/assets/fonts/Saudagar.ttf');
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: Avenir, Helvetica, Arial, sans-serif;
}

.title {
  font-family: 'Saudagar';
  font-size: 65px;
  letter-spacing: 0.1em;
  margin: 0;
  text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.3);
  background: -webkit-linear-gradient(#eee, #cfa959);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

</style>
