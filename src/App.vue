<!-- src/App.vue -->
<template>
  <div id="app">
    <Navbar />
    <Home /> 
    <Abilities />
    <Footer />
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue';
import Abilities from './views/Abilities.vue';
import Home from './views/Home.vue';
import Footer from './views/Footer.vue';

export default {
  name: 'App',
  components: {
    Navbar,
    Home,
    Abilities,
    Footer,
  },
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

</style>
