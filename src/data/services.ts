export interface Service {
  title: string;
  description: string;
  iconName: string;
}

export const services: Service[] = [
  {
    iconName: "Rocket",
    title: "Landing Pages",
    description:
      "Sitios de una sola página diseñados para convertir. Ideales para lanzamientos y campañas ágiles.",
  },
  {
    iconName: "Layout",
    title: "Sitios Corporativos",
    description:
      "Ecosistemas multipágina completos con CMS autogestionable y estructura SEO avanzada.",
  },
  {
    iconName: "ShoppingBag",
    title: "E-Commerce",
    description:
      "Tiendas online robustas. Gestión de inventario, pagos y envíos automatizados.",
  },
  {
    iconName: "Database",
    title: "Web Apps",
    description:
      "Sistemas a medida: Reservas, áreas de miembros, calculadoras y herramientas internas.",
  },
  {
    iconName: "Palette",
    title: "Diseño UI/UX",
    description:
      "Interfaces futuristas y experiencias de usuario que diferencian tu marca de la competencia.",
  },
  {
    iconName: "ShieldCheck",
    title: "Mantenimiento",
    description:
      "Hosting, seguridad, backups y mejoras continuas. Tu socio tecnológico a largo plazo.",
  },
];
