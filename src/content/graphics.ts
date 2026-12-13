export interface Graphic {
  image: string;
  alt: { sv: string; en: string };
  title: { sv: string; en: string };
}

export const footballImages = {
  garments: {
    image: 'images/vasaifk-trojor.webp',
    width: 480,
    height: 330,
    alt: {
      sv: 'En marinblå och en grå huvtröja med motivet Vasa IFK 1900 på bröstet.',
      en: 'A navy hoodie and a grey hoodie with the Vasa IFK 1900 design on the chest.',
    },
  },
  design: {
    image: 'images/vasaifk1900-preview.webp',
    width: 220,
    height: 220,
    alt: {
      sv: 'Motivet Vasa IFK 1900 med graffitibokstäver i blått, vitt och guld.',
      en: 'The Vasa IFK 1900 design in blue, white and gold graffiti lettering.',
    },
  },
};
export const canvaDesigns: Graphic[] = [];
