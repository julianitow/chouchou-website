<template>
    <h2>{{ article.title }}</h2>
    <div v-html="article.content"></div>
</template>
<script>
export default {
  name: 'Article1',
    data() {
      return {
        article: {
          title: "COMPARUTION SUR RECONNAISSANCE PRÉALABLE DE CULPABILITÉ",
          content: ""
          + "La Comparution sur Reconnaissance Préalable de Culpabilité (CRPC) est une procédure pénale spécifique permettant à une personne soupçonnée d'avoir commis une infraction de reconnaître sa culpabilité devant le procureur de la République en échange d'une sanction allégée. Ce cours magistral explorera en profondeur les principes, les procédures et les enjeux de la CRPC dans le système judiciaire français."
          + "I- Conditions de la CRPC"
          + "●	Infractions XXXXXX"
          + "●	Reconnaissance des faits"
          + "●	Aucune nullité soulevées"
          + "●	Acceptation pine proposée"

          + "II. Déroulement de la Procédure CRPC :"
          + "1.	Convocation par le Procureur : Lorsque le procureur dispose d'indices suffisants de la commission d'une infraction, il peut convoquer l'auteur présumé des faits pour une CRPC. Cette convocation est accompagnée d'un document présentant les faits reprochés et les droits de la personne mise en cause."
          + "2.	Entretien avec le Procureur : Au cours de cet entretien, le procureur expose à la personne mise en cause les éléments de preuve à charge et lui offre la possibilité de reconnaître sa culpabilité. L'individu peut être assisté par un avocat lors de cet entretien."
          + "3.	Proposition de Sanction : Si la personne reconnaît sa culpabilité, le procureur lui fait une proposition de sanction. Cette sanction est discutée entre les parties afin d'aboutir à un accord."
          + "4.	Homologation par le Juge : Une fois l'accord trouvé entre le procureur et la personne mise en cause, il est soumis à l'homologation d'un juge. Si le juge valide l'accord, celui-ci devient exécutoire et met fin à la procédure."
        } 
      }
    },
};
</script>