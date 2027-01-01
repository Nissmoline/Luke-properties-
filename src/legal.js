import { company as c } from './company.js'

// Block types: string = paragraph, { rows } = definition list, { list } = bullets.
// A row or paragraph that evaluates to false is skipped.
const contact = (lang) => [c.phone.text, c.email].filter(Boolean).join(lang === 'el' ? ' ή ' : ' or ')
const mail = (label) => c.email && [label, c.email, `mailto:${c.email}`]

export const legal = {
  en: {
    legal: {
      title: 'Legal notice',
      intro: 'Company information for Luke Athens Properties under Greek Law 4072/2012 and Presidential Decree 131/2003.',
      sections: [
        ['Company', { rows: [
          ['Registered name', c.legalName.en],
          ['Name in Greek', c.legalName.el],
          ['Trade name', c.tradeName],
          ['Legal form', 'Single-member private company (Μονοπρόσωπη Ι.Κ.Ε.) under Greek law'],
          ['Date of incorporation', '14 December 2026'],
          ['Duration', 'Indefinite'],
          ['Status', 'Active, not in liquidation'],
        ] }],
        ['Seat and contact', { rows: [
          ['Registered seat', 'Municipality of Nea Smyrni, Attica'],
          ['Address', c.address.en],
          ['Phone', c.phone.text, c.phone.href],
          mail('Email'),
        ] }],
        ['Registers and tax', { rows: [
          ['GEMI number', c.gemi],
          ['European identifier (EUID)', c.euid],
          ['Register', 'General Commercial Registry (GEMI), Athens Chamber of Commerce and Industry'],
          ['VAT number', `EL${c.vat}`],
          ['Tax office', 'KEFODE Attikis'],
        ] }, 'You can look up the company’s public filings by GEMI number at publicity.businessportal.gr.'],
        ['Capital', { rows: [
          ['Share capital', '€100,000.00, fully paid'],
          ['Company shares', '1,000 shares of €100.00 each'],
          ['Guarantee contributions (art. 79)', '€0.00'],
        ] }],
        ['Partner and management', { rows: [
          ['Sole partner', c.partner.name.en],
          c.partner.address && ['Partner’s address', c.partner.address.en],
          ['Type of contribution', 'Capital contribution, 1,000 shares (100%)'],
          ['Administrator and legal representative', c.partner.name.en],
        ] }],
        ['Registered activities', { rows: c.activities.map(([code, en]) => [code, en]) }],
        ['Consumer disputes', 'Please call us first if something has gone wrong. Consumers can also turn to the Hellenic Consumers’ Ombudsman (Συνήγορος του Καταναλωτή), the independent authority for out-of-court settlement, at synigoroskatanaloti.gr.'],
        ['Images', 'The building shown on this site is an AI-generated illustration. It isn’t a property we own, offer or have built.'],
      ],
    },
    privacy: {
      title: 'Privacy & cookies',
      intro: 'How Luke Athens Properties handles personal data when you visit this site or get in touch.',
      sections: [
        ['In short', 'This site sets no cookies. It has no analytics, advertising, embedded maps or contact forms, and it loads nothing from other companies’ servers. We receive your details only when you contact us, apart from the technical data any web server needs.'],
        ['Who is responsible', `The data controller is ${c.legalName.en}, ${c.address.en}. For any question about your data, contact us at ${contact('en')}.`],
        ['When you contact us', 'We use your name, contact details and whatever you tell us about a property or request so that we can answer you and, if relevant, prepare or carry out a contract.', 'The legal basis is Article 6(1)(b) GDPR for steps you ask for before a contract and for the contract itself, and Article 6(1)(f) for other enquiries, where our legitimate interest is replying to you. You don’t have to give us this data, but without it we may not be able to respond.'],
        ['When you visit the site', 'The hosting server processes your IP address, the time of the request, the page requested and your browser type. This is needed to deliver the page and keep the site secure. The legal basis is our legitimate interest in a working, secure site, Article 6(1)(f) GDPR.'],
        ['Cookies and similar technologies', 'We don’t store anything on your device or read anything from it, so there is no consent banner. If we ever add a tool that needs your consent under Law 3471/2006, we’ll ask before it runs.'],
        ['Who receives the data', 'Our hosting provider and telecommunications providers process data so that the service works. Where needed for a transaction, we share data with accountants, lawyers, notaries or public authorities. We don’t sell personal data.', 'If a provider processes data outside the European Economic Area, this happens only under the safeguards of Chapter V GDPR. You can ask us for details.'],
        ['How long we keep it', 'We keep enquiries for as long as we need to deal with them, and delete them afterwards unless a contract follows. We keep contract and tax records for the periods required by Greek law. Server logs are kept only for as long as security and troubleshooting require.'],
        ['Your rights', { list: [
          'Access to your data and a copy of it',
          'Correction of inaccurate data',
          'Deletion or restriction of processing',
          'Portability of data you gave us',
          'Objection to processing based on legitimate interest',
        ] }, 'To use any of these rights, contact us. We reply within one month. We don’t make automated decisions or build profiles.'],
        ['Complaints', 'You can complain to the Hellenic Data Protection Authority, 1–3 Kifissias Avenue, 115 23 Athens, +30 210 647 5600, dpa.gr, or to the authority in the EU country where you live or work.'],
        ['Links', 'When you follow a link to another website, that site’s own privacy policy applies.'],
      ],
    },
    terms: {
      title: 'Terms of use',
      intro: 'The terms that apply when you use the Luke Athens Properties website.',
      sections: [
        ['About this site', `This site is run by ${c.legalName.en} and presents the company and its activities. You can’t book, buy or pay for anything here.`],
        ['No offer', 'Nothing on this site is a binding offer, or investment, legal or tax advice. A purchase, sale or lease becomes binding only through a separate agreement in the form the law requires.'],
        ['We aren’t a broker', 'We buy, sell and let property that we own or lease. We don’t provide brokerage services between third parties.'],
        ['Accuracy', 'We take care to keep the information correct and may update it at any time. If you notice an error, please tell us.'],
        ['Content', 'The texts, design and trade name may not be copied or used commercially without our permission, except where the law allows it.'],
        ['Liability', 'We’re liable under the general provisions of Greek law. Nothing in these terms limits liability for intent or gross negligence, or any right that the law gives to consumers.'],
        ['Applicable law', 'Greek law applies. If you’re a consumer living in another EU country, you keep the protection of the mandatory rules of that country and can bring proceedings in the courts that EU law gives you.'],
      ],
    },
    accessibility: {
      title: 'Accessibility',
      intro: 'What we have done to make this site usable for everyone, and how to reach us if something doesn’t work.',
      sections: [
        ['Our aim', 'We designed this site with the Web Content Accessibility Guidelines (WCAG) 2.2, level AA, in mind. It hasn’t been audited by an independent body.'],
        ['What you can expect', { list: [
          'Every function works with a keyboard, and the focus is always visible',
          'Text can be enlarged and the layout adapts to small screens',
          'Animation is switched off when your device asks for reduced motion',
          'The content can be read without JavaScript',
        ] }],
        ['Tell us about a problem', `If part of the site is hard to use, or you need the information in another form, contact us at ${contact('en')}.`],
      ],
    },
    updated: 'Last updated: 1 January 2027',
  },

  el: {
    legal: {
      title: 'Στοιχεία εταιρείας',
      intro: 'Πληροφορίες για τη Luke Athens Properties σύμφωνα με τον ν. 4072/2012 και το π.δ. 131/2003.',
      sections: [
        ['Εταιρεία', { rows: [
          ['Επωνυμία', c.legalName.el],
          ['Επωνυμία με λατινικούς χαρακτήρες', c.legalName.en],
          ['Διακριτικός τίτλος', c.tradeName],
          ['Νομική μορφή', 'Μονοπρόσωπη Ιδιωτική Κεφαλαιουχική Εταιρεία (Ι.Κ.Ε.)'],
          ['Ημερομηνία σύστασης', '14 Δεκεμβρίου 2026'],
          ['Διάρκεια', 'Αορίστου χρόνου'],
          ['Κατάσταση', 'Ενεργή, δεν βρίσκεται υπό εκκαθάριση'],
        ] }],
        ['Έδρα και επικοινωνία', { rows: [
          ['Έδρα', 'Δήμος Νέας Σμύρνης, Αττική'],
          ['Διεύθυνση', c.address.el],
          ['Τηλέφωνο', c.phone.text, c.phone.href],
          mail('Email'),
        ] }],
        ['Μητρώα και φορολογικά στοιχεία', { rows: [
          ['Αριθμός Γ.Ε.ΜΗ.', c.gemi],
          ['Ευρωπαϊκός ταυτοποιητής (EUID)', c.euid],
          ['Αρμόδια υπηρεσία Γ.Ε.ΜΗ.', 'Εμπορικό & Βιομηχανικό Επιμελητήριο Αθηνών'],
          ['Α.Φ.Μ.', `${c.vat} (ΦΠΑ: EL${c.vat})`],
          ['Αρμόδια Δ.Ο.Υ.', 'ΚΕΦΟΔΕ Αττικής'],
        ] }, 'Μπορείτε να αναζητήσετε τις δημοσιεύσεις της εταιρείας με τον αριθμό Γ.Ε.ΜΗ. στο publicity.businessportal.gr.'],
        ['Κεφάλαιο', { rows: [
          ['Εταιρικό κεφάλαιο', '100.000,00 €, ολοσχερώς καταβεβλημένο'],
          ['Εταιρικά μερίδια', '1.000 μερίδια ονομαστικής αξίας 100,00 € το καθένα'],
          ['Εγγυητικές εισφορές (άρθρο 79)', '0,00 €'],
        ] }],
        ['Εταίρος και διαχείριση', { rows: [
          ['Μοναδικός εταίρος', c.partner.name.el],
          c.partner.address && ['Διεύθυνση εταίρου', c.partner.address.el],
          ['Κατηγορία εισφοράς', 'Κεφαλαιακή εισφορά, 1.000 μερίδια (100%)'],
          ['Διαχειριστής και νόμιμος εκπρόσωπος', c.partner.name.el],
        ] }],
        ['Δραστηριότητες (Κ.Α.Δ.)', { rows: c.activities.map(([code, , el]) => [code, el]) }],
        ['Καταναλωτικές διαφορές', 'Αν προκύψει κάποιο πρόβλημα, καλέστε πρώτα εμάς. Οι καταναλωτές μπορούν επίσης να απευθυνθούν στον Συνήγορο του Καταναλωτή, την ανεξάρτητη αρχή για την εξωδικαστική επίλυση διαφορών, στο synigoroskatanaloti.gr.'],
        ['Εικόνες', 'Το κτίριο που εμφανίζεται στον ιστότοπο είναι εικόνα που δημιουργήθηκε με τεχνητή νοημοσύνη. Δεν είναι ακίνητο που μας ανήκει, που προσφέρουμε ή που έχουμε κατασκευάσει.'],
      ],
    },
    privacy: {
      title: 'Απόρρητο & cookies',
      intro: 'Πώς χειρίζεται η Luke Athens Properties τα προσωπικά δεδομένα όταν επισκέπτεστε τον ιστότοπο ή επικοινωνείτε μαζί μας.',
      sections: [
        ['Με λίγα λόγια', 'Ο ιστότοπος δεν αποθηκεύει cookies. Δεν έχει εργαλεία στατιστικών, διαφημίσεις, ενσωματωμένους χάρτες ή φόρμες επικοινωνίας και δεν φορτώνει τίποτα από διακομιστές τρίτων. Λαμβάνουμε τα στοιχεία σας μόνο όταν επικοινωνείτε μαζί μας, πέρα από τα τεχνικά δεδομένα που χρειάζεται κάθε διακομιστής.'],
        ['Υπεύθυνος επεξεργασίας', `Υπεύθυνος επεξεργασίας είναι η ${c.legalName.el}, ${c.address.el}. Για κάθε ερώτηση σχετικά με τα δεδομένα σας, επικοινωνήστε μαζί μας: ${contact('el')}.`],
        ['Όταν επικοινωνείτε μαζί μας', 'Χρησιμοποιούμε το όνομα, τα στοιχεία επικοινωνίας και όσα μας αναφέρετε για ένα ακίνητο ή αίτημα, ώστε να σας απαντήσουμε και, εφόσον χρειάζεται, να προετοιμάσουμε ή να εκτελέσουμε μια σύμβαση.', 'Νομική βάση είναι το άρθρο 6 παρ. 1 στοιχ. β΄ ΓΚΠΔ για τις ενέργειες που ζητάτε πριν από τη σύμβαση και για την ίδια τη σύμβαση, και το άρθρο 6 παρ. 1 στοιχ. στ΄ για τα υπόλοιπα αιτήματα, όπου έννομο συμφέρον μας είναι να σας απαντήσουμε. Δεν είστε υποχρεωμένοι να δώσετε τα στοιχεία αυτά, αλλά χωρίς αυτά ίσως δεν μπορέσουμε να απαντήσουμε.'],
        ['Όταν επισκέπτεστε τον ιστότοπο', 'Ο διακομιστής φιλοξενίας επεξεργάζεται τη διεύθυνση IP, την ώρα του αιτήματος, τη σελίδα που ζητήσατε και τον τύπο του προγράμματος περιήγησης. Αυτό είναι αναγκαίο για την εμφάνιση της σελίδας και την ασφάλεια του ιστοτόπου. Νομική βάση είναι το έννομο συμφέρον μας για έναν λειτουργικό και ασφαλή ιστότοπο, άρθρο 6 παρ. 1 στοιχ. στ΄ ΓΚΠΔ.'],
        ['Cookies και παρόμοιες τεχνολογίες', 'Δεν αποθηκεύουμε ούτε διαβάζουμε τίποτα στη συσκευή σας, γι’ αυτό και δεν υπάρχει μήνυμα συγκατάθεσης. Αν προσθέσουμε εργαλείο που απαιτεί συγκατάθεση κατά τον ν. 3471/2006, θα σας ρωτήσουμε πριν ενεργοποιηθεί.'],
        ['Αποδέκτες', 'Ο πάροχος φιλοξενίας και οι πάροχοι τηλεπικοινωνιών επεξεργάζονται δεδομένα για να λειτουργεί η υπηρεσία. Όταν το απαιτεί μια συναλλαγή, κοινοποιούμε δεδομένα σε λογιστές, δικηγόρους, συμβολαιογράφους ή δημόσιες αρχές. Δεν πουλάμε προσωπικά δεδομένα.', 'Αν κάποιος πάροχος επεξεργάζεται δεδομένα εκτός του Ευρωπαϊκού Οικονομικού Χώρου, αυτό γίνεται μόνο με τις εγγυήσεις του Κεφαλαίου V ΓΚΠΔ. Μπορείτε να μας ζητήσετε λεπτομέρειες.'],
        ['Χρόνος τήρησης', 'Τηρούμε τα αιτήματα για όσο χρειάζεται ώστε να τα διεκπεραιώσουμε και έπειτα τα διαγράφουμε, εκτός αν ακολουθήσει σύμβαση. Τα συμβατικά και φορολογικά αρχεία τηρούνται για όσο ορίζει η ελληνική νομοθεσία. Τα αρχεία καταγραφής του διακομιστή τηρούνται μόνο για όσο απαιτούν η ασφάλεια και η αντιμετώπιση βλαβών.'],
        ['Τα δικαιώματά σας', { list: [
          'Πρόσβαση στα δεδομένα σας και αντίγραφό τους',
          'Διόρθωση ανακριβών δεδομένων',
          'Διαγραφή ή περιορισμός της επεξεργασίας',
          'Φορητότητα των δεδομένων που μας δώσατε',
          'Εναντίωση στην επεξεργασία που βασίζεται σε έννομο συμφέρον',
        ] }, 'Για να ασκήσετε τα δικαιώματά σας, επικοινωνήστε μαζί μας. Απαντάμε εντός ενός μηνός. Δεν λαμβάνουμε αυτοματοποιημένες αποφάσεις ούτε καταρτίζουμε προφίλ.'],
        ['Καταγγελίες', 'Μπορείτε να υποβάλετε καταγγελία στην Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα, Κηφισίας 1–3, 115 23 Αθήνα, +30 210 647 5600, dpa.gr, ή στην αρχή της χώρας της ΕΕ όπου κατοικείτε ή εργάζεστε.'],
        ['Σύνδεσμοι', 'Όταν ακολουθείτε σύνδεσμο προς άλλον ιστότοπο, ισχύει η πολιτική απορρήτου εκείνου του ιστοτόπου.'],
      ],
    },
    terms: {
      title: 'Όροι χρήσης',
      intro: 'Οι όροι που ισχύουν όταν χρησιμοποιείτε τον ιστότοπο της Luke Athens Properties.',
      sections: [
        ['Ο ιστότοπος', `Τον ιστότοπο διαχειρίζεται η ${c.legalName.el} και παρουσιάζει την εταιρεία και τις δραστηριότητές της. Εδώ δεν μπορείτε να κάνετε κράτηση, αγορά ή πληρωμή.`],
        ['Δεν αποτελεί προσφορά', 'Το περιεχόμενο δεν αποτελεί δεσμευτική προσφορά ούτε επενδυτική, νομική ή φορολογική συμβουλή. Μια αγορά, πώληση ή μίσθωση δεσμεύει μόνο με χωριστή συμφωνία στον τύπο που ορίζει ο νόμος.'],
        ['Δεν είμαστε μεσίτες', 'Αγοράζουμε, πουλάμε και εκμισθώνουμε ακίνητα που μας ανήκουν ή μισθώνουμε. Δεν παρέχουμε υπηρεσίες μεσιτείας μεταξύ τρίτων.'],
        ['Ακρίβεια', 'Φροντίζουμε οι πληροφορίες να είναι σωστές και μπορούμε να τις ενημερώνουμε οποτεδήποτε. Αν εντοπίσετε λάθος, ενημερώστε μας.'],
        ['Περιεχόμενο', 'Τα κείμενα, ο σχεδιασμός και ο διακριτικός τίτλος δεν επιτρέπεται να αντιγραφούν ή να χρησιμοποιηθούν εμπορικά χωρίς την άδειά μας, εκτός αν το επιτρέπει ο νόμος.'],
        ['Ευθύνη', 'Ευθυνόμαστε σύμφωνα με τις γενικές διατάξεις του ελληνικού δικαίου. Οι όροι αυτοί δεν περιορίζουν την ευθύνη για δόλο ή βαριά αμέλεια ούτε τα δικαιώματα που παρέχει ο νόμος στους καταναλωτές.'],
        ['Εφαρμοστέο δίκαιο', 'Εφαρμόζεται το ελληνικό δίκαιο. Αν είστε καταναλωτής και κατοικείτε σε άλλη χώρα της ΕΕ, διατηρείτε την προστασία των αναγκαστικών κανόνων της χώρας αυτής και μπορείτε να προσφύγετε στα δικαστήρια που ορίζει το ενωσιακό δίκαιο.'],
      ],
    },
    accessibility: {
      title: 'Προσβασιμότητα',
      intro: 'Τι έχουμε κάνει ώστε ο ιστότοπος να είναι εύχρηστος για όλους και πώς να μας ενημερώσετε αν κάτι δεν λειτουργεί.',
      sections: [
        ['Ο στόχος μας', 'Σχεδιάσαμε τον ιστότοπο με γνώμονα τις Οδηγίες για την Προσβασιμότητα του Περιεχομένου του Ιστού (WCAG) 2.2, επίπεδο AA. Δεν έχει ελεγχθεί από ανεξάρτητο φορέα.'],
        ['Τι να περιμένετε', { list: [
          'Όλες οι λειτουργίες είναι διαθέσιμες από το πληκτρολόγιο και η εστίαση είναι πάντα ορατή',
          'Το κείμενο μεγεθύνεται και η διάταξη προσαρμόζεται σε μικρές οθόνες',
          'Η κίνηση απενεργοποιείται όταν η συσκευή σας ζητά μειωμένη κίνηση',
          'Το περιεχόμενο διαβάζεται χωρίς JavaScript',
        ] }],
        ['Αναφέρετε ένα πρόβλημα', `Αν κάποιο σημείο είναι δύσχρηστο ή χρειάζεστε τις πληροφορίες σε άλλη μορφή, επικοινωνήστε μαζί μας: ${contact('el')}.`],
      ],
    },
    updated: 'Τελευταία ενημέρωση: 1 Ιανουαρίου 2027',
  },
}
