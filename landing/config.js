/* PaperScout Landingpage – Einstellungen für alle drei Varianten.
   Nur diese Datei anpassen, die Seiten lesen alles von hier. */
window.PS_LP = {
  // Preis, der auf der Seite steht und im Formular abgefragt wird
  price: {
    early: '19 €',                 // Frühbucherpreis (wird getestet)
    regular: '29 €',               // regulärer Preis
    unit: 'einmalig',
    scope: 'für deine ganze Thesis',
    access: 'Zugang bis zur Abgabe, höchstens 12 Monate. Kein Abo.',
    earlyFor: 'für alle auf der Warteliste'
  },
  launch: 'Januar 2027',           // geplanter Start

  // Google Formular verbinden (Anleitung: /landing/ → „Formular verbinden“).
  // Hier den vorausgefüllten Link einfügen, in dem die Felder mit
  // EMAIL, NUTZUNG, PREIS, ZAHLEN, KANAL und VARIANTE befüllt sind.
  form: {
    prefill: ''
  },

  // Kontakt für Impressum und Datenschutz (Pflicht, bevor ihr den Link verschickt)
  contact: '',

  // Echte Zitate aus euren Gesprächen. Leer lassen, solange es keine gibt:
  // Der Bereich wird dann nicht angezeigt. Keine erfundenen Stimmen.
  // Beispiel: { text: '…', who: 'Studentin, BWL, 5. Semester' }
  quotes: [],

  demo: '../../v4-demo/'
};
