<template>
  <div id="abilities">
    <div class="container" :class="{ reverse: index! % 2 !== 0 }">
      <div class="left">
        <h2 style="padding-left: 50px;">DROIT ROUTIER</h2>
        <p class="content">
          Dans le domaine complexe et souvent méconnu du droit routier, Maître Cyriel JAGER se distingue par une
          expertise approfondie et une approche personnalisée pour défendre les conducteurs face aux aléas juridiques.
          Avec une formation d'excellence et une expérience solide, elle met en œuvre des stratégies de défense adaptées
          à chaque dossier, qu'il s'agisse d'excès de vitesse, de conduite sous l'influence de substances, d'accidents
          ou de pertes de points de permis. Consciente des enjeux pour ses clients, Maître JAGER privilégie une relation
          de confiance fondée sur une écoute attentive et des conseils éclairés.
          <br><br>
          Son cabinet offre un accompagnement complet en droit routier, couvrant à la fois les aspects pénaux et
          administratifs des infractions. Qu'il s'agisse de représenter des auteurs ou des victimes d'infractions
          routières, ou d'intervenir pour la suspension, l'invalidation ou la restitution de permis, Maître JAGER agit
          avec professionnalisme, détermination et humanité pour protéger les droits de ses clients à chaque étape de
          leur procédure.
        </p>
      </div>
      <div class="right">
        <img class="img" src="/assets/img/roads-rights.jpg" alt="Avocat">
      </div>
    </div>
  </div>
</template>


<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'Ability',
  props: {
    ability: Object,
    index: Number,
  },
  mounted() {
    console.log(this.ability);
  }
});
</script>

<style scoped>
.container {
  display: flex;
  flex-direction: row;
  margin: 20px;
  background-color: #fff;
  border: 1px solid #ddd;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.container.reverse {
  flex-direction: row-reverse;
  /* Inverse l'ordre du contenu */
}

.right,
.left {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.right img,
.left img {
  max-width: 100%;
  height: auto;
}

.left {
  flex: 1.5;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  padding: 20px;
}

.left h2 {
  font-size: 24px;
  color: #333;
  margin-bottom: 20px;
}

.left p {
  font-size: 16px;
  line-height: 1.6;
  color: #555;
}

@media (max-width: 768px) {
  .container {
    flex-direction: column;
  }

  .container.reverse {
    flex-direction: column;
    /* Pas d'inversion en mobile */
  }

  .left,
  .right {
    padding: 10px;
  }

  .left h2 {
    font-size: 20px;
  }

  .left p {
    font-size: 14px;
  }
}
</style>
