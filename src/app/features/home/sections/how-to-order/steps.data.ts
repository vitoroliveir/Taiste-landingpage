export interface Step {
  number: string;
  title: string;
  description: string;
}

export const STEPS: Step[] = [
  {
    number: '01',
    title: 'Escolha os doces',
    description: 'Veja o cardápio e escolha o que vai levar para a mesa.',
  },
  {
    number: '02',
    title: 'Conte sobre a ocasião',
    description: 'Informe a data, a quantidade e o endereço de entrega.',
  },
  {
    number: '03',
    title: 'Combine os detalhes',
    description: 'Confirmamos valores e prazos e você faz o pagamento.',
  },
];
