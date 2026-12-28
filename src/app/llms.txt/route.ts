import { BUSINESS, OPENING_HOURS, SITE_URL } from '@/data/business';

export const dynamic = 'force-static';

export function GET() {
  const hoursLines = OPENING_HOURS.map((row) => `- **${row.day}** : ${row.time}`).join('\n');

  const content = `# ${BUSINESS.name} — ${BUSINESS.alternateName}

> ${BUSINESS.shortDescription}

## Informations essentielles

- **Site officiel** : ${SITE_URL}
- **Adresse** : ${BUSINESS.address.formatted} (Gironde, France — près de Bordeaux)
- **Coordonnées GPS** : ${BUSINESS.geo.latitude}, ${BUSINESS.geo.longitude}
- **Téléphone / SMS** : ${BUSINESS.telephoneDisplay} (${BUSINESS.appointmentNote})
- **Email** : ${BUSINESS.email}
- **Instagram** : ${BUSINESS.social.instagram}
- **Facebook** : ${BUSINESS.social.facebook}
- **Zone desservie** : ${BUSINESS.areaServed.join(', ')}

## Horaires d'ouverture

${hoursLines}

## Fonctionnement du dépôt-vente

- **Rendez-vous** : Obligatoire (${BUSINESS.appointmentNote}). Dépôts acceptés ${BUSINESS.consignmentPolicy.dropOffDays.toLowerCase()}.
- **Articles acceptés** : ${BUSINESS.consignmentPolicy.acceptedItems}
- **Durée du dépôt** : ${BUSINESS.consignmentPolicy.durationMonths} mois.
- **Rémunération** : ${BUSINESS.consignmentPolicy.sellerCommissionPercent}% du montant des ventes reversé au déposant.
- **Invendus** : ${BUSINESS.consignmentPolicy.unsoldPolicy}.
- **Politique de retour (achats)** : ${BUSINESS.consignmentPolicy.returnPolicy}

## Marques et créatrices fréquemment disponibles

- **Prêt-à-porter & chaussures** : ${BUSINESS.brands.join(', ')}.
- **Bijoux & créatrices locales** : ${BUSINESS.localCreators.join(', ')}.

## Ressources pour agents et LLM

- [Version complète avec FAQ, témoignages et dernières compositions](${SITE_URL}/llms-full.txt)
- [Page d'accueil HTML](${SITE_URL}/)
- [Sitemap XML](${SITE_URL}/sitemap.xml)
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}
