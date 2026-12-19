export const SITE = {
  name: "ARK//PY",
  fullName: "ARK//PY Goalkeeper Lab",
  phoneDisplay: "+595 985 619 879",
  phone: "595985619879",
  location: "Universidad Americana",
  city: "Asunción, Paraguay",
  schedule: "09:00 — 11:00 hs",
  price: "Gs. 280.000",
  ageRange: "6 a 17 años",
} as const;

export function coachWhatsAppUrl(message = "Hola, Coach. Quiero consultar por la colonia de arqueros ARK//PY.") {
  return `https://wa.me/${SITE.phone}?text=${encodeURIComponent(message)}`;
}
