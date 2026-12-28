import {
  BUSINESS,
  DEPOT_STEPS,
  FAQ_ITEMS,
  OPENING_HOURS,
  SITE_URL,
  TESTIMONIALS,
} from '@/data/business';
import { getCompositions } from '@/data/compositions';

export const dynamic = 'force-static';

export function GET() {
  const compositions = getCompositions(5);

  const hoursLines = OPENING_HOURS.map((row) => `- **${row.day}** : ${row.time}`).join('\n');
  const depotLines = DEPOT_STEPS.map(
    (step) => `${Number(step.number)}. **${step.title}** — ${step.description}`
  ).join('\n');
  const faqLines = FAQ_ITEMS.map(
    (item) => `### ${item.question}\n\n${item.answer}`
  ).join('\n\n');
  const testimonialsLines = TESTIMONIALS.map(
    (item) => `- **${item.name}** (${item.date}, ${item.rating}/5) : « ${item.text} »`
  ).join('\n');
  const compositionsLines = compositions
    .map((item) => {
      const dateStr = item.timestamp ? item.timestamp.slice(0, 10) : 'Récent';
      const title = item.captionSummary ? `${item.captionSummary} — ` : '';
      const pieces = item.description.length > 0 ? item.description.join(', ') : 'Sélection en boutique';
      return `- **${dateStr}** — ${title}${pieces} ([photo](${SITE_URL}${item.src}))`;
    })
    .join('\n');

  const content = `# ${BUSINESS.name} — ${BUSINESS.tagline}

> ${BUSINESS.description}

## À propos de la boutique

${BUSINESS.alternateName}, tenue par ${BUSINESS.owner}, est une boutique physique de mode seconde main et dépôt-vente située dans le centre de ${BUSINESS.address.addressLocality} (${BUSINESS.address.postalCode}, ${BUSINESS.address.addressRegion}), à proximité immédiate de Bordeaux.

- **Public** : Femmes (collection principale : robes, vestes, hauts, pantalons, chaussures de marque, sacs à main et accessoires), hommes et enfants de plus de 8 ans.
- **Gamme de prix** : ${BUSINESS.priceRange} (prix doux toute l'année).
- **Zone de chalandise** : ${BUSINESS.areaServed.join(', ')}.
- **Marques régulièrement proposées** : ${BUSINESS.brands.join(', ')}, et bien d'autres.
- **Créatrices locales & accessoires** : ${BUSINESS.localCreators.join(', ')}.

## Coordonnées & accès

- **Adresse** : ${BUSINESS.address.formatted}
- **Google Maps** : ${BUSINESS.mapsUrl}
- **Coordonnées GPS** : ${BUSINESS.geo.latitude}, ${BUSINESS.geo.longitude}
- **Téléphone / SMS** : ${BUSINESS.telephoneDisplay} (${BUSINESS.appointmentNote})
- **Email** : ${BUSINESS.email}
- **Instagram** : ${BUSINESS.social.instagram}
- **Facebook** : ${BUSINESS.social.facebook}

## Horaires d'ouverture

${hoursLines}

## Comment déposer vos vêtements (dépôt-vente)

${depotLines}

- **Critères d'acceptation** : ${BUSINESS.consignmentPolicy.acceptedItems}
- **Prise de rendez-vous** : ${BUSINESS.appointmentNote}.
- **Politique de retour pour les achats** : ${BUSINESS.consignmentPolicy.returnPolicy}

## Questions fréquentes (FAQ)

${faqLines}

## Avis clientes

${testimonialsLines}

## Dernières compositions publiées (exemples de pièces en boutique)

*Note : chaque pièce en dépôt-vente est unique ; les compositions ci-dessous illustrent les styles, marques et créations récemment mis en avant sur Instagram et en boutique.*

${compositionsLines}
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}
