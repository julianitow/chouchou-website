<template>
  <div id="abilities">
    <div class="container" :class="{ reverse: index! % 2 !== 0 }">
      <div class="left">
        <h2 style="padding-left: 50px;">{{ ability?.name }}</h2>
        <div v-html="ability?.content" class="content"></div>
      </div>
      <div class="right">
        <img class="img" :src="ability?.image.content" :alt="ability?.image.name">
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
