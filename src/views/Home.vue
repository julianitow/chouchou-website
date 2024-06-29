<!-- src/views/Home.vue -->
<template>
  <div id="header">
    <header class="header">
      <img src="/assets/logo.svg" alt="Cabinet Jager Logo" class="logo" />
      <h1 class="title">C A B I N E T &nbsp; J A G E R</h1>
      <p class="subtitle">- AVOCAT AU BARREAU DE PARIS -</p>
      <p class="location">- PARIS • FRANCE -</p>
      <span class="caret">
        <img src="/assets/icons/caret-down.svg" alt="Caret down" class="caret-down" />
      </span>
    </header>
  </div>
  <main id="home">
    <!--<div class="picture-container">
      <div class="picture">PHOTO</div>
    </div> -->
    <h1 class="title">LE CABINET</h1>
    <div class="columns">
      <div class="overlay"></div>
      <div class="column left">
        <p class="left-presentation">
          Maître Cyriel JAGER, Avocate au Barreau de PARIS, intervient à tous les stades de la procédure pénale et administrative dans toute la France afin de vous assister ou vous représenter devant les différentes juridictions.
          Titulaire d’une licence ainsi que d’un Master I « Carrière judiciaire et sciences criminelles » obtenus à l’Université PARIS II - Panthéon Assas, Maître JAGER est également diplômée d’un Master II « Droit pénal fondamental et pratique du Droit pénal » de l’Université Paris-Saclay.
        </p>
      </div>
      <div class="divider"></div>
      <div class="column right">
        <p class="right-presentation">
          Elle obtient également le Certificat d’Aptitude à la Profession d’Avocat au sein de la Haute École des Avocats Conseil (HEDAC), avec mention Bien dans le module approfondi de pratique professionnelle (MAAP) « Défense pénale et pénale des affaires ».
          Maître JAGER a bénéficié de prestigieuses expériences professionnelles, notamment au sein de l’Agence Française Anti-corruption (AFA), auprès du parquet des mineurs (P4) du Tribunal judiciaire de PARIS ainsi que dans la section J2 de la JIRS-JUNALCO du parquet de PARIS, intervenant en matière de criminalité organisée financière.
          Forte de ses expériences au sein de cabinets d’avocats renommés, elle a développé une pratique solide du droit pénal et du droit routier.</p>
      </div>
    </div>
  </main>
</template>

<script>
export default {
  name: 'Home',
};
</script>

<style scoped>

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

.caret {
  position: fixed;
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

p {
  text-align: center;
  color: black;
}

.picture-container {
  width: 50%;
  z-index: 2;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 20px;
  top: 15vh;
}

/*.picture {
  width: 200px;
  height: 250px;
  border-radius: 50%;
  background-color: #ccc;
  display: flex;
  justify-content: center;
  align-items: center;
}*/

.columns {
  display: flex;
  flex: 1;
  flex-wrap: wrap;
  height: 500px;
}

.column {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 20px;
  box-sizing: border-box;
}

.left, .right {
  flex-basis: 45%;
}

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
}
</style>
