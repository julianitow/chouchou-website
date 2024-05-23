<!-- src/views/Home.vue -->
<template>
  <div class="home">
    <div class="column left">
      <div class="picture">PHOTO</div>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam non urna vitae libero vulputate aliquam.</p>
    </div>
    <div class="divider"></div>
    <div class="column right">
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam non urna vitae libero vulputate aliquam. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam non urna vitae libero vulputate aliquam.</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home',
};
</script>

<style>
.home {
  display: flex;
  flex-wrap: wrap;
  height: calc(100vh - 70px); /* Adjust based on your navbar height */
  box-sizing: border-box;
  padding: 20px;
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

.picture {
  width: 200px;
  height: 250px;
  border-radius: 50%;
  background-color: #ccc;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 20px;
}

.divider {
  width: 1px; /* Largeur du trait */
  height: 50%; /* Hauteur du trait */
  background-color: #ccc; /* Couleur du trait */
  margin: auto; /* Centrage horizontal */
  opacity: 0.6; /* Opacité */
}

@media (max-width: 768px) {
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
