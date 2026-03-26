<template>
  <link href='https://fonts.googleapis.com/css?family=Great Vibes' rel='stylesheet'>
  <nav class="navbar hidden">
    <div class="navbar-logo"><router-link class="logo" to="/"><img class="logo" src="/assets/logo.svg"></router-link>
    </div>
    <div class="navbar-brand"><a href="#header">Maître Vitte</a></div>
    <div class="navbar-menu">
      <ul>
        <li><a href="#presentation">Présentation</a></li>
        <li><a href="#abilities">Compétences</a></li>
        <li><router-link to="/articles">Actualités</router-link></li>
        <li v-if="isMobileNavbar"><a href="#contact">Contact</a></li>
      </ul>
    </div>
    <div class="navbar-right">
      <div class="navbar-menu">
        <ul>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </div>
    <div class="burger-menu" @click="toggleMenu">
      <span></span>
      <span></span>
      <span></span>
    </div>
  </nav>
</template>

<script lang="ts">
let navbar: HTMLDivElement | undefined = undefined;

export default {
  mounted() {
    navbar = document.getElementsByClassName('navbar')[0] as HTMLDivElement;
    const mobileNavbar = document.querySelector('.navbar-menu ul');
    this.isMobileNavbar = false;
    if (window.location.href.includes('articles')) {
      navbar.classList.add('visible');
      navbar.classList.remove('hidden');
    }
    navbar.addEventListener('click', (e: Event) => {
      let targetHref = (e.target as any).href
      if (targetHref !== undefined) {
        if (targetHref.includes('articles') && targetHref.includes('#')) {
          window.location.href = `${(targetHref as string).replace('articles', '')}`;
        } else {
          window.location.href = targetHref;
        }
      }
    });
    document.addEventListener('scroll', () => {
      if (mobileNavbar) {
        this.isMobileNavbar = mobileNavbar.classList.contains('--open');
        if (this.isMobileNavbar) {
          this.toggleMenu();
          return;
        }
      }
      if (!document.location.href.includes('articles')) {
        const scrollBound = mobileNavbar ? 780 : 100;
        const scrollPosition = window.scrollY;
        if (!navbar) return;
        if (scrollPosition > scrollBound) {
          navbar.classList.add('visible');
          navbar.classList.remove('hidden');
        } else {
          navbar.classList.add('hidden');
          navbar.classList.remove('visible');
        }
      }
    });
  },
  methods: {
    toggleMenu() {
      const navbarMenu = document.querySelector('.navbar-menu ul') as HTMLDivElement;
      navbarMenu.style.marginTop = `0px`;
      if (!navbarMenu) return;
      navbarMenu.classList.toggle('show');
      navbarMenu.classList.toggle('--open');
    },
  },
  data() {
    return {
      isMobileNavbar: false,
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

.visible {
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
  width: 140px;
  font-weight: 500;
}

.navbar-menu {
  display: flex;
  justify-content: right;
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
  font-family: 'Quicksand', serif;
  text-decoration: none;
  position: relative;
  color: black;
}

.navbar-right {
  margin-left: auto;
  /* Pour aligner "Me contacter" à droite */
  width: 150px;
}

.navbar-menu ul li a::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 0;
  top: 2;
  height: 1px;
  /* Hauteur du trait de soulignement */
  background-color: black;
  /* Couleur du trait */
  transition: width 0.3s ease;
  /* Animation de la largeur */
  transform: translateX(-50%);
  /* Centrer le trait */
}

.navbar.hidden .navbar-menu ul li a::after {
  background-color: white;
}

/* Au survol, agrandissez le soulignement */
.navbar-menu ul li a:hover::after {
  width: 100%;
}

.burger-menu {
  display: none;
  /* Masquer le bouton burger par défaut */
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
    position: fixed;
    display: none;
    position: absolute;
    left: 0;
    width: 100%;
    margin-top: 35px !important;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    box-sizing: border-box;
  }

  .navbar.hidden a {
    color: black;
  }

  .navbar-brand a {
    color: white !important;
  }

  .navbar.visible a {
    color: black !important;
  }

  .navbar-menu ul.show {
    display: block;
    z-index: -1;
    background-color: whitesmoke;
  }

  .navbar-menu ul li {
    text-decoration: none;
    position: relative;
    color: black;
    height: 100px;
  }

  .burger-menu {
    display: block;
  }

  .hidden {
    transition: background-color 1s ease;
    background-color: transparent;
  }

  .visible {
    transition: background-color 1s ease;
    background-color: whitesmoke;
  }
}
</style>
