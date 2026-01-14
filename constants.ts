
import { BusinessData } from './types';

export const BUSINESS: BusinessData = {
  name: "Mobile Drinks CR",
  headline: "Servicio profesional de coctelería móvil y bartending en Costa Rica",
  description: "En Mobile Drinks CR ofrecemos un servicio de coctelería móvil y bartending profesional para todo tipo de eventos. Nuestro equipo de mixólogos y bartenders se enfoca en crear experiencias memorables con bebidas bien preparadas, atención cercana y un servicio impecable para bodas, cumpleaños, eventos corporativos y más.",
  location: {
    address: "San Vicente, Moravia, San José, Costa Rica",
    phone: "+506 6054 8233",
    email: "mobiledrinkscr@gmail.com"
  },
  socials: {
    facebook: "https://www.facebook.com/mobiledrinkscr",
    instagram: "https://www.instagram.com/mobiledrinkscr"
  },
  services: [
    {
      name: "Coctelería Móvil",
      description: "Brindamos un servicio de coctelería móvil pensado para su evento, con bebidas bien preparadas y opciones que se ajustan a sus preferencias y al ambiente de la celebración."
    },
    {
      name: "Bartending Profesional",
      description: "Contamos con bartenders con experiencia que atienden la barra de forma profesional, cuidando la preparación de las bebidas y la atención a cada invitado."
    },
    {
      name: "Barra Libre / Open Bar",
      description: "Servicio de barra libre con personal a cargo de la atención y la preparación de bebidas, para que sus invitados disfruten del evento sin preocupaciones."
    },
    {
      name: "Estaciones de Sangría",
      description: "Contamos con estaciones de sangría artesanal, elaboradas con frutas frescas y una preparación cuidada que ha sido parte de muchos de nuestros eventos."
    },
    {
      name: "Gin & Tonic",
      description: "Contamos con barras de Gin & Tonic, con diferentes botánicos y tónicas para adaptarnos a las preferencias de sus invitados."
    }
  ],
  aboutUs: "Somos un equipo apasionado por la coctelería y el servicio a la medida. Cada evento lo tratamos como único, escuchando tus ideas y creando un ambiente donde tus invitados se sientan bien atendidos y disfruten cada momento.",
  whyChooseUs: [
    "Atención personalizada y cordial.",
    "Bartenders profesionales con experiencia.",
    "Adaptamos nuestros servicios a tus necesidades y presupuesto.",
    "Nos encargamos de cada detalle para que vos disfrutes."
  ],
  eventTypes: [
    "Bodas",
    "Cumpleaños",
    "Eventos corporativos",
    "Aniversarios",
    "Celebraciones privadas"
  ],
  callToAction: {
    quote: "Contáctanos para cotizar tu evento",
    buttonText: "Solicitar Cotización",
    buttonLink: "#cotizar"
  }
};
