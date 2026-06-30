export interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  mobileImage?: string;
  demoLink: string | null;
}

export const projects: Project[] = [
  {
    title: "Costadoro Caffè",
    category: "Cafetería & E-Commerce",
    description:
      "Plataforma web para cafetería premium con e-commerce integrado. Catálogo de productos, carrito de compras y experiencia de marca cálida y premium.",
    image:
      "https://res.cloudinary.com/dc5mgva7a/image/upload/q_auto,f_auto/v1773160361/Comodoro-Desktop_ikq39d.png",
    mobileImage:
      "https://res.cloudinary.com/dc5mgva7a/image/upload/q_auto,f_auto/v1773160361/Comodoro-Mobile_upss9j.png",
    demoLink: "https://costadorocaffe-app-76155-c0034.web.app/#/cafeteria",
  },
  {
    title: "Aura Spa",
    category: "Bienestar & Estética",
    description:
      "Experiencia digital para centro de bienestar. Diseño minimalista y elegante, enfocado en transmitir serenidad y presentar tratamientos exclusivos con una navegación fluida.",
    image:
      "https://res.cloudinary.com/dc5mgva7a/image/upload/q_auto,f_auto/v1773160363/Spa-Desktop_omqop0.png",
    mobileImage:
      "https://res.cloudinary.com/dc5mgva7a/image/upload/q_auto,f_auto/v1773160364/Spa-Mobile_qgy1g1.png",
    demoLink: "https://spa-aura.vercel.app/",
  },
  {
    title: "Gramajo Lucas",
    category: "Logística & Distribución",
    description:
      "Plataforma web para empresa de distribución: visualización de rutas en tiempo real con Mapbox, panel de clientes y sistema de tracking integrado.",
    image:
      "https://res.cloudinary.com/dc5mgva7a/image/upload/q_auto,f_auto/v1773160363/Gramajo-Desktop_ef1cia.png",
    mobileImage:
      "https://res.cloudinary.com/dc5mgva7a/image/upload/q_auto,f_auto/v1773160362/Gramajo-Mobile_fej1cb.png",
    demoLink: "https://gramajov1.vercel.app/",
  },
  {
    title: "Ferro Metalúrgica",
    category: "Industria & Manufactura",
    description:
      "Sitio web institucional para empresa metalúrgica. Diseño industrial moderno, presentación de maquinaria y servicios, optimizado para generación de leads B2B.",
    image:
      "https://res.cloudinary.com/dc5mgva7a/image/upload/q_auto,f_auto/v1773160365/Ferro-Desktop_yhxqgn.png",
    mobileImage:
      "https://res.cloudinary.com/dc5mgva7a/image/upload/q_auto,f_auto/v1773160362/Ferro-Mobile_xy6mpy.png",
    demoLink: "https://ferrometalurgica.vercel.app/",
  },
  {
    title: "Braxen Warehouse",
    category: "Logística & Gestión de Inventario",
    description:
      "Sistema integral de gestión de pañol e inventario. Dashboard con métricas en tiempo real, control de stock, préstamos, cierre de turnos y panel multi-usuario con roles. PWA instalable.",
    image: "/BraxenWereHouse.png",
    mobileImage: "/BraxenWereHouseMobile.png",
    demoLink: "https://braxen-ware-house.vercel.app/",
  },
  {
    title: "Arkade",
    category: "E-Commerce & Moda Premium",
    description:
      "Tienda de moda de lujo con diseño minimalista. Catálogo de 40+ productos, carrito de compras, sistema de usuario, filtros por categoría y checkout completo. Envío gratis +150€.",
    image: "/Arkane.png",
    mobileImage: "/ArkaneMobile.png",
    demoLink: "https://arkane.vercel.app/",
  },
];
