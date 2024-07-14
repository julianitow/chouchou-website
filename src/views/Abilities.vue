<template>
  <div id="abilities">
    <div class="ability">
      <div class="title-container">
        <h3 class="title">DOMAINE DE COMPÉTENCES</h3>
      </div>
      <div class="container">
        <div class="top">
          <h2 class="section-title title">Droit routier</h2>
          <div class="content aligned">
            <p>
              Dans le domaine particulier du droit routier, où chaque virage peut réserver son lot de surprises
              juridiques, il est essentiel de s'appuyer sur des professionnels pour assurer une défense solide et
              efficace.
            </p>
            <p>
              Maître Cyriel JAGER, intervenant essentiellement en droit routier, offre un éclairage précieux sur ce
              domaine complexe, souvent méconnu, mais crucial pour les conducteurs.
            </p>
            <p>
              Au cœur du droit routier se trouve le Code de la route, un carrefour de règles et de réglementations en
              constante évolution dont la compréhension demande une expertise pointue.
            </p>
            <p>
              Bénéficiant d’une formation d’excellence, Maître JAGER met à profit ses compétences et son expérience pour
              élaborer des stratégies de défense adaptées aux spécificités de chaque dossier afin d’accompagner au mieux
              ses clients, et ce, avec la détermination, le professionnalisme et l’humanité qui la caractérisent.
            </p>
            <p>
              Consciente des enjeux auxquels sont confrontés ses clients, elle attache une grande importance à la
              relation de confiance qu’elle établit avec ces derniers en prenant le temps d'écouter attentivement leurs
              préoccupations et de comprendre les tenants et aboutissants de leur affaire, afin de leur offrir un
              accompagnement personnalisé et des conseils juridiques éclairés.
            </p>
            <p style="text-decoration: underline;">
              Qu’il s’agisse d’excès de vitesse, de conduite sous l’empire d’un état alcoolique/sous ivresse manifeste
              ou après avoir fait usage de stupéfiants, d'utilisation du téléphone au volant, de non-respect de l’arrêt
              imposé par un feu rouge ou un stop, d’accident routier, de suspension ou de perte totale des points du
              permis de conduire etc., Maître JAGER intervient à chaque étape de votre dossier pour vous soutenir et
              défendre vos droits.
            </p>
            <p style="font-weight: bold;">
              Le Cabinet propose ainsi une gamme complète de services en droit routier, couvrant tous les aspects de la
              défense des conducteurs, tant sur le plan pénal, en assistant ou représentant les auteurs comme les
              victimes d’infractions routières, que sur le plan administratif, dans le cadre d’invalidation ou de
              suspension administrative du permis de conduire, ou encore de demande de restitution de points.
            </p>
          </div>
        </div>
      </div>
    </div>
    <div class="ability" style="margin-top: 10px;">
      <div class="container bottom">
        <div class="bottom">
          <h2 class="section-title title">Droit Pénal</h2>
          <div class="content aligned">
            <p>
              Le droit pénal est une branche essentielle du système juridique chargée de définir les infractions
              (contraventions, délits et crimes) et de déterminer les peines qui en découlent.
            </p>
            <p>
              Régi par un corpus législatif et jurisprudentiel dense visant à définir les règles de conduite imposées
              par la société à ses citoyens, l’appréhension de la procédure pénale peut s’avérer complexe.
            </p>
            <p>
              Maître JAGER, qui a bénéficié d’une formation pénaliste complète, met son expérience au service de ses
              clients en leur apportant des conseils juridiques avisés et en les accompagnant à chaque étape de la
              procédure pénale.
            </p>
            <p style="font-weight: bold;">
              Du dépôt de plainte à l'audience de jugement, en passant par l’assistance en garde à vue/audition libre ou
              lors de l’instruction, jusqu’à l’exécution de la peine prononcée par la juridiction, Maître JAGER veille à
              ce que les droits de ses clients soient respectés tout au long de la procédure et à ce qu'ils bénéficient
              d'une défense efficace et éclairée.
            </p>
            <p>
              Quel que soit le type d’infraction (<a style="color: inherit; text-decoration: underline;">violences, atteintes sexuelles, harcèlement, vol, escroquerie,
              blanchiment, corruption, homicide, infractions en lien avec les stupéfiants/alcool etc.</a>), Maître JAGER
              analyse minutieusement la régularité de la procédure pénale pour soulever les nullités potentielles et
              ainsi obtenir la relaxe ou l’acquittement de ses clients.
            </p>
            <p>
              Le droit pénal est un domaine vaste où les enjeux sont significatifs et où les conséquences peuvent être
              lourdes tant pour les personnes prévenues/accusées que les victimes.
            </p>
            <p>
              Chaque affaire pénale étant unique, Maître JAGER adopte une approche <a style="color: inherit; font-weight: bold;"> personnalisée et confidentielle</a> pour
              chacun de ses clients avec la détermination, le professionnalisme et l’humanité qui la caractérisent.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home',
};
</script>

<style scoped>
#abilities {
  margin-top: 10vh;
}

.ability {
  font-family: 'Helvetica Neue', Arial, sans-serif;
  color: #333;
  max-width: 900px;
  margin-left: auto;
  margin-right: auto;
  padding: 20px;
  background-color: #f9f9f9;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
}

h3.title {
  font-size: 24px;
  color: #222;
  border-bottom: 2px solid #555;
  padding-bottom: 5px;
}

h2.title {
  font-size: 36px;
  margin: 0;
  text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.3);
  color: #000 !important;
}

.divider {
  width: 100%;
  height: 2px;
  background-color: #ccc;
  margin: 20px 0;
  opacity: 0.6;
}

.section-title {
  margin-top: 20px;
  text-align: center;
  font-weight: bold;
}

.aligned {
  text-align: justify;
  margin: 0 auto;
  width: 80%;
}

.container {
  background-color: #f8f9fa;
  border-radius: 8px 8px 0 0;
}

.bottom {
  margin-bottom: 10px;
  ;
}

a.section-title {
  display: block;
  text-align: center;
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 20px;
  color: #007bff;
  transition: color 0.3s;
}

a.section-title:hover {
  color: #0056b3;
}

p {
  margin: 0 0 20px 0;
}

.divider {
  width: 100%;
  height: 1px;
  background-color: #dee2e6;
  margin: 20px 0;
}
</style>
