<template>
  <link href='https://fonts.googleapis.com/css?family=Great Vibes' rel='stylesheet'>
  <nav class="navbar hidden">
    <div class="navbar-logo"><router-link class="logo" to="/"><img class="logo" src="/assets/logo.svg"></router-link></div>
    <div class="navbar-brand"><router-link to="/">Cabinet Jager</router-link></div>
    <div class="navbar-menu">
      <ul>
        <li><a href="#home" @clic.preventk="scrollTo('home')">Le Cabinet</a></li>
        <li><a href="#abilities" @clic.preventk="scrollTo('abilities')">Compétences</a></li>
        <li><router-link to="/articles">Articles</router-link></li>
      </ul>
    </div>
    <div class="navbar-right">
      <router-link to="/contact">Contact</router-link>
    </div>
    <div class="burger-menu" @click="toggleMenu">
      <span></span>
      <span></span>
      <span></span>
    </div>
  </nav>
</template>

<!-- EN BEIGE -->
<!-- Font:  -->

<script lang="ts">
export default {
  mounted() {
      document.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;
        const navbar = document.getElementsByClassName('navbar')[0];
        if (!navbar) return;
        if (scrollPosition > 100) {
            navbar.classList.add('visible');
            navbar.classList.remove('hidden');
        } else {
            navbar.classList.add('hidden');
            navbar.classList.remove('visible');
        }
      });
  },
  methods: {
    toggleMenu() {
      const navbarMenu = document.querySelector('.navbar-menu ul');
      navbarMenu.classList.toggle('show');
    },
    scrollTo(section) {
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

<style scoped>
a {
  color: black;
}

.navbar.hidden a {
  opacity: 1 !important;
  color: white;
}

.navbar.visible a {
  color: black; 
}

.logo {
  height: inherit;
}

.hidden {
  transition: background-color 1s ease;
  background-color: transparent;
}

.visible{
  transition: background-color 1s ease;
  background-color: whitesmoke;
}

.navbar {
  position: fixed;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  width: 100%;
  box-sizing: border-box;
}

.navbar-logo {
  height: 45px;
  margin-right: 5px;
}

.navbar-brand {
  font-family: 'Saudagar', Times, serif;
  font-size: 20px;
  letter-spacing: 0.1em;
  margin-right: auto;
  text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.3);
  width: 180px;
  font-weight: 500;
}

/*.navbar-brand {
  font-family: 'Great Vibes';
  font-size: 30px;
  margin-right: auto;
  width: 180px;
}*/

.navbar-menu {
  display: flex;
  justify-content: center;
}

.navbar-menu ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.navbar-menu ul li {
  display: inline;
  margin: 0 1rem;
}

.navbar-menu ul li a {
  text-decoration: none;
  position: relative;
  color: black;
}

.navbar-right {
  margin-left: auto; /* Pour aligner "Me contacter" à droite */
  width: 150px;
}

.navbar-menu ul li a::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 0;
  top: 2;
  height: 1px; /* Hauteur du trait de soulignement */
  background-color: black; /* Couleur du trait */
  transition: width 0.3s ease; /* Animation de la largeur */
  transform: translateX(-50%); /* Centrer le trait */
}

/* Au survol, agrandissez le soulignement */
.navbar-menu ul li a:hover::after {
  width: 100%;
}


.burger-menu {
  display: none; /* Masquer le bouton burger par défaut */
  cursor: pointer;
}

.burger-menu span {
  display: block;
  width: 25px;
  height: 3px;
  background-color: black;
  margin: 5px;
}

@media (max-width: 768px) {
  .navbar-menu ul {
    display: none; /* Masquer la liste de navigation par défaut sur les appareils mobiles */
    position: absolute;
    left: 0;
    width: 100%;
    background-color: #ffffff;
    padding: 10px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    box-sizing: border-box;
  }

  .navbar-menu ul.show {
    display: block; /* Afficher la liste de navigation lorsque le menu burger est cliqué */
  }

  .burger-menu {
    display: block; /* Afficher le bouton burger sur les appareils mobiles */
  }
}
</style>
