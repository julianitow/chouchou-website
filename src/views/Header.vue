<!-- src/views/Home.vue -->
<template>
  <div id="header">
    <div class="picture"></div>
    <div class="overlay"></div>
    <header class="header">
      <img src="/assets/logo.svg" alt="Cabinet Vitte Logo" class="logo" />
      <h1 class="title"><span v-if="!isMobile()">Maître Laurène Vitte</span><span v-else>Maître Laurène Vitte</span></h1>
      <br>
      <p class="subtitle">- AVOCATE AU BARREAU DE PARIS -</p>
      <p class="location">- Pénal • Routier -</p>
      <span class="caret" @click="scrollTo('presentation')">
        <img src="/assets/icons/caret-down.svg" alt="Caret down" class="caret-down" />
      </span>
    </header>
  </div>
</template>

<script>
import * as utils from '../utils';
export default {
  name: 'Header',
  methods: {
    isMobile() {
      return window.innerWidth <= 768;
    },
    scrollTo(section) {
      const navbar = document.getElementsByClassName('navbar')[0];
      const element = document.getElementById(section);
      if (element && navbar) {
        const top = element.offsetTop - navbar.clientHeight;
        console.log(top)
        window.scrollTo({
          top,
          behavior: 'smooth'
        });
      }
    }
  }
};
</script>

<style scoped>
.caret {
  animation: bounce 2s ease infinite;
  cursor: pointer;
}

@keyframes bounce {

  0%,
  20%,
  50%,
  80%,
  100% {
    transform: translateY(0);
  }

  40% {
    transform: translateY(-30px);
  }

  60% {
    transform: translateY(-15px);
  }
}

#header {
  text-align: center;
  /*background-color: #000000;*/
  color: #fff;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
}

#home {
  width: 100%;
  height: 800px;
  /* Définir une hauteur spécifique */
  box-sizing: border-box;
  padding: 20px;
  background-color: #fff;
  color: #000;
}

.title {
  background: -webkit-linear-gradient(#ffffff, #ffffff);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.caret {
  position: absolute;
  bottom: 0;
}

.caret-down {
  width: 30px;
}

.header {
  z-index: 1;
  max-width: 800px;
  margin: 0 auto;
}

.logo {
  width: 150px;
  margin-bottom: 20px;
  stroke: black;
  stroke-width: 2px;
}

.subtitle,
.location {
  font-family: 'Quicksand', sans-serif;
  font-size: 18px;
  margin: 5px 0;
  letter-spacing: 0.1em;
  color: whitesmoke;
  text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.3);
  font-weight: 300;
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  background: rgba(0, 0, 0, 0.6)
}

.picture {
  width: 100%;
  height: 100%;
  position: absolute;
  z-index: -1;
  background-image: url("/public/assets/img/header-background.jpg");
  background-repeat: no-repeat;
  background-position: center;
  background-size: 100%;
}

.divider {
  width: 1px;
  /* Largeur du trait */
  height: 50%;
  /* Hauteur du trait */
  background-color: #ccc;
  /* Couleur du trait */
  margin: auto;
  /* Centrage horizontal */
  opacity: 0.6;
  /* Opacité */
}

@media (max-width: 768px) {
  .picture {
    background-size: auto;
  }

  .title {
    font-size: 40px;
    /* Reduced font size */
  }

  .subtitle,
  .location {
    font-size: 14px;
    /* Reduced font size */
  }

  .logo {
    width: 120px;
    /* Reduced logo size */
    margin-bottom: 15px;
  }

  .caret {
    bottom: 10px;
    /* Adjusted for better visibility */
  }

  .header {
    padding: 10px;
    /* Reduced padding */
  }

  .divider {
    width: 100%;
    height: 1px;
    margin: 20px 0;
    background-color: #ccc;
  }
}
</style>
