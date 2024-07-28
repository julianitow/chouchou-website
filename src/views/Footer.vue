<!-- src/views/Home.vue -->
<template>
  <div class="popup" id="legal-popup">
      <div class="popup-content">
        <span class="close" @click="closePopup('legal-popup')">&times;</span>
        <h2>{{ legal.title }}</h2>
        <div class="article-content" v-html="legal.content"></div>
      </div>
    </div>
    <div id="footer">
      <footer class="footer">
        <div class="footer-content">
          <p style="color: white;">Contact: contact@cabinet-jager.avocat.fr</p>
          <p style="color: white;">Adresse: 87 rue Turenne, 75003 Paris, France</p>
          <p style="color: white;">© 2024 Cabinet Jager. Tous droits réservés. <a @click="openPopup('legal-popup')">Mentions légales.</a></p>
        </div>
      </footer>
    </div>
  </template>
  
  <script>
import { RouterLink } from 'vue-router';

export default {
    name: 'Footer',
    data() {
      return {
        legal: {
          title: "Mentions Légales",
          content: "" 
          + "<h3>DEFINITIONS</h2><br>"
          + "Client : tout professionnel ou personne physique capable au sens des articles 1123 et suivants du Code civil, ou personne morale, qui visite le Site objet des présentes conditions générales.<br>"
          + "Prestations et Services : via le site https://cabinet-jager.avocat.fr/, Cyriel JAGER met à disposition des usagers du site des informations relatives aux services proposés et aux activités liées ainsi que des modalités de contact pour en bénéficier ou s’informer.<br>"
          + "Contenu : Ensemble des éléments constituants l’information présente sur le Site, notamment textes – images – vidéos.<br>"
          + "Informations clients : Ci-après dénommé « Information (s) » qui correspondent à l’ensemble des données personnelles susceptibles d’être détenues par Cyriel JAGER pour la gestion de la relation client et l’information des clients ou clients potentiels.<br>"
          + "Utilisateur : Internaute se connectant, utilisant le site https://cabinet-jager.avocat.fr/<br>"
          + "Informations personnelles : « Les informations qui permettent, sous quelque forme que ce soit, directement ou non, l’identification des personnes physiques auxquelles elles s’appliquent » (article 4 de la loi n° 78-17 du 6 janvier 1978).<br>"
          + "Les termes « données à caractère personnel », « personne concernée », « sous-traitant » et « données sensibles » ont le sens défini par le Règlement Général sur la Protection des Données (RGPD : n° 2016-679) repris dans la politique de confidentialité.<br>"
          + "<h3>ARTICLE 1 – LE SITE INTERNET</h3><br>"
          + "En vertu de l’article 6 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l’économie numérique, il est précisé aux utilisateurs du site internet https://cabinet-jager.avocat.fr/ l’identité des différents intervenants dans le cadre de sa réalisation et de son suivi :<br>"
          + "Propriétaire : Me Cyriel JAGER<br>"
          + "Entrepreneur individuel<br>"
          + "176, Boulevard Pereire 75017 PARIS<br>"
          + "SIRET N°980 021 091 00015<br>"
          + "TVA Non applicable<br>"
          + "AVOCAT INSCRIT SUR LE TABLEAU DE L’ORDRE DES AVOCATS DU BARREAU DE PARIS –<br>"
          + "Téléphone: +33 (0)7.65.24.61.01<br>"
          + "Email : contact@cabinet-jager.avocat.fr<br>"
          + "Responsable publication : Me Cyriel JAGER – contact@cabinet-jager.avocat.fr<br>"
          + "Délégué à la protection des données : Me Cyriel JAGER – contact@cabinet-jager.avocat.fr<br>"
          + "<h3>ARTICLE 2 – L’HEBERGEUR ET LE WEBMASTER</h3><br>"
          + "L’hébergeur du Site est la société : Julien GUILLAN<br>"
          + "Serveur situé à : Paris (France)<br>"
          + "Site web : <br>"
          + "Le webmaster du site : Julien GUILLAN<br>"
          + "41 rue Bénard - 75014, Paris<br>"
          + "Téléphone : +33 (0)6.47.04.91.90<br>"
          + "Email : guillan.julien@live.com<br>"
          + "<h3<ARTICLE 3 – ACCES AU SITE</h3><br>"
          + "Le Site est accessible en tout endroit, 7j/7, 24h/24 sauf cas de force majeure, interruption programmée ou non et pouvant découlant d’une nécessité de maintenance.<br>"
          + "En cas de modification, interruption ou suspension du Site, l’Editeur ne saurait être tenu responsable.<br>"
          + "<h3>ARTICLE 4 – COLLECTE DES DONNEES</h3><br>"
          + "Le Site assure à l’Utilisateur une collecte et un traitement d’informations personnelles dans le respect de la vie privée conformément à la loi n°78-17 du 6 janvier 1978 relative à l’informatique, aux fichiers et aux libertés.<br>"
          + "En vertu de la loi Informatique et Libertés, en date du 6 janvier 1978, l’Utilisateur dispose d’un droit d’accès, de rectification, de suppression et d’opposition de ses données personnelles. L’Utilisateur exerce ce droit via le formulaire de contact ci-dessous ;<br>"
          + "Toute utilisation, reproduction, diffusion, commercialisation, modification de toute ou partie du Site, sans autorisation de l’Editeur est prohibée et pourra entraînée des actions et poursuites judiciaires telles que notamment prévues par le Code de la propriété intellectuelle et le Code civil.<br>"
          + "Pour plus d’informations en matière de protection des données à caractère personnelle, se reporter à la Charte en matière de protection des données à caractère personnel du Site accessible à la rubrique « Confidentialité »<br>"
          + "Pour plus d’informations en matière de cookies, se reporter à la Charte en matière de cookies du Site accessible à la rubrique « Politique de Cookies »<br>"
          + "<h3>ARTICLE 5 – CONDITIONS GÉNÉRALES D’UTILISATION DU SITE ET DES SERVICES PROPOSÉS</h3><br>"
          + "Le Site constitue une œuvre de l’esprit protégée par les dispositions du Code de la Propriété Intellectuelle et des Réglementations Internationales applicables.<br>"
          + "Le Client ne peut en aucune manière réutiliser, céder ou exploiter pour son propre compte tout ou partie des éléments ou travaux du Site.<br>"
          + "L’utilisation du site implique l’acceptation pleine et entière des conditions générales d’utilisation ci-après décrites. Ces conditions d’utilisation sont susceptibles d’être modifiées ou complétées à tout moment, les utilisateurs du site sont donc invités à les consulter de manière régulière.<br>"
          + "Ce site internet est normalement accessible à tout moment aux utilisateurs. Une interruption pour raison de maintenance technique peut être toutefois décidée, qui s’efforcera alors de communiquer préalablement aux utilisateurs les dates et heures de l’intervention.<br>"
          + "Le site est mis à jour régulièrement par le responsable de publication. De la même façon, les mentions légales peuvent être modifiées à tout moment : elles s’imposent néanmoins à l’utilisateur qui est invité à s’y référer le plus souvent possible afin d’en prendre connaissance.<br>"
          + "Description des services fournis<br>"
          + "Le site a pour objet de fournir une information concernant l’ensemble des activités du cabinet d’avocat de Maître Cyriel JAGER et le moyen de contacter le cabinet.<br>"
          + "Cyriel JAGER s’efforce de fournir sur le site des informations aussi précises que possible. Toutefois, elle ne pourra être tenue responsable des oublis, des inexactitudes et des carences dans la mise à jour, qu’elles soient de son fait ou du fait des tiers partenaires qui lui fournissent ces informations.<br>"
          + "Toutes les informations indiquées sur le site sont données à titre indicatif, et sont susceptibles d’évoluer. Par ailleurs, les renseignements figurant sur le site internet ne sont pas exhaustifs. Ils sont donnés sous réserve de modifications ayant été apportées depuis leur mise en ligne.<br>"
          + "Limitation contractuelle sur les données techniques<br>"
          + "Le site Internet ne pourra être tenu responsable de dommages matériels liés à l’utilisation du site. De plus, l’utilisateur du site s’engage à accéder au site en utilisant un matériel récent, ne contenant pas de virus et avec un navigateur de dernière génération mis-à-jour.<br>"
          + "Le site est hébergé chez un prestataire sur le territoire de l’Union Européenne conformément aux dispositions du Règlement Général sur la Protection des Données (RGPD : n° 2016-679)<br>"
          + "L’objectif est d’apporter une prestation qui assure le meilleur taux d’accessibilité.<br>"
          + "L’hébergeur assure la continuité de son service 24 Heures sur 24, tous les jours de l’année. Il se réserve néanmoins la possibilité d’interrompre le service d’hébergement pour les durées les plus courtes possibles notamment à des fins de maintenance, d’amélioration de ses infrastructures, de défaillance de ses infrastructures ou si les Prestations et Services génèrent un trafic réputé anormal.<br>"
          + "Cyriel JAGER et l’hébergeur ne pourront être tenus responsables en cas de dysfonctionnement du réseau Internet, des lignes téléphoniques ou du matériel informatique et de téléphonie lié notamment à l’encombrement du réseau empêchant l’accès au serveur.<br>"
          + "Propriété intellectuelle et contrefaçon<br>"
          + "Cyriel JAGER est propriétaire des droits de propriété intellectuelle et détient les droits d’usage sur tous les éléments accessibles sur le site internet, notamment les textes, images, graphismes, logos, vidéos, icônes et sons sous réserve des contenus appartenant à la plateforme O2Switch.<br>"
          + "Toute reproduction, représentation, modification, publication, adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite, sauf autorisation écrite préalable d’un responsable.<br>"
          + "Toute exploitation non autorisée du site ou de l’un quelconque des éléments qu’il contient sera considérée comme constitutive d’une contrefaçon et poursuivie conformément aux dispositions des articles L.335-2 et suivants du Code de Propriété Intellectuelle.<br>"
          + "Limitations de responsabilité<br>"
          + "Cyriel JAGER agit en tant qu’éditeur du site. Me JAGER est responsable de la qualité et de la véracité du Contenu qu’elle publie.<br>"
          + "Clémence JAGER ne pourra être tenue responsable des dommages directs et indirects causés au matériel de l’utilisateur, lors de l’accès au site internet de Cyriel JAGER, et résultant soit de l’utilisation d’un matériel ne répondant pas aux spécifications indiquées au point 4, soit de l’apparition d’un bug ou d’une incompatibilité.<br>"
          + "Clémence JAGER ne pourra également être tenu responsable des dommages indirects (tels par exemple qu’une perte d’une chance) consécutifs à l’utilisation du site.<br>"
          + "Un formulaire de contact est mis à la disposition des utilisateurs qui sont priés de n’y inscrire aucune information non pertinente et de se limiter aux informations nécessaires à une première prise de contact. Les utilisateurs doivent, du reste, s’abstenir d’inscrire toute information ayant le caractère de donnée personnelle qui contreviendrait aux dispositions en vigueur, en particulier des informations non pertinentes ou erronées sur un tiers qui auraient le caractère de données personnelles. Tout contenu non-conforme sera susceptible d’engagé la responsabilité de l’utilisateur qui l’aura fourni.<br>"
          + "Cyriel JAGER se réserve le droit de supprimer des données personnelles dans le cadre de son maintien en conformité et de l’application des procédures de suppression de données personnelles. Le cas échéant Cyriel JAGER se réserve également la possibilité de mettre en cause la responsabilité civile et/ou pénale de l’utilisateur, notamment en cas de message à caractère raciste, injurieux, diffamant, ou pornographique, quel que soit le support utilisé (texte, photographie …).<br>"
          + "<h3>ARTICLE 6 – MÉDIATION, DROIT APPLICABLE ET JURIDICTION</h3><br>"
          + "Tout litige en relation avec l’utilisation du site est soumis au droit français. En dehors des cas où la loi ne le permet pas, il est fait attribution exclusive de juridiction aux tribunaux compétents de Paris.<br>"
          + "Conformément aux dispositions des articles L.612-1 et suivants du Code de la consommation, vous avez la possibilité, en cas de litige, de recourir gratuitement au Médiateur de la consommation auprès du Conseil National des Barreaux (CNB) dont les coordonnées sont les suivantes :<br>"
          + "CNB,<br>"
          + "Médiateur à la consommation<br>"
          + "180 boulevard Haussmann – 75008 PARIS.<br>"
          + "Pour plus d’information, vous pouvez vous connecter sur la plateforme : <a href=\"https://www.economie.gouv.fr/mediation-conso\">https://www.economie.gouv.fr/mediation-conso </a><br>"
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
  position: absolute;
  top: 10px;
  right: 10px;
  font-size: 20px;
  cursor: pointer;
}

a {
  text-decoration: underline;
  cursor: pointer;
  color: #fff;
}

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

.no-scroll {
  overflow: hidden;
}

  
  @media (max-width: 768px) {

  }
  </style>
  