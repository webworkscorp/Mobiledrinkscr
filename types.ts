
export interface Service {
  name: string;
  description: string;
}

export interface BusinessData {
  name: string;
  headline: string;
  description: string;
  location: {
    address: string;
    phone: string;
    email: string;
  };
  socials: {
    facebook: string;
    instagram: string;
  };
  services: Service[];
  aboutUs: string;
  whyChooseUs: string[];
  eventTypes: string[];
  callToAction: {
    quote: string;
    buttonText: string;
    buttonLink: string;
  };
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
