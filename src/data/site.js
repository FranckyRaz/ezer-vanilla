// Business details and launch switches. Everything marked TODO must come from Ezer.
export const site = {
  live: false, // set to true at launch: lets search engines index the site
  slogan: 'From Malagasy Soul to the World',
  phone: '+261 34 94 536 52',
  hours: '08:30 – 16:30',
  address: 'Lgt n° 05, Cité Soavinandriana, Sambava, Madagascar',
  email: '', // TODO: shown on the contact page and in the footer once filled in
  whatsapp: '', // TODO: digits only, e.g. 261349453652, once confirmed as a WhatsApp number
  // Address of the service that receives quote requests (set PUBLIC_FORM_ENDPOINT in .env)
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT || '',
  social: {
    Facebook: 'https://www.facebook.com/share/1J8F6yXtN1/',
    Instagram: 'https://instagram.com/ezervanilla',
    LinkedIn: 'https://www.linkedin.com/company/ezer-vanilla/',
  },
};
