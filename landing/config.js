/* PaperScout Landingpage – Einstellungen für alle drei Varianten.
   Nur diese Datei anpassen, die Seiten lesen alles von hier. */
window.PS_LP = {
  // Preis, der auf der Seite steht und im Formular abgefragt wird
  price: {
    early: '6,99 €',               // Frühbucherpreis pro Monat (wird getestet)
    regular: '11,99 €',            // regulärer Preis pro Monat
    unit: 'pro Monat',
    scope: 'für PaperScout',
    access: 'Frühbucherpreis für alle auf der Warteliste.',
    // Englische Seite (Sprachumschalter)
    en: { early: '€6.99', regular: '€11.99', unit: 'per month', scope: 'for PaperScout',
          access: 'Early-bird price for everyone on the waitlist.', earlyFor: 'for everyone on the waitlist' },
    earlyFor: 'für alle auf der Warteliste'
  },
  launch: 'Januar 2027',           // geplanter Start
  launchEn: 'January 2027',

  // Google Formular verbinden (Anleitung: /landing/ → „Formular verbinden“).
  // Hier den vorausgefüllten Link einfügen, in dem die Felder mit
  // EMAIL, NUTZUNG, PREIS, ZAHLEN, KANAL und VARIANTE befüllt sind.
  form: {
    prefill: '',
    // Eigenes Google Formular: alle Buttons führen dorthin (neuer Tab).
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSfCo7kw2953rgeaki6HmJkdDvtRD3bQ5D05nkbBCONbLa5qKQ/viewform',
    // Frage „Where did you hear about PaperScout?“ wird aus dem Einladungslink (?ch=…) vorausgewählt
    channelEntry: 'entry.1904048200',
    channelMap: { whatsapp:'WhatsApp', linkedin:'LinkedIn', instagram:'Instagram', insta:'Instagram',
                  direkt:'Direct message', dm:'Direct message', direct:'Direct message',
                  verein:'University group / club', uni:'University group / club', club:'University group / club', gruppe:'University group / club' }
  },

  // Kontakt für Impressum und Datenschutz (Pflicht, bevor ihr den Link verschickt)
  contact: '',

  // Echte Zitate aus euren Gesprächen. Leer lassen, solange es keine gibt:
  // Der Bereich wird dann nicht angezeigt. Keine erfundenen Stimmen.
  // Beispiel: { text: '…', who: 'Studentin, BWL, 5. Semester' }
  quotes: [],

  demo: '../../v5/app/'   // „PaperScout testen“: die App mit eigenen Angaben (nicht die Demo)
};
