<template>
  <div id="presentation" v-if="presentation">
    <div class="container">
      <div class="left">
        <img class="img" @load="onImageLoaded" :src="presentation.image.content as any" :alt="presentation.image.name">
        <div class="quote">
          {{ presentation.quote }}
        </div>
      </div>
      <div class="right">
        <h2 style="padding-left: 50px;">{{ presentation.title }}</h2>
        <div class="content" v-html="sanitizedContent">
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { IPresentation, isValidPresentation } from '../interfaces';
import { _PresentationService, Utils } from '../services';

export default defineComponent({
  name: 'LawyerComponent',
  props: {
    previewContent: Object,
  },
  data() {
    let presentation: IPresentation | undefined;
    return {
      ready: false,
      presentation,
    }
  },
  methods: {
    async fetchPresentation(): Promise<void> {
      if (
        (this.previewContent !== undefined)
        && (isValidPresentation(this.previewContent))
      ) {
        this.presentation = this.previewContent as IPresentation;
      }
      this.presentation = await _PresentationService.fetch();
      this.presentation.image.content = Utils.toImage(this.presentation.image);
      this.ready = true;
    },
    async onImageLoaded(): Promise<void> {
      const qualityImageBuffer = await _PresentationService.fetchImage(this.presentation?.id ?? '');
      const imgElement = document.getElementById(`img-${this.presentation?.id}`);
      if (imgElement !== null) {
        const image = Utils.bufferToImage(qualityImageBuffer, 'png');
        imgElement.setAttribute('src', image);
      }
    },
    setPresentationFromMessage(data: any) {
      if (isValidPresentation(data)) {
        this.presentation = data as IPresentation;
        this.presentation.image.content = Utils.toImage(this.presentation.image);
        this.ready = true;
      }
    }
  },
  computed: {
    sanitizedContent() {
      return this.presentation?.content.replace(/&nbsp;/g, ' ');
    },
  },
  mounted() {
    this.fetchPresentation();
    window.addEventListener('message', (event) => {
      this.setPresentationFromMessage(event.data);
    });
  },
});
</script>

<style scoped>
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
  position: relative;
}

.left img {
  max-width: 100%;
  height: auto;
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
  margin-top: 100%;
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

  .left,
  .right {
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
