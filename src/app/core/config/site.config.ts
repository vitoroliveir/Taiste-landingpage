/** Contatos e links do site. Troque pelos dados reais da Taiste. */
export const SITE = {
  whatsapp: 'https://wa.me/556191423046',
  instagram: 'https://instagram.com/taiste.docesveganos',
} as const;

const DEFAULT_ORDER_MESSAGE =
  'Olá! Vim pelo site da Taiste e gostaria de fazer uma encomenda. Pode me enviar o cardápio, os sabores disponíveis e os valores?';

/** Cria links válidos para abrir uma conversa já preenchida no WhatsApp. */
export function whatsappLink(message = DEFAULT_ORDER_MESSAGE) {
  return `${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function whatsappProductLink(product: string) {
  return whatsappLink(
    `Olá! Vim pelo site da Taiste e tenho interesse em encomendar: ${product}. Pode me informar os sabores disponíveis, os valores e as opções de entrega?`,
  );
}

export function whatsappOccasionLink() {
  return whatsappLink(
    'Olá! Vim pelo site da Taiste e gostaria de encomendar doces para uma ocasião especial. Pode me ajudar com opções, valores e prazos?',
  );
}

/** Links do menu (header e rodapé). O `href` é o id da seção. */
export const NAV_LINKS = [
  { label: 'Cardápio', href: '#cardapio' },
  { label: 'Como encomendar', href: '#como-encomendar' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Sobre', href: '#sobre' },
] as const;
