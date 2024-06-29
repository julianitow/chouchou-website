<template>
    <div id="home">
    <!--<div class="picture-container">
      <div class="picture">PHOTO</div>
    </div> -->
    <h3 class="title">LE CABINET</h3>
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
</div>
</template>
<script>
export default {
    name: 'Presentation',
}
</script>
<style>
p {
  text-align: center;
  color: black;
}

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

.picture-container {
  width: 50%;
  z-index: 2;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 20px;
  top: 15vh;
}
</style>