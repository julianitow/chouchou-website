<template>
  <div id="presentation">
    <div class="container">
    <div class="left">
      <img  class="img" src="/assets/img/cyriel.jpg" alt="Avocat">
      <div class="quote">
        "Maître Cyriel JAGER, Avocate au Barreau de PARIS, intervient à tous les stades de la procédure pénale et administrative dans toute la France afin de vous assister ou vous représenter devant les différentes juridictions."
      </div>
    </div>
    <div class="right">
      <h2 style="padding-left: 50px;">MAÎTRE JAGER</h2>
      <p class="content">
        Titulaire d’une licence ainsi que d’un Master I « Carrière judiciaire et sciences criminelles » obtenus à l’Université PARIS II - Panthéon Assas, Maître JAGER est également diplômée d’un Master II « Droit pénal fondamental et pratique du Droit pénal » de l’Université Paris-Saclay. 

        Elle obtient également le Certificat d’Aptitude à la Profession d’Avocat au sein de la Haute École des Avocats Conseil (HEDAC), avec mention Bien dans le module approfondi de pratique professionnelle (MAAP) « Défense pénale et pénale des affaires ».
        <br><br>
        Maître JAGER a bénéficié de prestigieuses expériences professionnelles, notamment au sein de l’Agence Française Anti-corruption (AFA), auprès du parquet des mineurs (P4) du Tribunal judiciaire de PARIS ainsi que dans la section J2 de la JIRS-JUNALCO du parquet de PARIS, intervenant en matière de criminalité organisée financière.

        Forte de ses expériences au sein de cabinets d’avocats renommés, elle a développé une pratique solide du droit pénal et du droit routier. 
      </p>
      <p style="font-weight: bold; padding-top: 0;" class="content">
        Maître JAGER exerce exclusivement en droit pénal, en droit routier ainsi que dans le contentieux du permis à points, sur l’intégralité du territoire français.
      </p>
    </div>
  </div>
  </div>
</template>

<script>
export default {
  name: 'LawyerComponent'
}
</script>

<style scoped>

.presentation {
  color: #333;
  margin-left: auto;
  margin-right: auto;
  padding: 20px;
  background-color: #f9f9f9;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  display: flex;
  flex-direction: row;
  max-width: 1200px;
  margin: 20px;
  background-color: #fff;
  border: 1px solid #ddd;
}

.img {
  width: 80%;
}

.container {
  display: flex;
  flex-direction: row;
  margin: 20px;
  background-color: #fff;
  border: 1px solid #ddd;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  padding-bottom: 60px;
}

.left {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.left img {
  max-width: 100%;
  height: auto;
  border-radius: 5px;
}

.right {
  flex: 1.5;
  padding: 20px;
}

.right h2 {
  font-size: 24px;
  color: #333;
}

.right p {
  font-size: 16px;
  line-height: 1.6;
  color: #555;
}

.quote {
  background-color: #333;
  color: #fff;
  padding: 20px;
  margin: 20px 0;
  border-radius: 5px;
  font-style: italic;
  position: absolute;
  margin-top: 40%;
  margin-left: 20%;
}

.button-container {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.button-container a {
  background-color: #333;
  color: #fff;
  padding: 10px 20px;
  text-decoration: none;
  border-radius: 5px;
  transition: background-color 0.3s;
}

.button-container a:hover {
  background-color: #555;
}

@media (max-width: 768px) {
  .container {
    flex-direction: column;
    padding-bottom: 20px;
  }

  .left, .right {
    padding: 10px;
  }

  .right h2 {
    font-size: 20px;
  }

  .right p {
    font-size: 14px;
  }

  .quote {
    margin-top: 80%;
    margin-left: 0;
    margin-right: 15px;
    padding-bottom: 10px;
    text-align: center;
  }

  @media (max-width: 768px) {
    .quote {
      background-color: rgba(051, 051, 051, 0.8);
      font-size: small;
      margin-top: 80%;
      margin-left: 80px;
      margin-right: 30px;
      padding-bottom: 10px;
      text-align: center;
    }
  }
}

</style>
