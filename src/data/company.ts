import {
  Bath,
  Brush,
  Building2,
  CheckCircle2,
  Hammer,
  Home,
  Layers3,
  PaintRoller,
  Ruler,
  ShieldCheck,
  Sparkles,
  Wrench
} from "lucide-react";

export type Language = "pl" | "en";

export type LocalizedString = Record<Language, string>;

export type CompanyData = {
  companyName: string;
  legalName: string;
  slogan: LocalizedString;
  headline: LocalizedString;
  subheadline: LocalizedString;
  description: LocalizedString;
  mission: LocalizedString;
  approach: LocalizedString;
  yearsOfExperience: string;
  completedProjects: string;
  customerSatisfaction: string;
  responseTime: LocalizedString;
  overallRating: number;
  reviewCount: number;
  phone: string;
  email: string;
  address: {
    street: string;
    city: string;
    postalCode: string;
    region: string;
    country: string;
  };
  coordinates: {
    latitude: number;
    longitude: number;
  };
  openingHours: Array<{
    day: LocalizedString;
    hours: LocalizedString;
  }>;
  serviceArea: {
    summary: LocalizedString;
    cities: string[];
  };
  googleMapsLink: string;
  googleMapsEmbedUrl: string;
  socialLinks: Array<{
    label: string;
    url: string;
  }>;
  ctaLinks: {
    quote: string;
    phone: string;
    email: string;
  };
  pricing: {
    note: LocalizedString;
    items: Array<{
      label: LocalizedString;
      value: LocalizedString;
    }>;
  };
  certifications: LocalizedString[];
  guarantees: LocalizedString[];
  heroImage: {
    src: string;
    alt: LocalizedString;
  };
  aboutImage: {
    src: string;
    alt: LocalizedString;
  };
  services: Array<{
    icon: string;
    name: LocalizedString;
    description: LocalizedString;
  }>;
  process: Array<{
    title: LocalizedString;
    description: LocalizedString;
  }>;
  advantages: Array<{
    icon: string;
    title: LocalizedString;
    description: LocalizedString;
  }>;
  galleryImages: Array<{
    src: string;
    category: LocalizedString;
    title: LocalizedString;
    alt: LocalizedString;
  }>;
  beforeAfterProjects: Array<{
    category: LocalizedString;
    title: LocalizedString;
    before: string;
    after: string;
  }>;
  reviews: Array<{
    customerName: string;
    rating: number;
    text: LocalizedString;
  }>;
  faqs: Array<{
    question: LocalizedString;
    answer: LocalizedString;
  }>;
  seo: {
    title: LocalizedString;
    description: LocalizedString;
    ogImage: string;
  };
};

const googleMapsLink =
  "https://www.google.com/maps/place/Mykhailo+Lekh+Us%C5%82ugi+Remontowe/@54.3484789,18.6093018,13.5z/data=!4m6!3m5!1s0x46fd734d73af4a1b:0x95b180ad28423a6c!8m2!3d54.3405301!4d18.6156863!16s%2Fg%2F11vm0yj56n?entry=ttu&g_ep=EgoyMDI2MDYwMy4xIKXMDSoASAFQAw%3D%3D";

// Adaptation guide:
// To create a website for another renovation company, change the values in this file only.
// Update company identity, contact details, Google Maps URLs, ratings/reviews, service areas,
// services, images, pricing notes, guarantees, FAQs, and SEO copy below.
export const company: CompanyData = {
  companyName: "Mykhailo Lekh Usługi Remontowe",
  legalName: "Mykhailo Lekh Usługi Remontowe",
  slogan: {
    pl: "Usługi remontowe i wykończeniowe w Gdańsku",
    en: "Renovation and finishing services in Gdańsk"
  },
  headline: {
    pl: "Solidne remonty mieszkań, domów i lokali w Gdańsku",
    en: "Reliable renovations for apartments, houses and premises in Gdańsk"
  },
  subheadline: {
    pl: "Generalny wykonawca prac remontowych: malowanie, płytki, podłogi, łazienki, kuchnie, zabudowy GK i kompleksowe wykończenia wnętrz.",
    en: "General contractor for renovation work: painting, tiling, flooring, bathrooms, kitchens, drywall and complete interior finishing."
  },
  description: {
    pl: "Mykhailo Lekh Usługi Remontowe to firma remontowa z Gdańska, świadcząca usługi dla klientów prywatnych i inwestorów. Firma pomaga w odświeżaniu, modernizacji oraz kompleksowym wykańczaniu mieszkań, domów i lokali.",
    en: "Mykhailo Lekh Usługi Remontowe is a renovation company based in Gdańsk, serving private clients and property investors. The company helps refresh, modernize and fully finish apartments, houses and premises."
  },
  mission: {
    pl: "Tworzymy wnętrza gotowe do wygodnego życia, wynajmu lub prowadzenia działalności.",
    en: "We create interiors ready for comfortable living, rental or business use."
  },
  approach: {
    pl: "Zakres prac ustalamy jasno przed rozpoczęciem realizacji. Stawiamy na dokładność, praktyczne doradztwo, porządek na miejscu i sprawny kontakt z klientem.",
    en: "The scope of work is agreed clearly before the project begins. We focus on precision, practical advice, site cleanliness and efficient client communication."
  },
  yearsOfExperience: "Gdańsk",
  completedProjects: "Remonty",
  customerSatisfaction: "Po ustaleniu zakresu",
  responseTime: {
    pl: "kontakt telefoniczny",
    en: "phone contact"
  },
  overallRating: 0,
  reviewCount: 0,
  phone: "+48 883 703 786",
  email: "",
  address: {
    street: "Marcina Dragana 20C/28",
    city: "Gdańsk",
    postalCode: "80-809",
    region: "Pomorskie",
    country: "Polska"
  },
  coordinates: {
    latitude: 54.3405301,
    longitude: 18.6156863
  },
  openingHours: [
    { day: { pl: "Poniedziałek", en: "Monday" }, hours: { pl: "Po uzgodnieniu", en: "By appointment" } },
    { day: { pl: "Wtorek", en: "Tuesday" }, hours: { pl: "Po uzgodnieniu", en: "By appointment" } },
    { day: { pl: "Środa", en: "Wednesday" }, hours: { pl: "Po uzgodnieniu", en: "By appointment" } },
    { day: { pl: "Czwartek", en: "Thursday" }, hours: { pl: "Po uzgodnieniu", en: "By appointment" } },
    { day: { pl: "Piątek", en: "Friday" }, hours: { pl: "Po uzgodnieniu", en: "By appointment" } },
    { day: { pl: "Sobota", en: "Saturday" }, hours: { pl: "Po uzgodnieniu", en: "By appointment" } },
    { day: { pl: "Niedziela", en: "Sunday" }, hours: { pl: "Po uzgodnieniu", en: "By appointment" } }
  ],
  serviceArea: {
    summary: {
      pl: "Obsługujemy Gdańsk oraz okoliczne miejscowości na terenie Trójmiasta i województwa pomorskiego.",
      en: "We serve Gdańsk and nearby towns across the Tri-City area and the Pomeranian region."
    },
    cities: [
      "Gdańsk",
      "Chełm",
      "Ujeścisko",
      "Wrzeszcz",
      "Oliwa",
      "Sopot",
      "Gdynia",
      "Pruszcz Gdański",
      "Straszyn",
      "Trójmiasto"
    ]
  },
  googleMapsLink,
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Marcina%20Dragana%2020C%2F28%2C%2080-809%20Gda%C5%84sk&output=embed",
  socialLinks: [
    {
      label: "Google Maps",
      url: googleMapsLink
    }
  ],
  ctaLinks: {
    quote: "#wycena",
    phone: "tel:+48883703786",
    email: googleMapsLink
  },
  pricing: {
    note: {
      pl: "Wycena zależy od zakresu prac, metrażu, stanu technicznego lokalu, wybranych materiałów i terminu realizacji. Najlepiej zacząć od krótkiej rozmowy telefonicznej.",
      en: "Pricing depends on scope, area, technical condition, chosen materials and schedule. The best first step is a short phone call."
    },
    items: [
      {
        label: { pl: "Konsultacja telefoniczna", en: "Phone consultation" },
        value: { pl: "dostępna", en: "available" }
      },
      {
        label: { pl: "Wycena", en: "Estimate" },
        value: { pl: "po ustaleniu zakresu", en: "after scope review" }
      },
      {
        label: { pl: "Realizacja", en: "Execution" },
        value: { pl: "termin do uzgodnienia", en: "schedule by agreement" }
      }
    ]
  },
  certifications: [
    {
      pl: "Generalny wykonawca usług remontowych",
      en: "General contractor for renovation services"
    },
    {
      pl: "Prace remontowe i wykończeniowe w mieszkaniach, domach i lokalach",
      en: "Renovation and finishing work for apartments, houses and premises"
    }
  ],
  guarantees: [
    {
      pl: "Jasne ustalenie zakresu prac przed rozpoczęciem",
      en: "Clear scope agreed before work begins"
    },
    {
      pl: "Dbałość o detale i estetyczne wykończenie",
      en: "Attention to detail and neat finishing"
    },
    {
      pl: "Porządek i zabezpieczenie remontowanych pomieszczeń",
      en: "Clean work site and protected rooms"
    }
  ],
  heroImage: {
    src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=82",
    alt: {
      pl: "Prace remontowe prowadzone przez wykonawcę wnętrz",
      en: "Renovation work carried out by an interior contractor"
    }
  },
  aboutImage: {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=82",
    alt: {
      pl: "Nowoczesne wnętrze po remoncie",
      en: "Modern interior after renovation"
    }
  },
  services: [
    {
      icon: "Home",
      name: { pl: "Remont mieszkania", en: "Apartment renovation" },
      description: {
        pl: "Od odświeżenia wnętrza po generalny remont mieszkania z przygotowaniem powierzchni i finalnym wykończeniem.",
        en: "From interior refreshes to full apartment renovations with surface preparation and final finishing."
      }
    },
    {
      icon: "Building2",
      name: { pl: "Remont domu", en: "House renovation" },
      description: {
        pl: "Modernizacja pomieszczeń w domach jednorodzinnych oraz przygotowanie wnętrz do wygodnego użytkowania.",
        en: "Room upgrades in houses and interiors prepared for comfortable everyday use."
      }
    },
    {
      icon: "Sparkles",
      name: { pl: "Wykończenia wnętrz", en: "Interior finishing" },
      description: {
        pl: "Kompleksowe wykończenia pod klucz z naciskiem na funkcjonalność, trwałość i spójny efekt wizualny.",
        en: "Complete turnkey finishing focused on function, durability and a cohesive visual result."
      }
    },
    {
      icon: "PaintRoller",
      name: { pl: "Malowanie", en: "Painting" },
      description: {
        pl: "Malowanie ścian i sufitów, zabezpieczenie powierzchni, przygotowanie podłoża oraz estetyczne wykończenie.",
        en: "Painting walls and ceilings, protecting surfaces, preparing substrates and delivering a clean finish."
      }
    },
    {
      icon: "Layers3",
      name: { pl: "Układanie płytek", en: "Tile installation" },
      description: {
        pl: "Precyzyjne układanie płytek w łazienkach, kuchniach, korytarzach i pomieszczeniach technicznych.",
        en: "Precise tile installation in bathrooms, kitchens, hallways and utility spaces."
      }
    },
    {
      icon: "Ruler",
      name: { pl: "Podłogi i panele", en: "Floors and panels" },
      description: {
        pl: "Montaż paneli, listew i wykończeń podłogowych z odpowiednim przygotowaniem podłoża.",
        en: "Panel, trim and floor finish installation with proper subfloor preparation."
      }
    },
    {
      icon: "Hammer",
      name: { pl: "Zabudowy GK", en: "Drywall work" },
      description: {
        pl: "Ścianki działowe, sufity podwieszane, obudowy i praktyczne rozwiązania z płyt gipsowo-kartonowych.",
        en: "Partition walls, suspended ceilings, enclosures and practical drywall solutions."
      }
    },
    {
      icon: "Bath",
      name: { pl: "Remont łazienki", en: "Bathroom renovation" },
      description: {
        pl: "Remont łazienek obejmujący przygotowanie podłoża, płytki, montaż elementów i wykończenie detali.",
        en: "Bathroom renovation covering substrate preparation, tiles, fixture installation and details."
      }
    },
    {
      icon: "Wrench",
      name: { pl: "Remont kuchni", en: "Kitchen renovation" },
      description: {
        pl: "Przygotowanie ścian i podłóg, płytki, malowanie oraz prace wykończeniowe przy modernizacji kuchni.",
        en: "Wall and floor preparation, tiling, painting and finishing work for kitchen upgrades."
      }
    },
    {
      icon: "Brush",
      name: { pl: "Szpachlowanie i gładzie", en: "Plastering and skim coats" },
      description: {
        pl: "Wyrównywanie ścian, gładzie, naprawy powierzchni i przygotowanie pod malowanie.",
        en: "Wall leveling, skim coats, surface repairs and preparation for painting."
      }
    },
    {
      icon: "Hammer",
      name: { pl: "Prace rozbiórkowe", en: "Demolition work" },
      description: {
        pl: "Demontaże, usuwanie starych okładzin i przygotowanie pomieszczeń do właściwego remontu.",
        en: "Dismantling, removing old finishes and preparing rooms for renovation."
      }
    },
    {
      icon: "CheckCircle2",
      name: { pl: "Remont pod klucz", en: "Turnkey renovation" },
      description: {
        pl: "Koordynacja prac od pierwszych ustaleń po końcowy odbiór gotowej przestrzeni.",
        en: "Coordinated work from first arrangements to final handover of the finished space."
      }
    }
  ],
  process: [
    {
      title: { pl: "Kontakt", en: "Contact" },
      description: {
        pl: "Zadzwoń i opowiedz o lokalu oraz planowanym zakresie prac.",
        en: "Call and describe the property and planned scope of work."
      }
    },
    {
      title: { pl: "Zakres", en: "Scope" },
      description: {
        pl: "Ustalamy potrzeby, materiały, standard wykończenia i możliwy termin.",
        en: "We agree on needs, materials, finish standard and possible timing."
      }
    },
    {
      title: { pl: "Wycena", en: "Estimate" },
      description: {
        pl: "Przygotowujemy wycenę dopasowaną do realnego zakresu robót.",
        en: "We prepare an estimate matched to the actual scope of work."
      }
    },
    {
      title: { pl: "Realizacja", en: "Execution" },
      description: {
        pl: "Wykonujemy prace zgodnie z ustaleniami, dbając o jakość i porządek.",
        en: "We carry out the work as agreed, keeping quality and order in focus."
      }
    },
    {
      title: { pl: "Odbiór", en: "Final inspection" },
      description: {
        pl: "Sprawdzamy detale i przekazujemy gotową przestrzeń do użytkowania.",
        en: "We check the details and hand over the finished space for use."
      }
    }
  ],
  advantages: [
    {
      icon: "ShieldCheck",
      title: { pl: "Rzetelna realizacja", en: "Reliable delivery" },
      description: {
        pl: "Prace prowadzone zgodnie z ustalonym zakresem i oczekiwanym standardem.",
        en: "Work completed according to the agreed scope and expected standard."
      }
    },
    {
      icon: "CheckCircle2",
      title: { pl: "Przejrzyste ustalenia", en: "Clear arrangements" },
      description: {
        pl: "Zakres i warunki współpracy omawiamy przed rozpoczęciem remontu.",
        en: "The scope and cooperation terms are discussed before renovation starts."
      }
    },
    {
      icon: "Layers3",
      title: { pl: "Praktyczne doradztwo", en: "Practical advice" },
      description: {
        pl: "Pomagamy dobrać rozwiązania dopasowane do budżetu i codziennego użytkowania.",
        en: "We help choose solutions matched to budget and everyday use."
      }
    },
    {
      icon: "Ruler",
      title: { pl: "Dokładność", en: "Precision" },
      description: {
        pl: "Dbamy o równe linie, estetyczne detale i poprawne przygotowanie podłoża.",
        en: "We care about straight lines, neat details and proper substrate preparation."
      }
    },
    {
      icon: "ShieldCheck",
      title: { pl: "Odpowiedzialność", en: "Responsibility" },
      description: {
        pl: "Każdy etap prac jest realizowany z myślą o trwałości i bezpieczeństwie użytkowania.",
        en: "Every stage is carried out with durability and safe use in mind."
      }
    },
    {
      icon: "PaintRoller",
      title: { pl: "Czyste miejsce pracy", en: "Clean work site" },
      description: {
        pl: "Zabezpieczamy wnętrza i dbamy o porządek podczas prac remontowych.",
        en: "We protect interiors and keep the site orderly during renovation work."
      }
    }
  ],
  galleryImages: [
    {
      src: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=1100&q=80",
      category: { pl: "Kuchnie", en: "Kitchens" },
      title: { pl: "Kuchnia po modernizacji", en: "Kitchen after modernization" },
      alt: { pl: "Jasna kuchnia po remoncie", en: "Bright kitchen after renovation" }
    },
    {
      src: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1100&q=80",
      category: { pl: "Łazienki", en: "Bathrooms" },
      title: { pl: "Łazienka z nowym wykończeniem", en: "Bathroom with new finishing" },
      alt: { pl: "Wyremontowana łazienka", en: "Renovated bathroom" }
    },
    {
      src: "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1100&q=80",
      category: { pl: "Wnętrza", en: "Interiors" },
      title: { pl: "Gotowe wnętrze mieszkania", en: "Finished apartment interior" },
      alt: { pl: "Elegancki salon po wykończeniu", en: "Elegant finished living room" }
    },
    {
      src: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1100&q=80",
      category: { pl: "Podłogi", en: "Flooring" },
      title: { pl: "Estetyczne wykończenie podłogi", en: "Neat flooring finish" },
      alt: { pl: "Nowa podłoga w mieszkaniu", en: "New apartment flooring" }
    },
    {
      src: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=1100&q=80",
      category: { pl: "Malowanie", en: "Painting" },
      title: { pl: "Gładkie ściany i świeże kolory", en: "Smooth walls and fresh colors" },
      alt: { pl: "Malowanie ścian w domu", en: "Painting walls in a home" }
    }
  ],
  beforeAfterProjects: [
    {
      category: { pl: "Łazienka", en: "Bathroom" },
      title: { pl: "Od starej łazienki do nowoczesnego wnętrza", en: "From dated bathroom to modern interior" },
      before: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=78",
      after: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=900&q=78"
    },
    {
      category: { pl: "Kuchnia", en: "Kitchen" },
      title: { pl: "Praktyczna kuchnia po kompleksowym remoncie", en: "Practical kitchen after full renovation" },
      before: "https://images.unsplash.com/photo-1588854337221-4cf9fa96059c?auto=format&fit=crop&w=900&q=78",
      after: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=78"
    }
  ],
  reviews: [],
  faqs: [
    {
      question: { pl: "Jak umówić wycenę remontu?", en: "How can I arrange a renovation estimate?" },
      answer: {
        pl: "Najprościej zadzwonić pod numer podany w profilu firmy. Po krótkiej rozmowie można ustalić zakres prac i dalsze kroki.",
        en: "The simplest way is to call the number listed on the company profile. After a short conversation, the scope and next steps can be agreed."
      }
    },
    {
      question: { pl: "W jakim obszarze działa firma?", en: "What area does the company serve?" },
      answer: {
        pl: "Firma działa w Gdańsku oraz w okolicach Trójmiasta i województwa pomorskiego.",
        en: "The company works in Gdańsk and nearby areas across the Tri-City and Pomeranian region."
      }
    },
    {
      question: { pl: "Jakie prace remontowe można zlecić?", en: "What renovation work can be ordered?" },
      answer: {
        pl: "Zakres obejmuje między innymi malowanie, płytki, podłogi, zabudowy GK, remonty łazienek i kuchni oraz kompleksowe wykończenia wnętrz.",
        en: "The scope includes painting, tiling, floors, drywall, bathroom and kitchen renovations, and complete interior finishing."
      }
    },
    {
      question: { pl: "Czy firma wykonuje remonty pod klucz?", en: "Does the company handle turnkey renovations?" },
      answer: {
        pl: "Tak, zakres może obejmować skoordynowane prace od przygotowania pomieszczeń po końcowe wykończenie.",
        en: "Yes, the scope can include coordinated work from room preparation through final finishing."
      }
    },
    {
      question: { pl: "Od czego zależy cena remontu?", en: "What affects renovation pricing?" },
      answer: {
        pl: "Cena zależy od metrażu, zakresu prac, stanu technicznego lokalu, rodzaju materiałów i terminu realizacji.",
        en: "The price depends on area, scope, technical condition, materials and schedule."
      }
    }
  ],
  seo: {
    title: {
      pl: "Mykhailo Lekh Usługi Remontowe | Remonty Gdańsk",
      en: "Mykhailo Lekh Usługi Remontowe | Renovations Gdańsk"
    },
    description: {
      pl: "Mykhailo Lekh Usługi Remontowe w Gdańsku: remonty mieszkań, domów i lokali, malowanie, płytki, podłogi, łazienki, kuchnie oraz wykończenia wnętrz.",
      en: "Mykhailo Lekh Usługi Remontowe in Gdańsk: renovations for apartments, houses and premises, painting, tiles, floors, bathrooms, kitchens and interior finishing."
    },
    ogImage:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=82"
  }
};

export const iconMap = {
  Bath,
  Brush,
  Building2,
  CheckCircle2,
  Hammer,
  Home,
  Layers3,
  PaintRoller,
  Ruler,
  ShieldCheck,
  Sparkles,
  Wrench
};
