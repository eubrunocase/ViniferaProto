export interface Wine {
  id: string;
  name: string;
  type: 'tinto' | 'branco' | 'rosé' | 'espumante';
  pricePF: number;
  pricePJ: number;
  harmonization: ('queijo' | 'carne' | 'massa' | 'frutos-do-mar' | 'sobremesa')[];
  image: string;
  description: string;
  region: string;
  year: number;
}

export type ClientType = 'PF' | 'PJ';
export type ClubPlan = 'bronze' | 'prata' | 'ouro' | null;

export interface CartItem {
  wine: Wine;
  quantity: number;
}

export interface ClubPlanData {
  id: ClubPlan;
  name: string;
  discount: number;
  benefits: string[];
  monthlyPrice: number;
}