import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/business';
import { getCompositions, getLatestCompositionDate } from '@/data/compositions';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = getLatestCompositionDate();
  const compositions = getCompositions(5);

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
      images: [
        `${SITE_URL}/boutique.jpg`,
        `${SITE_URL}/logo.png`,
        ...compositions.map((item) => `${SITE_URL}${item.src}`),
      ],
    },
  ];
}
