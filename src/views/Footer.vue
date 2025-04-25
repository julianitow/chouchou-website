<!-- src/views/Home.vue -->
<template>
  <div class="popup" id="notice-popup">
    <div class="popup-content">
      <span class="close" @click="closePopup('notice-popup')">&times;</span>
      <div><Legal/></div>
    </div>
  </div>
  <div class="popup" id="terms-popup">
    <div class="popup-content">
      <span class="close" @click="closePopup('terms-popup')">&times;</span>
      <div><Terms/></div>
    </div>
  </div>
  <div class="popup" id="rgpd-popup">
    <div class="popup-content">
      <span class="close" @click="closePopup('rgpd-popup')">&times;</span>
      <div><RGPD/></div>
    </div>
  </div>
  <div id="footer">
      <footer class="footer">
        <div class="footer-content">
          <p style="color: white;">Contact: contact@cabinet-jager.avocat.fr</p>
          <p style="color: white;">Adresse: 87 rue Turenne, 75003 Paris, France</p>
          <p style="color: white;">© 2024 Cabinet Jager. Tous droits réservés.</p>
          <p><a @click="openPopup('notice-popup')">Mentions légales</a> - <a @click="openPopup('terms-popup')">Conditions Générales</a> - <a @click="openPopup('rgpd-popup')">Confidentialité</a></p>
        </div>
      </footer>
    </div>
  </template>
  
  <script>
import { RouterLink } from 'vue-router';
import Legal from './Legals/Notice.vue';
import Terms from './Legals/TermsAndConditions.vue'
import RGPD from './Legals/RGPD.vue';

export default {
    name: 'Footer',
    components: {
      Legal,
      Terms,
      RGPD,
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
.popup {
  display: none; /* Hidden by default */
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%; /* Full height to cover the entire screen */
  background-color: rgba(0, 0, 0, 0.6);
  justify-content: center;
  align-items: center;
  z-index: 3;
  overflow: hidden; /* Prevent scrolling on the popup itself */
}

.popup-content {
  background-color: #fff;
  color: black;
  padding: 20px;
  border-radius: 8px;
  width: 80%;
  max-width: 1200px;
  max-height: 90%; /* Limit the height of the popup content */
  overflow-y: auto; /* Enable vertical scrolling within the popup */
  text-align: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: relative;
  text-align: justify;
}

.popup-content h2 {
  margin-top: 0;
}

.popup-content p {
  text-align: left;
}

.close {
  position: sticky;
  top: 10px;
  margin-left: 95%;
  font-size: 20px;
  cursor: pointer;
}

a {
  font-size: 14px;
  text-decoration: underline;
  cursor: pointer;
  color: #fff;
}

#footer {
  position: fixed;
  bottom: 0;
  width: 100%;
}

.footer {
  background-color: #333;
  color: #fff;
  text-align: center;
  width: 100%;
  position: relative;
}

.footer-content {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.no-scroll {
  overflow: hidden;
}

  
  @media (max-width: 768px) {

  }
  </style>
  