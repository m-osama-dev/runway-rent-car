// Replace with your business WhatsApp number in international format, no + or leading zeros.
export const WHATSAPP_NUMBER = "+923001234567";

/**
 * Builds a wa.me deep link with a pre-filled message.
 * @param {string} message
 * @returns {string}
 */
export function buildWhatsAppLink(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

export function whatsAppLinkForCar(car) {
  const message = `Hi! I'd like to book the ${car.name} (${car.category}) at Rs. ${car.price.toLocaleString()}/day. Could you confirm availability?`;
  return buildWhatsAppLink(message);
}

export function whatsAppLinkForDeal(deal) {
  const message = `Hi! I'm interested in the "${deal.name}" deal at Rs. ${deal.price.toLocaleString()} (${deal.period}). Could you share more details?`;
  return buildWhatsAppLink(message);
}

export function whatsAppLinkForService(service) {
  const message = `Hi! I'd like to enquire about your ${service.name} service.`;
  return buildWhatsAppLink(message);
}

export function whatsAppLinkGeneral(message = "Hi! I'd like to book a car. Could you help me?") {
  return buildWhatsAppLink(message);
}
