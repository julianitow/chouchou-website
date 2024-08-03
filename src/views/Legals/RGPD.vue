<template>
    <h2>{{ legal.title }}</h2>
    <div v-html="legal.content"></div>
</template>
<script>
export default {
    name: 'RGPD',
    data() {
      return {
        legal: {
          title: "Confidentialité",
          content: ""
            + "<h3>ARTICLE 1 : PRÉAMBULE</h3>"
            + "La présente politique de confidentialité a pour but d’informer les utilisateurs du site :<br>"
            + "• Sur la manière dont sont collectées leurs données personnelles. Sont considérées comme des données personnelles, toute information permettant d’identifier un utilisateur. A ce titre, il peut s’agir : de ses noms et prénoms, de son âge, de son adresse postale ou email, de sa localisation ou encore de son adresse IP (liste non-exhaustive) ;<br>"
            + "• Sur les droits dont ils disposent concernant ces données ;<br>"
            + "• Sur la personne responsable du traitement des données à caractère personnel collectées et traitées ;<br>"
            + "• Sur les destinataires de ces données personnelles ;<br>"
            + "• Sur la politique du site en matière de cookies.<br>"
            + "Cette politique complète les mentions légales et les conditions générales consultables sur les pages Mentions Légales et Conditions Générales.<br>"
            + "<h3>ARTICLE 2 : PRINCIPES RELATIFS À LA COLLECTE ET AU TRAITEMENT DES DONNÉES PERSONNELLES</h3>"
            + "Conformément à l’article 5 du Règlement européen 2016/679, les données à caractère personnel sont :<br>"
            + "• Traitées de manière licite, loyale et transparente au regard de la personne concernée ;<br>"
            + "• Collectées pour des finalités déterminées (cf. Article 3.1 des présentes), explicites et légitimes, et ne pas être traitées ultérieurement d’une manière incompatible avec ces finalités ;<br>"
            + "• Adéquates, pertinentes et limitées à ce qui est nécessaire au regard des finalités pour lesquelles elles sont traitées ;<br>"
            + "• Exactes et, si nécessaire, tenues à jour. Toutes les mesures raisonnables doivent être prises pour que les données à caractère personnel qui sont inexactes, eu égard aux finalités pour lesquelles elles sont traitées, soient effacées ou rectifiées sans tarder ;<br>"
            + "• Conservées sous une forme permettant l’identification des personnes concernées pendant une durée n’excédant pas celle nécessaire au regard des finalités pour lesquelles elles sont traitées ;<br>"
            + "• Traitées de façon à garantir une sécurité appropriée des données collectées, y compris la protection contre le traitement non autorisé ou illicite et contre la perte, la destruction ou les dégâts d’origine accidentelle, à l’aide de mesures techniques ou organisationnelles appropriées.<br>"
            + "Le traitement n’est licite que si, et dans la mesure où, au moins une des conditions suivantes est remplie :<br>"
            + "• La personne concernée a consenti au traitement de ses données à caractère personnel pour une ou plusieurs finalités spécifiques ;<br>"
            + "• Le traitement est nécessaire à l’exécution d’un contrat auquel la personne concernée est partie ou à l’exécution de mesures précontractuelles prises à la demande de celle-ci ;<br>"
            + "• Le traitement est nécessaire au respect d’une obligation légale à laquelle le responsable du traitement est soumis ;<br>"
            + "• Le traitement est nécessaire à la sauvegarde des intérêts vitaux de la personne concernée ou d’une autre personne physique ;<br>"
            + "• Le traitement est nécessaire à l’exécution d’une mission d’intérêt public ou relevant de l’exercice de l’autorité publique dont est investi le responsable du traitement ;<br>"
            + "• Le traitement est nécessaire aux fins des intérêts légitimes poursuivis par le responsable du traitement ou par un tiers, à moins que ne prévalent les intérêts ou les libertés et droits fondamentaux de la personne concernée qui exigent une protection des données à caractère personnel, notamment lorsque la personne concernée est un enfant.<br>"
            + "<h3>ARTICLE 3 : DONNÉES À CARACTÈRE PERSONNEL COLLECTÉES ET TRAITÉES DANS LE CADRE DE LA NAVIGATION SUR LE SITE</h3>"
            + "<h4>Article 3.1 : Données collectées</h4>"
            + "Dans le cadre de l’activité de Maître Cyriel JAGER, elle peut collecter les catégories de données suivantes :<br>"
            + "• Données d’identification : adresse IP (avec port source) de la demande de souscription en ligne, nom, prénom, adresse postale et adresse de courrier électronique, numéro de téléphone, numéro de client, numéro de SIRET, numéro de TVA intra-communautaire<br>"
            + "• Données de facturation et/ou de paiement : coordonnées bancaires, moyen de paiement, référence carte bancaire<br>"
            + "• Données de suivi de la relation Client : demandes d’assistance, correspondance avec le Client, adresse IP (avec port source) des requêtes effectuées par le Client sur sa console de gestion de compte.<br>"
            + "La collecte et le traitement de ces données répond à la (aux) finalité(s) suivante(s) :<br>"
            + "• Pour les besoins de l’exécution et de la gestion du Contrat souscrit par le Client<br>"
            + "• Pour la gestion, la maintenance, la fourniture et la sécurisation du service souscrit<br>"
            + "• Pour satisfaire aux obligations légales en matière d’identification des créateurs de contenus sur Internet (Décret n°2021-1362 du 20 octobre 2021).<br>"
            + "• Pour la gestion des réclamations et différends et les procédures de recouvrement, également par le biais de tiers.<br>"
            + "• Pour évaluer la performance des services délivrés au Client en vue de les améliorer et d’en développer de nouveaux<br>"
            + "• Pour réaliser des actions de fidélisation, de prospection, de sondage et de promotion.<br>"
            + "• Dans le cadre de fusions, ventes d’actifs ou transferts de tout ou partie de son activité, en transférant les données personnelles Clients à la ou aux tierces parties impliquées dans la transaction dans le cadre de la transaction.<br>"
            + "• Pour respecter les obligations légales (incluant les lois anti-fraude, les lois sur le blanchiment d’argent) et/ou pour répondre aux demandes des autorités publiques et gouvernementales dans l’exercice de leurs missions conférées par les lois et règlements en vigueur.<br>"
            + "Les coordonnées bancaires du Client sont utilisées pour la facturation, le paiement et le recouvrement de toute somme due.<br>"
            + "<h4>Article 3.2 : Durée de conservation des données</h4>"
            + "Ces données seront conservées pendant le temps nécessaire à la réalisation de ces finalités et pour une durée maximale à compter de la fin de la relation contractuelle :<br>"
            + "– de 5 (cinq) ans pour les informations relatives à l’identification du Client telles que prévues à l’article 2 du Décret n°2021-1362 du 20 octobre 2021,<br>"
            + "– de 1 (un) an pour les autres informations fournies par le Client telles que prévues à l’article 3 du Décret n°2021-1362 du 20 octobre 2021,<br>"
            + "– de 1 (un) an pour les informations relatives au paiement telles que prévues à l’article 4 du Décret n°2021-1362 du 20 octobre 2021,<br>"
            + "– de 1 (un) an pour les données techniques permettant d’identifier la source de la connexion ou celles relatives aux équipements terminaux utilisés, telles que prévues à aux articles 5 et 7 du Décret n°2021-1362 du 20 octobre 2021,<br>"
            + "– de 1 (un) an pour les données de trafic et de localisation telles que prévues aux articles 6 et 7 du Décret n°2021-1362 du 20 octobre 2021,<br>"
            + "– de 2 (deux) ans concernant les informations relatives à l’identification du Client dans le cadre d’actions de prospection directe.<br>"
            + "La société est susceptible de conserver certaines données à caractère personnel au-delà des délais annoncés ci-dessus afin de remplir ses obligations légales ou réglementaires.<br>"
            + "<h4>Article 3.3 : Hébergement des données</h4>"
            + "L’hébergeur du Site est la société : Julien GUILLAN<br>"
            + "Serveur situé à : Paris (France)<br>"
            + "Site web : <a href=\"https://github.com/julianitow\">https://github.com/julianitow</a><br>"
            + "<h4>Article 3.4 : Politique en matière de “cookies”</h4>"
            + "Le Site utilise des cookies et leur utilisation est définie dans la politique de gestion des cookies accessible sur la page Politique de Cookies.<br>"
        } 
      }
    },
};
</script>