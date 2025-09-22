export const CAIXAS = [
  { id: 'Caixa 1', altura: 30, largura: 40, comprimento: 80 },
  { id: 'Caixa 2', altura: 50, largura: 50, comprimento: 40 },
  { id: 'Caixa 3', altura: 50, largura: 80, comprimento: 60 },
];

export function volume(caixa: {
  altura: number;
  largura: number;
  comprimento: number;
}) {
  return caixa.altura * caixa.largura * caixa.comprimento;
}
