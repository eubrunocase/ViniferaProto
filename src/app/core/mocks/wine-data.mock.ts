import { Wine } from '../models/wine.model';

export const WINE_DATA_MOCK: Wine[] = [
  {
    id: 'W001',
    name: 'Château Margaux 2018',
    type: 'tinto',
    pricePF: 2850.00,
    pricePJ: 2565.00,
    harmonization: ['carne', 'queijo'],
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400',
    description: 'Vinho tinto elegante da região de Bordeaux, com notas de frutas negras e especiarias.',
    region: 'Bordeaux, França',
    year: 2018
  },
  {
    id: 'W002',
    name: 'Cloudy Bay Sauvignon Blanc',
    type: 'branco',
    pricePF: 320.00,
    pricePJ: 288.00,
    harmonization: ['frutos-do-mar', 'massa'],
    image: 'https://images.unsplash.com/photo-1558001373-7b93ee48ffa0?w=400',
    description: 'Vinho branco fresco e aromático da Nova Zelândia.',
    region: 'Marlborough, Nova Zelândia',
    year: 2023
  },
  {
    id: 'W003',
    name: 'Whispering Angel Rosé',
    type: 'rosé',
    pricePF: 180.00,
    pricePJ: 162.00,
    harmonization: ['massa', 'frutos-do-mar', 'sobremesa'],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
    description: 'Rosé Provence com elegante cor rosa pálido e sabores frescos.',
    region: 'Provence, França',
    year: 2023
  },
  {
    id: 'W004',
    name: 'Moët & Chandon Imperial',
    type: 'espumante',
    pricePF: 450.00,
    pricePJ: 405.00,
    harmonization: ['frutos-do-mar', 'sobremesa', 'queijo'],
    image: 'https://images.unsplash.com/photo-1594378538004-5c6c3ac35f78?w=400',
    description: 'Espumante ícone da Champagne, perfeito para celebrações.',
    region: 'Champagne, França',
    year: 2022
  },
  {
    id: 'W005',
    name: 'Amarone della Valpolicella',
    type: 'tinto',
    pricePF: 890.00,
    pricePJ: 801.00,
    harmonization: ['carne', 'queijo'],
    image: 'https://images.unsplash.com/photo-1586370434639-0fe43b2d32e6?w=400',
    description: 'Vinho tinto encorpado da Itália com sabores ricos de frutas secas.',
    region: 'Vêneto, Itália',
    year: 2017
  },
  {
    id: 'W006',
    name: 'Riesling Spätlese',
    type: 'branco',
    pricePF: 220.00,
    pricePJ: 198.00,
    harmonization: ['sobremesa', 'frutos-do-mar', 'massa'],
    image: 'https://images.unsplash.com/photo-1474722883778-792e7990302f?w=400',
    description: 'Vinho branco alemão doce com acidez equilibrada.',
    region: 'Mosel, Alemanha',
    year: 2022
  }
];