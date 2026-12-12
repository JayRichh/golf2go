import { aggregateOffer } from '~/lib/prices';
import { ORG_ID } from '~/lib/site';

export const generateBookingSchema = (baseUrl: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${baseUrl}/book#service`,
  "name": "Portable Mini Golf & Mini Putt Hire",
  "serviceType": "Portable Mini Golf Hire",
  "provider": {
    "@id": ORG_ID
  },
  "areaServed": {
    "@type": "Country",
    "name": "New Zealand"
  },
  "offers": aggregateOffer(),
  "potentialAction": {
    "@type": "ReserveAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": `${baseUrl}/book`,
      "inLanguage": "en-NZ",
      "actionPlatform": [
        "http://schema.org/DesktopWebPlatform",
        "http://schema.org/MobileWebPlatform"
      ]
    },
    "result": {
      "@type": "Reservation",
      "name": "Mini Golf Hire Booking"
    }
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Mini Golf Hire Options",
    "itemListElement": [
      {
        "@type": "OfferCatalog",
        "name": "Parties & Events",
        "description": "Portable mini golf hire for birthdays, parties, fundraisers and community events"
      },
      {
        "@type": "OfferCatalog",
        "name": "Corporate & Team Building",
        "description": "Mini putt hire for corporate functions, conferences and team building"
      },
      {
        "@type": "OfferCatalog",
        "name": "Schools & Fundraisers",
        "description": "Mini golf hire for school galas, fairs and fundraising events"
      }
    ]
  },
  "serviceOutput": {
    "@type": "Thing",
    "name": "Mini Golf Hire Experience",
    "description": "Complete portable mini golf course delivered and set up at your venue"
  },
  "termsOfService": `${baseUrl}/terms`
});

export const generateFormSchema = (baseUrl: string) => ({
  "@context": "https://schema.org",
  "@type": "WebForm",
  "name": "Mini Golf Hire Booking Form",
  "url": `${baseUrl}/book`,
  "encodingType": "application/x-www-form-urlencoded",
  "actionableFeedbackPolicy": `${baseUrl}/terms`,
  "availableLanguage": {
    "@type": "Language",
    "name": "English",
    "alternateName": "en-NZ"
  }
});
