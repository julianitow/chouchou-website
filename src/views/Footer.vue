<!-- src/views/Home.vue -->
<template>
    <div id="footer">
      <footer class="footer">
        <div class="footer-content">
          <p style="color: white;">© 2024 Cabinet Jager. Tous droits réservés.</p>
          <p style="color: white;">Contact: contact@cabinetjager.com</p>
          <p style="color: white;">Adresse: 123 Rue de Paris, 75000 Paris, France</p>
        </div>
      </footer>
    </div>
  </template>
  
  <script>
  export default {
    name: 'Footer',
  };
  </script>
  
  <style scoped>

  .footer {
    background-color: #333;
    color: #fff;
    padding: 20px;
    text-align: center;
    width: 100%;
    position: relative;
  }
  
  .footer-content {
    max-width: 800px;
    margin: 0 auto;
  }
  
  @media (max-width: 768px) {

  }
  </style>
  