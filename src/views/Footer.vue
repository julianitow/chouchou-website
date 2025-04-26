<template>
  <footer class="footer">
    <div class="footer-content">
      <p>Contact : <a href="mailto:contact@cabinet-jager.avocat.fr">contact@cabinet-jager.avocat.fr</a></p>
      <p>Adresse : 87 rue Turenne, 75003 Paris, France</p>
      <p>© 2024 Cabinet Jager. Tous droits réservés.</p>
      <div class="footer-links">
        <a @click.prevent="openPopup('notice-popup')">Mentions légales</a> - 
        <a @click.prevent="openPopup('terms-popup')">Conditions Générales</a> - 
        <a @click.prevent="openPopup('rgpd-popup')">Confidentialité</a>
      </div>
    </div>

    <!-- Popups -->
    <div v-for="popup in popups" :key="popup.id" :id="popup.id" class="popup" v-show="popup.visible">
      <div class="popup-content">
        <span class="close" @click="closePopup(popup.id)">&times;</span>
        <component :is="popup.component" />
      </div>
    </div>
  </footer>
</template>

<script lang="ts">
import { defineComponent, reactive } from 'vue';
import Legal from './Legals/Notice.vue';
import Terms from './Legals/TermsAndConditions.vue';
import RGPD from './Legals/RGPD.vue';

export default defineComponent({
  name: 'Footer',
  components: {
    Legal,
    Terms,
    RGPD,
  },
  setup() {
    const popups = reactive([
      { id: 'notice-popup', component: Legal, visible: false },
      { id: 'terms-popup', component: Terms, visible: false },
      { id: 'rgpd-popup', component: RGPD, visible: false },
    ]);

    const openPopup = (id: string) => {
      const popup = popups.find(p => p.id === id);
      if (popup) popup.visible = true;
    };

    const closePopup = (id: string) => {
      const popup = popups.find(p => p.id === id);
      if (popup) popup.visible = false;
    };

    return { popups, openPopup, closePopup };
  }
});
</script>

<style scoped>
.footer {
  background-color: #333;
  color: white;
  text-align: center;
  width: 100%;
  padding: 20px;
}

.footer-content p,
.footer-links a {
  font-size: 14px;
  margin: 5px 0;
  color: white;
  text-decoration: none;
}

.footer-links {
  margin-top: 10px;
}

.footer-links a:hover {
  text-decoration: underline;
  cursor: pointer;
}

/* Popups */
.popup {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}

.popup-content {
  color: black;
  background: white;
  padding: 20px;
  border-radius: 8px;
  width: 80%;
  max-width: 800px;
  max-height: 90%;
  overflow-y: auto;
  position: relative;
}

.close {
  position: absolute;
  top: 10px;
  right: 15px;
  font-size: 24px;
  cursor: pointer;
}
</style>
