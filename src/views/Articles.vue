<!-- src/views/Home.vue -->
<template>
    <div class="articles">
      <div class="card-container">
        <div class="card" @click="openPopup('popup1')">
          <img src="https://via.placeholder.com/300" alt="Card Image" />
          <h2 class="card-title">{{ article1.title }}</h2>
        </div>
        <div class="card" @click="openPopup('popup2')">
          <img src="https://via.placeholder.com/300" alt="Card Image" />
          <h2 class="card-title">Article 2</h2>
        </div>
        <div class="card" @click="openPopup('popup3')">
          <img src="https://via.placeholder.com/300" alt="Card Image" />
          <h2 class="card-title">Article 3</h2>
        </div>
      </div>
    </div><!-- card container-->
    <div class="popup" id="popup1">
      <div class="popup-content">
        <span class="close" @click="closePopup('popup1')">&times;</span>
        <h2>{{ article1.title }}</h2>
        <div class="article-content" v-html="article1.content"></div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'Home',
    data() {
      return {
        article1: {
          title: "COMPARUTION SUR RECONNAISSANCE PRÉALABLE DE CULPABILITÉ",
          content: ""
        + "La Comparution sur Reconnaissance Préalable de Culpabilité (CRPC) est une procédure pénale spécifique permettant à une personne soupçonnée d'avoir commis une infraction de reconnaître sa culpabilité devant le procureur de la République en échange d'une sanction allégée. Ce cours magistral explorera en profondeur les principes, les procédures et les enjeux de la CRPC dans le système judiciaire français."
        + "I- Conditions de la CRPC"
        + "●	Infractions XXXXXX"
        + "●	Reconnaissance des faits"
        + "●	Aucune nullité soulevées"
        + "●	Acceptation pine proposée"

        + "II. Déroulement de la Procédure CRPC :"
        + "1.	Convocation par le Procureur : Lorsque le procureur dispose d'indices suffisants de la commission d'une infraction, il peut convoquer l'auteur présumé des faits pour une CRPC. Cette convocation est accompagnée d'un document présentant les faits reprochés et les droits de la personne mise en cause."
        + "2.	Entretien avec le Procureur : Au cours de cet entretien, le procureur expose à la personne mise en cause les éléments de preuve à charge et lui offre la possibilité de reconnaître sa culpabilité. L'individu peut être assisté par un avocat lors de cet entretien."
        + "3.	Proposition de Sanction : Si la personne reconnaît sa culpabilité, le procureur lui fait une proposition de sanction. Cette sanction est discutée entre les parties afin d'aboutir à un accord."
        + "4.	Homologation par le Juge : Une fois l'accord trouvé entre le procureur et la personne mise en cause, il est soumis à l'homologation d'un juge. Si le juge valide l'accord, celui-ci devient exécutoire et met fin à la procédure."
        } 
      }
    },
    methods: {
      openPopup(popupId) {
        document.getElementById(popupId).style.display = 'flex';
      },
      closePopup(popupId) {
        document.getElementById(popupId).style.display = 'none';
      }
    }
  };
  </script>
  
  <style scoped>

  .card-container {
    display: flex;
    justify-content: space-around;
    flex-wrap: wrap;
    gap: 20px;
    padding: 20px;
  }

  .card {
    width: 200px;
    padding: 15px;
    border: 1px solid #ccc;
    border-radius: 8px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    text-align: center;
    cursor: pointer;
    transition: transform 0.3s ease;
  }

  .card:hover {
    transform: scale(1.05);
  }

  .card img {
    width: 100%;
    height: auto;
    border-radius: 8px;
  }

  .card-title {
    margin-top: 10px;
    font-size: 18px;
    color: #333;
  }

  /* Popups */
  .popup {
    display: none; /* Hidden by default */
    position: fixed;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.6);
    justify-content: center;
    align-items: center;
  }

  .popup-content {
    background-color: #fff;
    padding: 20px;
    border-radius: 8px;
    width: 80%;
    max-width: 1200px;
    text-align: center;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    position: relative;
    overflow-y: auto;
  }

  .popup-content h2 {
    margin-top: 0;
  }

  .popup-content p {
    text-align: left;
  }

  .close {
    position: absolute;
    top: 10px;
    right: 10px;
    font-size: 20px;
    cursor: pointer;
  }

  .column-title {
    align-self: center;
    margin-bottom: 1rem;
    font-size: 24px; /* Ajuster la taille de police selon les besoins */
    font-weight: bold;
    top: 0;
  }
  
  .overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    background: rgba(255, 255, 255, 0.6)
  }
  
  p {
    text-align: center;
    z-index: 2;
    color: black;
  }
  
  .abilities {
    display: flex;
    flex-wrap: wrap;
    height: calc(100vh - 70px); /* Adjust based on your navbar height */
    box-sizing: border-box;
    padding: 20px;
    /*background: url('../assets/img/home-background-croped.jpg');*/
    background-size: cover;
    overflow: hidden;
  }
  
  .picture-container {
    width: 50%;
    z-index: 2;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 20px;
    position: absolute;
    top: 15vh;
  }
  
  .picture {
    width: 200px;
    height: 250px;
    border-radius: 50%;
    background-color: #ccc;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  
  .columns {
    display: flex;
    flex: 1;
    flex-wrap: wrap;
    align-items: stretch;
  }
  
  .column {
    flex: 1;
    display: flex;
    flex-direction: column;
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
    /* Adjustments for smaller screens */
    .popup-content {
      top: 90px; /* Adjust position under the navbar for smaller screens */
    }
  }

  @media (max-width: 320px) {
    /* Adjustments specifically for iPhone SE and similar small screens */
    .popup-content {
      top: 100px; /* Further adjust position for smaller screens */
    }
  }
  
  @media (max-width: 768px) {

    .popup {
      overflow-y: auto;
      z-index: 2;
    }

    .popup-content {
      top: 90px;
    }
  
    .articles {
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
  