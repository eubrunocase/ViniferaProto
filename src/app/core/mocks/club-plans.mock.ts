import { ClubPlanData } from '../models/wine.model';

export const CLUB_PLANS_MOCK: ClubPlanData[] = [
  {
    id: 'bronze',
    name: 'Bronze',
    discount: 5,
    benefits: [
      'Desconto de 5% em todos os produtos',
      'Acesso antecipado a lançamentos',
      'Newsletter exclusiva',
      'Eventos tasting mensais'
    ],
    monthlyPrice: 49.90
  },
  {
    id: 'prata',
    name: 'Prata',
    discount: 10,
    benefits: [
      'Desconto de 10% em todos os produtos',
      'Acesso antecipado a lançamentos',
      'Newsletter exclusiva',
      'Eventos tasting quinzenais',
      'Frete grátis acima de R$ 200',
      '1 garrafa surpresa mensal'
    ],
    monthlyPrice: 99.90
  },
  {
    id: 'ouro',
    name: 'Ouro',
    discount: 15,
    benefits: [
      'Desconto de 15% em todos os produtos',
      'Acesso antecipado a lançamentos',
      'Newsletter exclusiva',
      'Eventos tasting semanais',
      'Frete grátis ilimitado',
      '2 garrafas surpresa mensais',
      'Consultoria personaliada de harmonização',
      'Degustação VIP em eventos'
    ],
    monthlyPrice: 199.90
  }
];