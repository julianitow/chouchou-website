<!-- src/views/Home.vue -->
<template>
  <div id="header">
    <header class="header">
      <img src="/assets/logo.svg" alt="Cabinet Jager Logo" class="logo" />
      <h1 class="title">M A Î T R E <span v-if="!isMobile()">&nbsp;</span><span v-else><br></span> J A G E R</h1>
      <p class="subtitle">- AVOCATE AU BARREAU DE PARIS -</p>
      <p class="location">- PARIS • FRANCE -</p>
      <span class="caret" @click="scrollTo('presentation')">
        <img src="/assets/icons/caret-down.svg" alt="Caret down" class="caret-down" />
      </span>
    </header>
  </div>
</template>

<script>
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
	0%, 20%, 50%, 80%, 100% {transform: translateY(0);}
	40% {transform: translateY(-30px);}
	60% {transform: translateY(-15px);}
}

#header {
  text-align: center;
  background-color: #000000;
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
  height: 800px; /* Définir une hauteur spécifique */
  box-sizing: border-box;
  padding: 20px;
  background-color: #fff;
  color: #000;
}

.title {
  background: -webkit-linear-gradient(#eee, #cfa959);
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
  max-width: 800px;
  margin: 0 auto;
}

.logo {
  width: 150px;
  margin-bottom: 20px;
  stroke: black;
  stroke-width: 2px;
}

.subtitle, .location {
  font-family: 'Arial', sans-serif;
  font-size: 18px;
  margin: 5px 0;
  letter-spacing: 0.1em;
  color: whitesmoke;
  text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.3);
  font-weight: 300;
}

/*.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  background: rgba(255, 255, 255, 0.6)
}*/

/*.picture {
  width: 200px;
  height: 250px;
  border-radius: 50%;
  background-color: #ccc;
  display: flex;
  justify-content: center;
  align-items: center;
}*/

.divider {
  width: 1px; /* Largeur du trait */
  height: 50%; /* Hauteur du trait */
  background-color: #ccc; /* Couleur du trait */
  margin: auto; /* Centrage horizontal */
  opacity: 0.6; /* Opacité */
}

@media (max-width: 768px) {

  .home {
    overflow-y: auto;
  }

  .picture-container {
    width: 100%;
    position: relative;
    top: 0;
  }

  .left, .right {
    flex-basis: 100%;
  }

  .divider {
    display: block; /* Afficher le diviseur sur les appareils mobiles */
    width: 100%; /* Largeur du diviseur */
    height: 1px; /* Hauteur du diviseur */
    margin: 20px 0; /* Marge au-dessus et en dessous du diviseur */
    background-color: #ccc; /* Couleur du diviseur */
  }

  .title {
    font-size: 50px;
  }
}
</style>
