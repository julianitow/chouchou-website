<!-- src/App.vue -->
<template>
  <div id="app">
    <Navbar />
    <Header /> 
    <Presentation />
    <Abilities />
    <Contact />
    <Footer />
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue';
import Abilities from './views/Abilities.vue';
import Header from './views/Header.vue';
import Footer from './views/Footer.vue';
import Presentation from './views/Presentation.vue';
import Contact from './views/Contact.vue';

export default {
  name: 'App',
  components: {
    Navbar,
    Header,
    Abilities,
    Footer,
    Presentation,
    Contact,
  },
  methods: {
    scrollTo(section) {
      const navbar = document.getElementsByClassName('navbar')[0];
      console.log(navbar);
      const element = document.getElementById(section);
      if (element && navbar) {
        window.scrollTo({
          top: element.offsetTop + navbar.clientHeight,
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
}

.content {
  font-family: 'Open Sans', sans-serif;
  padding: 50px;
  text-align: justify;
  line-height: 1.6;
  color: #495057;
}

</style>
