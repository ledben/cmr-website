import {
  BUSINESS,
  DEPOT_STEPS,
  FAQ_ITEMS,
  OPENING_HOURS,
  SITE_URL,
} from '@/data/business';
import { getCompositions } from '@/data/compositions';

const StructuredData = () => {
  const compositions = getCompositions(5);

  const openingHoursSpecification = OPENING_HOURS.filter((row) => !row.closed).flatMap(
    (row) =>
      row.slots.map((slot) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: row.schemaDay,
        opens: slot.opens,
        closes: slot.closes,
      }))
  );

  const imageAttribution = {
    creator: {
      '@type': 'Organization',
      name: BUSINESS.name,
    },
    creditText: BUSINESS.name,
    copyrightNotice: `© ${BUSINESS.name}`,
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BUSINESS.alternateName,
        inLanguage: 'fr-FR',
        description: BUSINESS.description,
        publisher: {
          '@id': `${SITE_URL}/#store`,
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: `${BUSINESS.name} | ${BUSINESS.tagline}`,
        inLanguage: 'fr-FR',
        description: BUSINESS.description,
        isPartOf: {
          '@id': `${SITE_URL}/#website`,
        },
        about: {
          '@id': `${SITE_URL}/#store`,
        },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/boutique.jpg`,
          width: 4200,
          height: 2797,
          ...imageAttribution,
        },
      },
      {
        '@type': 'ClothingStore',
        '@id': `${SITE_URL}/#store`,
        name: BUSINESS.name,
        alternateName: BUSINESS.alternateName,
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
        image: `${SITE_URL}/boutique.jpg`,
        description: BUSINESS.shortDescription,
        founder: {
          '@type': 'Person',
          name: BUSINESS.owner,
        },
        telephone: BUSINESS.telephone,
        email: BUSINESS.email,
        priceRange: BUSINESS.priceRange,
        currenciesAccepted: 'EUR',
        address: {
          '@type': 'PostalAddress',
          streetAddress: BUSINESS.address.streetAddress,
          addressLocality: BUSINESS.address.addressLocality,
          postalCode: BUSINESS.address.postalCode,
          addressRegion: BUSINESS.address.addressRegion,
          addressCountry: BUSINESS.address.addressCountry,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: BUSINESS.geo.latitude,
          longitude: BUSINESS.geo.longitude,
        },
        hasMap: BUSINESS.mapsUrl,
        sameAs: [BUSINESS.social.instagram, BUSINESS.social.facebook],
        areaServed: BUSINESS.areaServed.map((place) => ({
          '@type': 'AdministrativeArea',
          name: place,
        })),
        openingHoursSpecification,
        knowsAbout: [
          'Dépôt-vente vêtements femme',
          'Mode seconde main',
          'Mode éco-responsable',
          ...BUSINESS.brands,
          ...BUSINESS.localCreators,
        ],
        hasMerchantReturnPolicy: {
          '@type': 'MerchantReturnPolicy',
          applicableCountry: 'FR',
          returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
        },
        potentialAction: {
          '@type': 'ReserveAction',
          name: 'Prendre rendez-vous pour déposer des vêtements',
          description: BUSINESS.appointmentNote,
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `tel:${BUSINESS.telephone}`,
            actionPlatform: [
              'http://schema.org/DesktopWebPlatform',
              'http://schema.org/MobileWebPlatform',
            ],
          },
        },
      },
      {
        '@type': 'Service',
        '@id': `${SITE_URL}/#consignment-service`,
        name: "Dépôt-vente de vêtements, chaussures et accessoires chez Dress'in",
        serviceType: 'Dépôt-vente mode seconde main',
        provider: {
          '@id': `${SITE_URL}/#store`,
        },
        areaServed: BUSINESS.areaServed.map((place) => ({
          '@type': 'AdministrativeArea',
          name: place,
        })),
        description: `${BUSINESS.consignmentPolicy.acceptedItems} Durée du dépôt : ${BUSINESS.consignmentPolicy.durationMonths} mois. Rémunération : ${BUSINESS.consignmentPolicy.sellerCommissionPercent}% des ventes. Rendez-vous obligatoire (${BUSINESS.appointmentNote}).`,
      },
      {
        '@type': 'HowTo',
        '@id': `${SITE_URL}/#depot-howto`,
        name: "Comment déposer vos vêtements en dépôt-vente chez Dress'in à Cestas",
        description:
          'Étapes pour donner une seconde vie à vos vêtements, chaussures et accessoires dans notre boutique de Cestas.',
        step: DEPOT_STEPS.map((step, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: step.title,
          text: step.description,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: FAQ_ITEMS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#compositions`,
        name: "Dernières compositions mode seconde main chez Dress'in Cestas",
        numberOfItems: compositions.length,
        itemListElement: compositions.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'ImageObject',
            name: item.captionSummary || item.alt,
            description:
              item.description.length > 0
                ? item.description.join(', ')
                : item.alt,
            contentUrl: `${SITE_URL}${item.src}`,
            url: `${SITE_URL}/#compositions`,
            ...(item.timestamp ? { datePublished: item.timestamp } : {}),
            ...imageAttribution,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
      }}
    />
  );
};

export default StructuredData;
