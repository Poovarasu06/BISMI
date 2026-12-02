// Edit restaurant details, optional assets, and the bilingual menu here.
export const restaurant = {
  name: { en: 'Hotel Bismi', ta: 'ஹோட்டல் பிஸ்மி' },
  locality: { en: 'Bahour, Puducherry', ta: 'பாகூர், புதுச்சேரி' },
  address: {
    en: 'West St, Bahour, Puducherry 607402',
    ta: 'மேற்குத் தெரு, பாகூர், புதுச்சேரி 607402',
  },
  postalAddress: {
    streetAddress: 'West St',
    addressLocality: 'Bahour',
    addressRegion: 'Puducherry',
    postalCode: '607402',
    addressCountry: 'IN',
  },
  phone: '085267 54902',
  call: 'tel:+918526754902',
  orderContact: {
    name: { en: 'Minkaz', ta: 'மின்காஸ்' },
    phone: '6380281343',
    call: 'tel:+916380281343',
  },
  services: [
    { icon: 'utensils', en: 'Dine-in', ta: 'உள்ளே சாப்பிட' },
    { icon: 'bag', en: 'Takeaway', ta: 'பார்சல்' },
  ],
  maps: 'https://www.google.com/maps/place/HOTEL+BISMI/@11.8096479,79.7017439,13z/data=!4m10!1m2!2m1!1sHOTEL+BISMI!3m6!1s0x3a549fe651e3bde7:0x9e38215b82c9d46c!8m2!3d11.8095564!4d79.7429441!15sCgtIT1RFTCBCSVNNSVoNIgtob3RlbCBiaXNtaZIBFGZhc3RfZm9vZF9yZXN0YXVyYW504AEA!16s%2Fg%2F11t9_6wy1t?authuser=0&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=11.8095564%2C79.7429441',
  geo: { latitude: 11.8095564, longitude: 79.7429441 },
  description: {
    en: 'Hotel Bismi in Bahour, Puducherry. Chicken and egg biriyani for lunch, fried rice, noodles and Chicken 65 at night. Dine in or call for takeaway.',
    ta: 'புதுச்சேரி பாகூரில் ஹோட்டல் பிஸ்மி. மதியம் சிக்கன் மற்றும் முட்டை பிரியாணி. இரவில் ஃப்ரைட் ரைஸ், நூடுல்ஸ், சிக்கன் 65. இங்கே சாப்பிடலாம் அல்லது பார்சலுக்கு அழைக்கலாம்.',
  },
  hours: [], // Example shape: { en: '...', ta: '...' }
  storefrontPhoto: '', // Example: 'photos/storefront.webp'
  model: 'models/hotel-bismi.glb',
  modelNote: {
    en: 'Illustrative storefront model based on reference photos.',
    ta: 'குறிப்புப் படங்களின் அடிப்படையில் உருவாக்கிய கடைமுகப்பு மாதிரி.',
  },
  hotspots: [], // Example shape: { id: 'entrance', position: '…', normal: '…', label: { en: 'Entrance', ta: 'நுழைவாயில்' } }
};

export const menu = {
  lunch: [
    { id: 'chicken-biriyani', category: 'chicken', price: 100, en: 'Chicken Biriyani', ta: 'சிக்கன் பிரியாணி' },
    { id: 'egg-biriyani', category: 'egg', price: 100, en: 'Egg Biriyani', ta: 'முட்டை பிரியாணி' },
  ],
  night: [
    { id: 'chicken-fried-rice', category: 'chicken', price: 90, en: 'Chicken Fried Rice', ta: 'சிக்கன் ஃப்ரைட் ரைஸ்' },
    { id: 'egg-fried-rice', category: 'egg', price: 70, en: 'Egg Fried Rice', ta: 'முட்டை ஃப்ரைட் ரைஸ்' },
    { id: 'veg-fried-rice', category: 'veg', price: 60, en: 'Veg Fried Rice', ta: 'வெஜ் ஃப்ரைட் ரைஸ்' },
    { id: 'chicken-fried-noodles', category: 'chicken', price: 90, en: 'Chicken Fried Noodles', ta: 'சிக்கன் ஃப்ரைட் நூடுல்ஸ்' },
    { id: 'egg-fried-noodles', category: 'egg', price: 70, en: 'Egg Fried Noodles', ta: 'முட்டை ஃப்ரைட் நூடுல்ஸ்' },
    { id: 'veg-fried-noodles', category: 'veg', price: 60, en: 'Veg Fried Noodles', ta: 'வெஜ் ஃப்ரைட் நூடுல்ஸ்' },
    { id: 'chicken-65', category: 'chicken', price: 90, en: 'Chicken 65', ta: 'சிக்கன் 65' },
  ],
};
