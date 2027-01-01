// Single source for every company detail on the site.
// Values come from the certificate of incorporation (GEMI, 14/12/2026).
// `null` = not in the certificate, must be supplied before launch.
// `npm run check:legal` lists whatever is still missing.
export const company = {
  siteUrl: 'https://www.lukeathensproperties.com', // e.g. 'https://www.example.gr' — enables canonical, hreflang, sitemap
  email: null, // required by P.D. 131/2003, art. 4(1)(c)

  tradeName: 'LUKE ATHENS PROPERTIES',
  legalName: {
    en: 'LUKE ATHENS PROPERTIES SINGLE MEMBER PRIVATE COMPANY',
    el: 'LUKE ATHENS PROPERTIES ΜΟΝΟΠΡΟΣΩΠΗ ΙΔΙΩΤΙΚΗ ΚΕΦΑΛΑΙΟΥΧΙΚΗ ΕΤΑΙΡΕΙΑ',
  },
  gemi: '198100701000',
  euid: 'ELGEMI.198100701000',
  vat: '803497830',
  phone: { href: 'tel:+306936747531', text: '+30 693 674 7531' },
  address: {
    en: '64 Venizelou Avenue, Athens 171 22, Greece',
    el: 'Λεωφόρος Βενιζέλου 64, 171 22 Αθήνα',
  },

  // Required on the website by Law 4072/2012, art. 47(2).
  partner: {
    name: { en: 'Loukas Ospici', el: 'Loukas Ospici' },
    address: null, // { en: '…', el: '…' }
  },

  activities: [
    ['68110000', 'Buying and selling of own real estate (main activity)', 'Αγοραπωλησία ιδιόκτητων ακινήτων (κύρια δραστηριότητα)'],
    ['68200000', 'Rental and operation of own or leased real estate', 'Εκμίσθωση και διαχείριση ιδιόκτητων ή μισθωμένων ακινήτων'],
    ['55200000', 'Holiday and other short-stay accommodation', 'Καταλύματα διακοπών και άλλα καταλύματα σύντομης διαμονής'],
    ['41003000', 'Construction works for residential buildings', 'Κατασκευαστικές εργασίες για οικιστικά κτίρια'],
    ['41004700', 'Construction works for hotels and similar buildings', 'Κατασκευαστικές εργασίες σε ξενοδοχεία και παρόμοια κτίρια'],
    ['43999000', 'Other specialised construction works', 'Εξειδικευμένες κατασκευαστικές εργασίες π.δ.κ.α.'],
    ['70201000', 'Business management consultancy services', 'Υπηρεσίες παροχής συμβουλών επιχειρηματικής διαχείρισης'],
  ],
}

export const missing = () =>
  [
    !company.email && 'email — P.D. 131/2003, art. 4(1)(c)',
    !company.partner.address && 'partner.address — Law 4072/2012, art. 47(2)',
    !company.siteUrl && 'siteUrl — the domain; must also be registered with GEMI (art. 47(2))',
  ].filter(Boolean)
