<template>
  <div id="presentation">
      <div class="title-container">
          <h3 class="title">LE CABINET</h3>
      </div>
      <div class="picture-container">
          <figure>
              <img class="picture" src="/assets/img/cyriel.jpg">
              <figcaption>Maître Jager</figcaption>
          </figure>
      </div>
      <div class="columns">
          <div class="overlay"></div>
          <div class="column left">
              <p class="content">
                  Maître Cyriel JAGER, Avocate au Barreau de PARIS, intervient à tous les stades de la procédure pénale et administrative dans toute la France afin de vous assister ou vous représenter devant les différentes juridictions.
                  Titulaire d’une licence ainsi que d’un Master I « Carrière judiciaire et sciences criminelles » obtenus à l’Université PARIS II - Panthéon Assas, Maître JAGER est également diplômée d’un Master II « Droit pénal fondamental et pratique du Droit pénal » de l’Université Paris-Saclay.
              </p>
          </div>
          <div class="divider"></div>
          <div class="column right">
              <p class="content">
                  Elle obtient également le Certificat d’Aptitude à la Profession d’Avocat au sein de la Haute École des Avocats Conseil (HEDAC), avec mention Bien dans le module approfondi de pratique professionnelle (MAAP) « Défense pénale et pénale des affaires ».
                  Maître JAGER a bénéficié de prestigieuses expériences professionnelles, notamment au sein de l’Agence Française Anti-corruption (AFA), auprès du parquet des mineurs (P4) du Tribunal judiciaire de PARIS ainsi que dans la section J2 de la JIRS-JUNALCO du parquet de PARIS, intervenant en matière de criminalité organisée financière.
                  Forte de ses expériences au sein de cabinets d’avocats renommés, elle a développé une pratique solide du droit pénal et du droit routier.
              </p>
          </div>
      </div>
  </div>
</template>

<script>
export default {
  name: 'Presentation',
}
</script>

<style scoped>
#presentation {
  margin-top: 50px;
  font-family: 'Helvetica Neue', Arial, sans-serif;
  color: #333;
  max-width: 900px;
  margin-left: auto;
  margin-right: auto;
  padding: 20px;
  background-color: #f9f9f9;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
}

figcaption {
  text-align: center;
  font-style: italic;
  color: #555;
  margin-top: 10px;
}

p {
  color: #333;
}

.content {
  text-align: justify;
}

.title-container {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}

.title {
  font-size: 24px;
  color: #222;
  border-bottom: 2px solid #555;
  padding-bottom: 5px;
}

.columns {
  display: flex;
  flex-wrap: wrap;
}

.column {
  flex: 1;
  padding: 20px;
  box-sizing: border-box;
}

.left, .right {
  flex-basis: 45%;
}

.divider {
  width: 1px;
  background-color: #ccc;
  opacity: 0.6;
  margin: auto;
}

.picture {
  width: 256px;
  border-radius: 50%;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.picture-container {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 20px 0;
}
</style>
