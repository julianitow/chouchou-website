<template>
  <div id="abilities">
    <div class="container" :class="{ reverse: index! % 2 !== 0 }">
      <div class="left">
        <h2 style="padding-left: 50px;">{{ ability?.name }}</h2>
        <section class="ability-content">
          <div v-html="sanitizedContent" class="content"></div>
        </section>
      </div>
      <div class="right">
        <img 
        class="img" 
        @load="qualityImageLoaded === false ? onImageLoaded() : $event.preventDefault()"
        :id="`img-${ability?.id}`" :src="ability?.image.content" 
        :alt="ability?.image.name">
      </div>
    </div>
  </div>
</template>


<script lang="ts">
import { defineComponent } from 'vue';
import { _AbilityService, Utils } from '../services';

export default defineComponent({
  name: 'Ability',
  props: {
    ability: Object,
    index: Number,
  },
  data() {
    return {
      qualityImageLoaded: false,
    }
  },
  methods: {
    async onImageLoaded(): Promise<void> {
      const qualityImageBuffer = await _AbilityService.fetchImage(this.ability?.id);
      const imgElement = document.getElementById(`img-${this.ability?.id}`);
      if (imgElement !== null) {
        const image = Utils.bufferToImage(qualityImageBuffer, 'png');
        imgElement.setAttribute('src', image);
        this.qualityImageLoaded = true;
      }
    }
  },
  computed: {
    sanitizedContent() {
      return this.ability?.content.replace(/&nbsp;/g, ' ');
    },
  }
});
</script>

<style scoped>
.container {
  display: flex;
  flex-wrap: wrap;
  /* Permet aux éléments de se répartir sur plusieurs lignes si nécessaire */
  margin: 20px;
  background-color: #fff;
  border: 1px solid #ddd;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  /* Empêche les débordements indésirables */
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
  object-fit: cover;
}

.left {
  flex: 1.5;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  padding: 20px;
  max-width: inherit;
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
  overflow: visible;
  word-wrap: break-word;
  white-space: normal;
}

.ability-content {
  color: black;
  overflow: visible;
  word-wrap: break-word;
  white-space: normal;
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
