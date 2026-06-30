export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  result: string;
  avatar: string; // initials fallback if no image
}

export const testimonials: Testimonial[] = [
  {
    name: "Martín Costadoro",
    role: "Fundador",
    company: "Costadoro Caffè",
    quote:
      "BRAXEN transformó nuestra visión en una experiencia digital que superó cada expectativa. El e-commerce no solo se ve increíble — las ventas crecieron un 40% en el primer mes.",
    result: "+40% ventas",
    avatar: "MC",
  },
  {
    name: "Lucas Gramajo",
    role: "Director",
    company: "Gramajo Lucas",
    quote:
      "La plataforma de tracking en tiempo real cambió cómo manejamos nuestra operación. Nuestros clientes ven sus envíos en vivo y la confianza se disparó.",
    result: "3x retención",
    avatar: "LG",
  },
  {
    name: "Nicolás Ferro",
    role: "Gerente General",
    company: "Ferro Metalúrgica",
    quote:
      "Pasamos de un sitio que nadie visitaba a generar leads calificados todas las semanas. La inversión se pag sola en dos meses.",
    result: "ROI 200%",
    avatar: "NF",
  },
];
