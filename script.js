/* =========================================================
   Shreemon — wedding website
   Language switching (DE/EN), wedding switch, tabs and
   expandable plan details. No dependencies.
   ========================================================= */

const LINKS = {
  churchRoute:
    "https://www.google.com/maps/search/?api=1&query=Auferstehungskirche+Pfronten+Rudolf-Wetzer-Stra%C3%9Fe+7+87459+Pfronten",
  ameron:
    "https://www.google.com/maps/search/?api=1&query=AMERON+Neuschwanstein+Alpsee+Resort+%26+Spa+Hohenschwangau",
  hotelMueller: "https://maps.app.goo.gl/CuyCaUGrnRAGVauP7",
  alpenstuben: "https://maps.app.goo.gl/t2Z1gzpJwSgxDZij9",
  hotelSonne: "https://maps.app.goo.gl/JVtAvcQDRTLAvdKk9",
  schlossblick: "https://www.google.com/maps/search/?api=1&query=Hotel+Garni+Schlossblick+Hohenschwangau",
  schlossrestaurant: "https://www.google.com/maps/search/?api=1&query=Schlossrestaurant+Neuschwanstein+Hohenschwangau",
  pensionAlbrecht: "https://www.google.com/maps/search/?api=1&query=Romantik-Pension+Albrecht+Hohenschwangau",
  schlosskrone: "https://www.google.com/maps/search/?api=1&query=Hotel+Schlosskrone+F%C3%BCssen",
  giftSheet: "https://docs.google.com/spreadsheets/d/1MYBMXMgauBKYh07H0bYWSL78mVVImMq4N_xgnGe0tqE/edit?usp=sharing",
  db: "https://www.bahn.de",
};

const TALLY_FORM_URLS = {
  de: "https://tally.so/r/NqpZV0",
  en: "https://tally.so/r/vX4Jlv",
};

const getTallyFormUrl = () => TALLY_FORM_URLS[state.lang];

const WISHLIST_API = "https://script.google.com/macros/s/AKfycbzf0JypbJsk-zO4VzFKZ87p3hzvnDo5Tr3RzpWbPS5Nj8wDSo7e_yqQnB0KrheKlb1H4A/exec"; // paste your Apps Script Web App URL here

const tallyEmbed = () => {
  const formUrl = getTallyFormUrl();
  if (!formUrl || formUrl.includes("REPLACE_WITH")) {
    return `<div class="tally-placeholder"><strong>RSVP-Formular folgt.</strong> Die Tally-Umleitung wird bald eingebunden.</div>`;
  }
  return `<iframe class="tally-frame" src="${formUrl}" title="RSVP-Formular" loading="lazy" allowfullscreen></iframe>
    <p class="tally-hint">Das Formular wird direkt hier ausgefüllt. Alternativ kannst du es <a href="${formUrl}" target="_blank" rel="noopener">in einem neuen Tab</a> öffnen.</p>`;
};

const mapEmbed = (query) =>
  `<iframe class="map-frame" title="Google Karte" src="https://maps.google.com/maps?q=${encodeURIComponent(query)}&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;

const ICONS = {
  chevron:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
  external:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>',
  info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.2"/></svg>',
  tip: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z"/></svg>',
  gift: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8.5h14V12M12 8v12.5M12 8c-1.6-3.7-5.8-3.6-5.8-1.2C6.2 8.6 9.3 8 12 8Zm0 0c1.6-3.7 5.8-3.6 5.8-1.2C17.8 8.6 14.7 8 12 8Z"/></svg>',
  ring: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22c-4.41 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.59 8-8 8Zm0-14c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6Z"/><path d="M12 18c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2Z"/></svg>',
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35Z"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2Zm0 16H5V9h14v10Z"/><path d="M16 2V4H6V2H5v16h14V2h-1Z"/><path d="M11 7h2v2h-2V7Zm4 0h2v2h-2V7Z"/><path d="M7 7h2v2H7V7Z"/></svg>',
  home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8Z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4L12 13l-4-4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Z"/><path d="M20 6h-7l5 5Z"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79c1.44-2.83 3.76-5.14 6.59-6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1-.45 1-1V2c0-.55-.45-1-1-1-1.24 0-2.47.2-3.57.57-.12.36-.03.76.24 1.02l2.2 2.2c1.45 1.45 3.38 3.84 5.12 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1-.45 1-1v-.17c0-.55-.45-1-1-1-1.24 0-2.47.2-3.57.57-.12.36-.03.76.24 1.02l2.2 2.2c1.45 1.45 3.38 3.84 5.12 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1-.45 1-1v-.17c0-.55-.45-1-1-1-.11-.1-.21-.15-.32-.17-.47-.1-.95-.07-1.43.15l-1.6 1.6c-2.85 1.44-5.14 3.76-6.59 6.59l-2.2 2.2c-.27.27-.67.36-1.02.24-1.12-.37-2.33-.57-3.57-.57-.55 0-1 .45-1 1v.17c0 .55.45 1 1 1 1.24 0 2.47-.2 3.57-.57.12-.36.03-.76-.24-1.02l-2.2-2.2c-1.45-1.45-3.38-3.84-5.12-6.59l-2.2 2.2c-.27.27-.67.36-1.02.24-1.12-.37-2.33-.57-3.57-.57-.55 0-1 .45-1 1v.17c0 .55.45 1 1 1 .11.1.21.15.32.17.47.1.95.07 1.43-.15l1.6-1.6c2.85-1.44 5.14-3.76 6.59-6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12-.37 2.33-.57 3.57-.57.55 0 1-.45 1-1v-.17c0-.55-.45-1-1-1-.11-.1-.21-.15-.32-.17-.47-.1-.95-.07-1.43.15l1.6-1.6c2.85-1.44 5.14-3.76 6.59-6.59Z"/></svg>',
};

const I18N = {
  /* =======================================================
     DEUTSCH
     ======================================================= */
  de: {
    meta: {
      title: "Shreetama & Simon · Hochzeit",
      description:
        "Wir heiraten! Alle Infos zur deutschen und indischen Hochzeit von Shreetama und Simon.",
    },
    brandAria: "Simon und Shreetama – zum Seitenanfang",
    langAria: "Sprache wählen",
    common: {
      soon: "Bald verfügbar",
      newTab: "(öffnet in einem neuen Tab)",
    },
    hero: {
      eyebrow: "Wir heiraten",
      lead: "Shreetama und Simon heiraten. Zwei Kulturen, ein Tag voller Liebe – wir freuen uns riesig, diesen Weg mit euch zu feiern.",
      dateLabel: "Save the Date",
      date: "5. Juni 2027",
      placeLabel: "Wo",
      place: "Pfronten & Hohenschwangau",
      cta: "Zum Ablauf",
      cta2: "Mehr entdecken",
      imageAlt: "Stiller Alpsee mit Schloss Hohenschwangau im Morgenlicht",
      imageCaption: "Hohenschwangau · Allgäu",
      stamp: "Allgäu",
    },
    switch: {
      kicker: "Unsere Feiern",
      label: "Welche Feier möchtet ihr entdecken?",
      aria: "Hochzeit auswählen",
      german: "Deutsche Hochzeit",
      germanSub: "5. Juni 2027 · Pfronten & Hohenschwangau",
      indian: "Indische Hochzeit",
      indianSub: "27. Februar 2028 · Kalkutta",
    },
    tabs: {
      aria: "Bereiche der deutschen Hochzeit",
      plan: "Plan",
      arrival: "Anreise",
      stays: "Unterkunft",
      gifts: "Geschenke",
      rsvp: "Formular",
    },
    plan: {
      kicker: "5. Juni 2027 · Pfronten & Hohenschwangau",
      title: "Unser Tag mit euch",
      intro:
        "Vom ersten Treffen an der Auferstehungskirche bis zum Abendessen im AMERON Neuschwanstein Alpsee Resort &amp; Spa in Hohenschwangau: Hier findet ihr alle Stationen unseres Hochzeitstags. Tippt auf einen Punkt, um mehr zu erfahren.",
      items: [
        {
          id: "meet",
          time: "11:00",
          title: "Treffpunkt",
          subtitle: "Auferstehungskirche Pfronten",
          body: `
            <p>Wir treffen uns ab <strong>11 Uhr</strong> an der Auferstehungskirche in Pfronten.</p>
            <div class="address-card">
              <span class="card-label">Adresse</span>
              <span>Auferstehungskirche</span>
              <span>Rudolf-Wetzer-Straße 7</span>
              <span>87459 Pfronten</span>
            </div>
            <ul class="fact-list">
              <li>Für euch gibt es Getränke und einen kleinen Snack.</li>
              <li>Toiletten sind vor Ort verfügbar.</li>
              <li>Parken könnt ihr an der Kirche, am Leonhardsplatz oder an der Grundschule Pfronten.</li>
            </ul>
            <p class="goto-arrival">Wie ihr hinkommt: <a class="inline-link" data-goto-tab="arrival">Zur Anreise →</a></p>
            ${mapEmbed("Auferstehungskirche Pfronten Rudolf-Wetzer-Straße 7")}
          <div class="map-caption">Auferstehungskirche · Pfronten</div>`,
        },
        {
          id: "ceremony",
          time: "12:00",
          title: "Trauung",
          subtitle: "Kirche St. Leonhard",
          body: `
            <p>Um <strong>12 Uhr</strong> feiern wir unsere Trauung in der Kirche St. Leonhard. Sie ist nur einen 5-minütigen Spaziergang entfernt.</p>
            ${mapEmbed("Katholische Leonhardskirche Pfronten")}
          <div class="map-caption">Kirche St. Leonhard · Pfronten</div>`,
        },
        {
          id: "transfer",
          time: "Im Anschluss",
          title: "Weiterfahrt zum Ameron",
          subtitle: "Ameron Hotel Hohenschwangau",
          body: `
            <p>Nach der Trauung fahren wir gemeinsam zum <strong>AMERON Neuschwanstein Alpsee Resort &amp; Spa</strong> in Hohenschwangau, wo wir den restlichen Tag mit euch verbringen.</p>
            <div class="note">
              ${ICONS.pin}
              <div><strong>Parken am Ameron</strong>Direkt am Hotel ist leider kein Parken möglich. Da die Schlösser in unmittelbarer Nähe liegen, gibt es aber genügend Parkplätze. Mehr Informationen zu Parkplätzen und Gebühren findet ihr unter <a href="https://www.hohenschwangau.de/besucherinformation/parken-ortsplan" target="_blank" rel="noopener noreferrer">hohenschwangau.de</a>.</div>
            </div>
            ${mapEmbed("AMERON Neuschwanstein Alpsee Resort & Spa Hohenschwangau")}
          <div class="map-caption">AMERON · Hohenschwangau</div>`,
        },
        {
          id: "coffee",
          time: "14:00",
          title: "Kaffee & Kuchen",
          subtitle: "Ameron Hotel Hohenschwangau",
          body: `
            <p>Ab <strong>14 Uhr</strong> gibt es Kaffee und Kuchen im Ameron. Zeit zum Ankommen, Anstoßen und Durchatmen.</p>`,

        },
        {
          id: "castles",
          time: "16:00",
          title: "Schlossführungen – optional",
          subtitle: "Hohenschwangau oder Neuschwanstein",
          body: `
            <p>Wer möchte, kann um ungefähr <strong>16 Uhr</strong> an einer Schlossführung in Hohenschwangau oder Neuschwanstein teilnehmen.</p>
            <p class="tour-warning">Da die Schlösserverwaltung die Öffnungszeiten und Preise für 2027 noch nicht festgelegt hat, können wir noch nicht garantieren, dass wir wirklich eine Tour machen können und wann diese beginnt.</p>
            <p>Eine entspannte Alternative: ein wunderschöner Spaziergang um den Alpsee, bei dem ihr die Schlösser aus der Ferne bewundern könnt.</p>
            ${mapEmbed("Hohenschwangau Schloss & Alpsee")}
            ${mapEmbed("Neuschwanstein Schloss")}
          <div class="map-caption">Hohenschwangau / Neuschwanstein · Alpsee</div>`,
        },
        {
          id: "dinner",
          time: "18:00",
          title: "Abendessen & Programm",
          subtitle: "Ameron Hotel Hohenschwangau",
          body: `
            <p>Ab <strong>18 Uhr</strong> laden wir euch im Hotel zum Abendessen und einem gemeinsamen Abendprogramm ein. Wir freuen uns auf einen langen, fröhlichen Abend mit euch!</p>
`,
        },
      ],
      arrival: {
        kicker: "Anreise",
        title: "So kommt ihr an",
        subtitle: "Mit Flugzeug, Zug oder Auto nach Pfronten",
        triggerHint: "Tippen für die Übersicht",
        intro:
          "Egal, ob ihr fliegt, mit dem Zug fahrt oder selbst mit dem Auto kommt – so findet ihr nach Pfronten:",
        colMode: "Transportmittel",
        colHow: "Wie?",
        rows: [
          {
            mode: "Flugzeug",
            how: "Am Flughafen München (MUC) landen. Mit der S1 oder S8 zum Münchner Hbf oder München-Pasing fahren und zunächst nach Kempten (Allgäu) reisen. Von dort den Zug nach Pfronten-Ried nehmen; anschließend sind es 15 Minuten zu Fuß.",
          },
          {
            mode: "Zug",
            how: "Zunächst nach Kempten (Allgäu) und von dort mit dem Zug nach Pfronten-Ried fahren. Vom Bahnhof sind es 15 Minuten zu Fuß. Nutzt die DB Navigator App (Deutsche Bahn) oder die native Navigations-App eures Smartphones zur Routenplanung und Ticketbuchung.",
            link: LINKS.db,
            linkLabel: "DB-Website",
          },
          {
            mode: "Auto",
            how: "Zur Auferstehungskirche fahren: Rudolf-Wetzer-Straße 7, 87459 Pfronten. Parkmöglichkeiten gibt es an der Kirche, am Leonhardsplatz oder an der Grundschule Pfronten.",
            link: LINKS.churchRoute,
            linkLabel: "Route planen",
          },
        ],
      },
    },
    stays: {
      kicker: "Unterkünfte",
      title: "Wo ihr schlafen könnt",
      intro:
        "Wir haben uns Gedanken gemacht, damit ihr gut unterkommt – vom Hotel direkt an unserem Feierort bis zu Alternativen in der Umgebung. Sabine Kleinpass (<a href=\"https://wa.me/491782763475\">+49 178 2763475</a>) hat bereits Doppelzimmer in Hohenschwangau reserviert; für Familien sind größere Zimmer in Füssen reserviert. Bitte meldet euch bei ihr für die endgültige Buchung und weitere Informationen.",
      featured: {
        badge: "Unser Tipp",
        name: "AMERON Neuschwanstein Alpsee Resort & Spa",
        location: "Unser Feierort · Hohenschwangau",
        text: "Das Hotel, in dem auch unsere Hochzeitsfeier stattfindet, bietet für unsere Hochzeitsgäste spezielle Tarife an:",
         rates: [
           { price: "330 €", label: "pro Zimmer & Nacht, Einzelbelegung" },
           { price: "360 €", label: "pro Zimmer & Nacht, Doppelbelegung" },
         ],
         rateNote: "(statt aktuell 444 € als günstigster, im Internet ermittelbarer Preis)",
         cta: "Auf Google Maps ansehen",
        link: LINKS.ameron,
      },
      moreTitle: "Unterkünfte in der Nähe",
      moreIntro:
        "Wir wissen, dass das AMERON für viele von euch vielleicht etwas zu teuer ist. Keine Sorge, es gibt Alternativen:",
      bookedTitle: "Von Sabine bereits gebucht",
      bookedKicker: "Reserviert für euch",
      bookedIntro: "Sabine – Simons Mama – hat bereits ein paar Unterkünfte in der Nähe gebucht, da diese in der Hochsaison schnell ausgebucht sind. Bitte meldet euch bei ihr, damit sie eure Namen für die Buchungen eintragen kann. Ihr erreicht sie am besten per WhatsApp unter <a href=\"https://wa.me/491782763475\">+49 178 2763475</a>.",
      bookedWarning: "Bitte beachtet, dass möglicherweise nicht genügend Zimmer für alle reserviert sind. Wenn ihr in der Nähe eine andere Unterkunft findet, nutzt oder bucht diese bitte. Vielen Dank!",
      alternativesKicker: "Weitere Ideen",
      alternativesIntro: "Weitere Hotels und Übernachtungsmöglichkeiten, die eventuell noch verfügbar sind:",
      alternativesTitle: "Weitere mögliche Unterkünfte",
      options: [
        {
          name: "Hotel Garni Schlossblick",
          link: LINKS.schlossblick,
          tag: "Hohenschwangau",
          text: "Von Sabine bereits gebucht. Bitte meldet euch bei ihr für Informationen zur Buchung.",
          linkLabel: "Auf Google Maps ansehen",
          booked: true,
        },
        {
          name: "Hotel Alpenstuben",
          tag: "Hohenschwangau",
          text: "Von Sabine bereits gebucht. Bitte meldet euch bei ihr für Informationen zur Buchung.",
          linkLabel: "Auf Google Maps ansehen",
          booked: true,
          link: LINKS.alpenstuben,
          linkLabel: "Auf Google Maps ansehen",
        },
        {
          name: "Schlossrestaurant Neuschwanstein",
          link: LINKS.schlossrestaurant,
          tag: "Hohenschwangau",
          text: "Von Sabine bereits gebucht. Bitte meldet euch bei ihr für Informationen zur Buchung.",
          linkLabel: "Auf Google Maps ansehen",
          booked: true,
        },
        {
          name: "Romantik-Pension Albrecht",
          link: LINKS.pensionAlbrecht,
          tag: "Hohenschwangau",
          text: "Von Sabine bereits gebucht. Bitte meldet euch bei ihr für Informationen zur Buchung.",
          linkLabel: "Auf Google Maps ansehen",
          booked: true,
        },
        {
          name: "Schlosskrone Füssen",
          link: LINKS.schlosskrone,
          tag: "Füssen",
          text: "Von Sabine bereits gebucht. Bitte meldet euch bei ihr für Informationen zur Buchung.",
          linkLabel: "Auf Google Maps ansehen",
          booked: true,
        },
        {
          name: "Hotel Sonne",
          tag: "Füssen",
          text: "Gute Wahl, wenn ihr am Abend noch ein Stück mit dem Auto fahren könnt. Auch in anderen Teilen von Schwangau und in der übrigen Umgebung gibt es viele gute Optionen.",
          link: LINKS.hotelSonne,
          linkLabel: "Auf Google Maps ansehen",
        },
        {
          name: "Ferienwohnungen",
          tag: "Für längere Aufenthalte",
          text: "Ein paar Ferienwohnungen gibt es ebenfalls in der Nähe. Für nur eine Nacht stehen sie vermutlich eher nicht zur Verfügung – aber vielleicht nutzt ihr die Gelegenheit für ein paar Tage Urlaub in der Umgebung?",
        },
        {
          name: "Pfronten",
          tag: "Ca. 30 Autominuten",
          text: "Pfronten ist Simons Heimatort. Wer hier günstig unterkommt und nicht selbst mit dem Auto unterwegs ist, kann vielleicht bei Freunden von uns mitfahren. Versprechen können wir das aber noch nicht.",
        },
        {
          name: "Kempten",
          tag: "Ca. 40 Autominuten",
          text: "Kempten ist Shreetamas Wohnort. Wer hier günstig unterkommt und nicht selbst mit dem Auto unterwegs ist, kann vielleicht bei Freunden von uns mitfahren. Versprechen können wir das aber noch nicht. Noch ein paar Unterkünfte zum Anschauen: <a href=\"https://maps.app.goo.gl/CwfEb63zuSgYHXEFA?g_st=iw\" target=\"_blank\" rel=\"noopener\">Allgäu ART Hotel</a>, <a href=\"https://maps.app.goo.gl/xJ9sFixkF1XHyGYi7?g_st=iw\" target=\"_blank\" rel=\"noopener\">JUFA Family Resort Kempten</a>, <a href=\"https://maps.app.goo.gl/BPodFPGN9qU8z3QSA?g_st=iw\" target=\"_blank\" rel=\"noopener\">Hotel Restaurant Waldhorn</a>, <a href=\"https://maps.app.goo.gl/dELHnTtvX1xhcjhB9?g_st=iw\" target=\"_blank\" rel=\"noopener\">B&B HOTEL Kempten</a>.",
        },
      ],
      tipLabel: "Unser Rat",
      tip: "Bucht so früh wie möglich – vor allem in Hohenschwangau werden die Plätze sicher nicht für alle reichen. Wer am Abend nicht mehr Auto fahren möchte, ist in Hohenschwangau selbst am besten aufgehoben: Einige Hotels dort sind von unserer Feierlocation fußläufig erreichbar.",
      support:
        "Ihr braucht Unterstützung beim Buchen? Sagt uns gern Bescheid. Ansonsten helfen euch TripAdvisor, Booking.com, Google Maps – oder das Reisebüro eures Vertrauens – sicher weiter.",
    },
    gifts: {
      kicker: "Geschenke",
      title: "Eure Anwesenheit ist genug",
      intro:
        "Ihr bezahlt doch schon die Anreise und die nicht ganz billige Unterkunft und opfert uns eure wertvolle Zeit – da muss ein Geschenk wirklich nicht sein! Wir freuen uns schon sehr, dass ihr kommt. Und noch mehr, wenn ihr auch zur indischen Hochzeit kommen könnt.",
      giftPrompt: "...Wenn ihr unbedingt doch etwas schenken möchtet, findet ihr unten eine Liste mit Wünschen und Geschenkideen. Ihr könnt euch entweder ein Geschenk aus dieser Liste aussuchen       oder eure eigenen Ideen hinzufügen!",
      simonPreferences:
        "Auch wenn das vielleicht nicht der indischen Tradition entspricht, brauche ich keine Haushaltsgeräte (ich habe schon alle, die ich brauche, und beim in meinem Job unvermeidbaren nächsten Umzug passt der Stecker dann ohnehin nicht mehr) oder noch mehr Kleidung (füllt jetzt schon drei Kleiderschränke). Lieber so etwas wie ein Erlebnis, einen Ausflug oder etwas Selbstgemachtes. Das Wichtigste an Geschenken ist mir sowieso der Überraschungseffekt, also gerne kreativ sein!",
      indianGiftNote:
        "Wer zur indischen Hochzeit kommt, hebt sich bitte sein Geschenk bis dahin auf. Als Teil des (dort ohnehin viel umfangreicheren) Programms gibt es dort nämlich eine einheitliche Geschenke-Übergabe-Zeremonie!",
      editButton: "Liste bearbeiten",
      simonLabel: "Für Simon",
      simonText:
        "Auch wenn das vielleicht nicht der indischen Tradition entspricht: Ich brauche keine Haushaltsgeräte – ich habe schon alle, die ich brauche, und bei meinem berufsbedingten nächsten Umzug passt der Stecker dann ohnehin nicht mehr. Noch mehr Kleidung brauche ich auch nicht, meine drei Kleiderschränke sind jetzt schon voll. Viel lieber freue ich mich über <em>ein Erlebnis, einen Ausflug oder etwas Selbstgemachtes</em>. Und am wichtigsten ist mir sowieso der Überraschungseffekt – also gerne kreativ sein!",
      shreetamaLabel: "Für Shreetama",
      shreetamaText:
        "Wir nehmen alle Geschenke an, die ihr <em>mit Liebe vorbereitet</em> habt!",
      indianLabel: "Für die indische Hochzeit",
      indianText:
        "Wer zur indischen Hochzeit kommt, hebt sein Geschenk bitte bis dahin auf. Als Teil des dort ohnehin viel umfangreicheren Programms gibt es nämlich eine eigene, gemeinsame Geschenke-Übergabe-Zeremonie.",
      tableTitle: "Geschenke",
      tableSub: "Falls ihr dennoch etwas schenken möchtet: Hier ist eine Liste, aus der ihr etwas auswählen könnt. Tragt bitte euren Namen neben das Geschenk ein, das ihr verschenken möchtet. Ihr könnt die Liste über den Button unten bearbeiten.",
      headers: ["Geschenk", "Wer gibt das Geschenk?"],
      rows: [
        ["x", ""],
        ["y", ""],
        ["z", ""],
        ["m", ""],
        ["n", ""],
      ],
    },
    rsvp: {
      kicker: "Rückmeldung",
      title: "Seid ihr dabei?",
      intro:
        "Wir würden uns riesig freuen, mit euch zu feiern. Hinterlasst uns hier einfach eine kurze Rückmeldung, ob ihr dabei seid.",
      badge: "Jetzt verfügbar",
      cardTitle: "RSVP-Formular",
      cardText:
        "Tragt hier ein, ob ihr kommen könnt – so können wir uns rechtzeitig vorbereiten.",
      stepsLabel: "Bis dahin gilt",
      steps: [
        "Save the Date vormerken: 5. Juni 2027 in Pfronten & Hohenschwangau.",
        "Unterkunft frühzeitig buchen – vor allem in Hohenschwangau.",
        "Fragen? Schreibt Simon oder Shreetama einfach direkt an.",
      ],
      formTitle: "RSVP-Formular",
      formIntro: "Tragt hier ein, ob ihr kommen könnt – so wissen wir rechtzeitig, wer dabei ist.",
      formCta: "Formular öffnen",
    },
    indian: {
      kicker: "27. Februar 2028 · Kalkutta",
      title: "Indische Hochzeit",
      lead: "Die Planung hat gerade erst begonnen – ein paar Dinge können wir euch aber schon jetzt verraten.",
      imageAlt:
        "Howrah Bridge in Kalkutta im goldenen Morgenlicht mit orangefarbenen Blumengirlanden im Vordergrund",
      imageCaption: "Kalkutta · Westbengalen",
      facts: [
        { label: "Datum", value: "27. Februar 2028" },
        { label: "Ort", value: "Großraum Kalkutta" },
        { label: "Status", value: "In Planung" },
      ],
      p1: "So viel können wir schon jetzt sagen: Die Hochzeit wird am <strong>27.02.2028</strong> im Großraum von Shreetamas Heimatstadt Kalkutta stattfinden.",
      aside:
        "Da die indische Hochzeit natürlich an einem von einem Priester – fragt uns bitte nicht, wie, vermutlich hat das was mit Astronomie zu tun – berechneten günstigen Tag zu einer günstigen Uhrzeit stattfinden muss, ist das leider kein „schön gelegener“ Samstag. Aber wer aus Europa anreist, muss sich ja ohnehin ein paar Tage Urlaub nehmen.",
      whyTitle: "Warum ihr unbedingt kommen müsst?",
      whyText:
        "Weil die indische Hochzeit mit ihrer Dimension die deutsche in den Schatten stellen wird: mehr Gäste, mehr Programmpunkte, mehr Farbenfreude – einfach mehr von allem! Man muss eine indische Hochzeit einfach mal gesehen haben! Vielleicht ist das ja auch eine gute Gelegenheit, mal ein etwas weiter entferntes Urlaubsland zu erkunden, in das man sonst vielleicht nicht gereist wäre? Simon schwärmt euch auf Nachfrage gerne von Indien vor!",
      constructionBadge: "In Vorbereitung",
      constructionTitle: "Weitere Infos folgen",
      constructionText:
        "Programm, Unterkünfte und Anreise geben wir rechtzeitig bekannt. Schaut bald wieder vorbei – wir freuen uns sehr auf euch!",
      constructionList: [
        { label: "Datum & Ort", status: "Steht fest" },
        { label: "Programm", status: "In Planung" },
        { label: "Unterkünfte", status: "Folgt" },
        { label: "Anreise", status: "Folgt" },
      ],
      constructionFoot: "Bis dahin: Save the Date!",
    },
    footer: {
      headline: "Wir freuen uns auf euch.",
      contactLabel: "Kontaktdaten",
      contact:
        "Bei jeglichen Fragen, Anmerkungen oder sonstigen Anliegen könnt ihr euch natürlich jederzeit an uns wenden, am besten per WhatsApp:\n\n" +
        'Shreetama Mandal, <a href="https://wa.me/4916097523204">+49 160 97523204</a><br>' +
        'Simon Kleinpaß, <a href="https://wa.me/491627485432">+49 162 7485432</a> (auch Signal)<br>' +
        'Sabine Kleinpaß (Simons Mama), <a href="https://wa.me/491782763475">+49 178 2763475</a>',
      note: "Mit Liebe vorbereitet",
      top: "Nach oben",
    },
  },

  /* =======================================================
     ENGLISH
     ======================================================= */
  en: {
    meta: {
      title: "Shreetama & Simon · Wedding",
      description:
        "We are getting married! All the details about the German and Indian weddings of Shreetama and Simon.",
    },
    brandAria: "Simon and Shreetama – back to top",
    langAria: "Choose language",
    common: {
      soon: "Coming soon",
      newTab: "(opens in a new tab)",
    },
    hero: {
      eyebrow: "We are getting married",
      lead: "Shreetama and Simon are getting married. Two cultures, one day full of love – we are so happy to celebrate this journey with you.",
      dateLabel: "Save the Date",
      date: "5 June 2027",
      placeLabel: "Where",
      place: "Pfronten & Hohenschwangau",
      cta: "See the plan",
      cta2: "Explore more",
      imageAlt: "Quiet Lake Alpsee with Hohenschwangau Castle in the morning light",
      imageCaption: "Hohenschwangau · Allgäu",
      stamp: "Allgäu",
    },
    switch: {
      kicker: "Our celebrations",
      label: "Which celebration would you like to explore?",
      aria: "Choose a wedding",
      german: "German Wedding",
      germanSub: "5 June 2027 · Pfronten & Hohenschwangau",
      indian: "Indian Wedding",
      indianSub: "27 February 2028 · Kolkata",
    },
    tabs: {
      aria: "Sections of the German wedding",
      plan: "Plan",
      arrival: "Getting there",
      stays: "Accomodation",
      gifts: "Wish list",
      rsvp: "Form",
    },
    plan: {
      kicker: "5 June 2027 · Pfronten & Hohenschwangau",
      title: "Our day with you",
        intro:
          "From the first get-together at the Auferstehungskirche to dinner at the AMERON Neuschwanstein Alpsee Resort &amp; Spa in Hohenschwangau: here is every stop of our wedding day. Tap an item to learn more.",
      items: [
        {
          id: "meet",
          time: "11:00",
          title: "Meeting point",
          subtitle: "Auferstehungskirche Pfronten",
          body: `
            <p>We will meet from <strong>11:00</strong> at the Auferstehungskirche (Resurrection Church) in Pfronten.</p>
            <div class="address-card">
              <span class="card-label">Address</span>
              <span>Auferstehungskirche</span>
              <span>Rudolf-Wetzer-Straße 7</span>
              <span>87459 Pfronten</span>
            </div>
            <ul class="fact-list">
              <li>Drinks and a small snack will be available for you.</li>
              <li>Toilets are available on site.</li>
              <li>You can park at the church, at Leonhardsplatz or at Grundschule Pfronten.</li>
            </ul>
            <p class="goto-arrival">How to get here: <a class="inline-link" data-goto-tab="arrival">Getting there →</a></p>
            ${mapEmbed("Auferstehungskirche Pfronten Rudolf-Wetzer-Straße 7")}
          <div class="map-caption">Auferstehungskirche · Pfronten</div>`,
        },
        {
          id: "ceremony",
          time: "12:00",
          title: "Wedding Ceremony",
          subtitle: "St. Leonhard's Church",
          body: `
            <p>At <strong>12:00</strong> we will celebrate our wedding ceremony at St. Leonhard's Church. It is only a 5-minute walk away.</p>
            ${mapEmbed("Katholische Leonhardskirche Pfronten")}
          <div class="map-caption">St. Leonhard's Church · Pfronten</div>`,
        },
        {
          id: "transfer",
          time: "Afterwards",
          title: "Drive to the AMERON",
          subtitle: "Ameron Hotel Hohenschwangau",
          body: `
            <p>After the ceremony, we will all drive to the <strong>AMERON Neuschwanstein Alpsee Resort &amp; Spa</strong> in Hohenschwangau, where we will spend the rest of the day with you.</p>
            <div class="note">
              ${ICONS.pin}
              <div><strong>Parking at the AMERON</strong>Parking directly at the hotel will not be possible. However, there is plenty of parking nearby, as the castles are close by. More information on parking spaces and fees can be found at <a href="https://www.hohenschwangau.de/besucherinformation/parken-ortsplan" target="_blank" rel="noopener noreferrer">hohenschwangau.de</a>.</div>
            </div>
            ${mapEmbed("AMERON Neuschwanstein Alpsee Resort & Spa Hohenschwangau")}
          <div class="map-caption">AMERON · Hohenschwangau</div>`,
        },
        {
          id: "coffee",
          time: "14:00",
          title: "Coffee & Cake",
          subtitle: "Ameron Hotel Hohenschwangau",
          body: `
            <p>From <strong>14:00</strong>, coffee and cake will be served at the AMERON. Time to arrive, raise a glass and take a breath.</p>`,

        },
        {
          id: "castles",
          time: "16:00",
          title: "Castle tours – optional",
          subtitle: "Hohenschwangau or Neuschwanstein",
          body: `
            <p>If you like, you can join a guided castle tour at Hohenschwangau or Neuschwanstein at roughly <strong>16:00</strong>.</p>
            <p class="tour-warning">Since the castle administration has not yet set the opening hours and prices for 2027, we cannot yet guarantee that we will actually be able to go on a tour or when it will start.</p>
            <p>A relaxed alternative: a beautiful walk around the Alpsee, with views of the castles from afar.</p>
            ${mapEmbed("Hohenschwangau Schloss & Alpsee")}
            ${mapEmbed("Neuschwanstein Schloss")}
          <div class="map-caption">Hohenschwangau / Neuschwanstein · Alpsee</div>`,
        },
        {
          id: "dinner",
          time: "18:00",
          title: "Dinner & Evening Programme",
          subtitle: "Ameron Hotel Hohenschwangau",
          body: `
            <p>From <strong>18:00</strong> we invite you to dinner and an evening programme at the hotel. We are looking forward to a long, joyful evening with you!</p>
`,
        },
      ],
      arrival: {
        kicker: "Getting there",
        title: "How to get here",
        subtitle: "By plane, train or car to Pfronten",
        triggerHint: "Tap to see the options",
        intro:
          "Whether you fly, take the train or drive yourself – here is how to get to Pfronten:",
        colMode: "Transport",
        colHow: "How?",
        rows: [
          {
            mode: "Plane",
            how: "Land at Munich Airport (MUC). Take the S1 or S8 to München Hbf or München-Pasing and travel first to Kempten (Allgäu). From there, take the train to Pfronten-Ried; it is then a 15-minute walk.",
          },
          {
            mode: "Train",
            how: "First travel to Kempten (Allgäu), then take the train to Pfronten-Ried. From the station it is a 15-minute walk. Use the DB Navigator app (Deutsche Bahn) or your phone's native navigation app to plan the route and purchase tickets.",
            link: LINKS.db,
            linkLabel: "DB website",
          },
          {
            mode: "Car",
            how: "Drive to the Auferstehungskirche: Rudolf-Wetzer-Straße 7, 87459 Pfronten. Parking is available at the church, at Leonhardsplatz or at Grundschule Pfronten.",
            link: LINKS.churchRoute,
            linkLabel: "Plan route",
          },
        ],
      },
    },
    stays: {
      kicker: "Where to stay",
      title: "A place to rest",
      intro:
         "We have thought about where you can stay so that you are well looked after – from the hotel right at our celebration to alternatives nearby. Sabine Kleinpass (<a href=\"https://wa.me/491782763475\">+49 178 2763475</a>) has already reserved double rooms in Hohenschwangau; for families, bigger rooms are reserved in Füssen. Please get in touch with her for final booking and further information.",
      featured: {
        badge: "Our tip",
        name: "AMERON Neuschwanstein Alpsee Resort & Spa",
        location: "Our venue · Hohenschwangau",
        text: "The hotel where our wedding celebration takes place offers special rates for our wedding guests:",
         rates: [
           { price: "330 €", label: "per room & night, single occupancy" },
           { price: "360 €", label: "per room & night, double occupancy" },
         ],
         rateNote: "(compared with the current lowest price we could find online: 444 €)",
         cta: "View on Google Maps",
        link: LINKS.ameron,
      },
      moreTitle: "Places to stay nearby",
      moreIntro:
        "We realise that AMERON may be a bit too expensive for many of you. Don't worry, there are alternatives:",
      bookedTitle: "Already booked by Sabine",
      bookedKicker: "Reserved for you",
      bookedIntro: "Sabine, Simon's mum, has already booked a few nearby places to stay, as they fill up quickly during the high season. Please contact her so she can add your names to the bookings. You can reach her on WhatsApp at <a href=\"https://wa.me/491782763475\">+49 178 2763475</a>.",
      bookedWarning: "Please note that we may not have enough rooms reserved for everyone. If you can find accommodation somewhere else nearby, please use or book it. Thank you!",
      alternativesKicker: "More ideas",
      alternativesTitle: "Other possible places to stay",
      alternativesIntro: "Other hotels and accommodation options that may still be available:",
      options: [
        {
          name: "Hotel Garni Schlossblick",
          link: LINKS.schlossblick,
          tag: "Hohenschwangau",
          text: "Already booked by Sabine. Please contact her for booking information.",
          linkLabel: "View on Google Maps",
          booked: true,
        },
        {
          name: "Hotel Alpenstuben",
          tag: "Hohenschwangau",
          text: "Already booked by Sabine. Please contact her for booking information.",
          linkLabel: "View on Google Maps",
          booked: true,
          link: LINKS.alpenstuben,
          linkLabel: "View on Google Maps",
        },
        {
          name: "Schlossrestaurant Neuschwanstein",
          link: LINKS.schlossrestaurant,
          tag: "Hohenschwangau",
          text: "Already booked by Sabine. Please contact her for booking information.",
          linkLabel: "View on Google Maps",
          booked: true,
        },
        {
          name: "Romantik-Pension Albrecht",
          link: LINKS.pensionAlbrecht,
          tag: "Hohenschwangau",
          text: "Already booked by Sabine. Please contact her for booking information.",
          linkLabel: "View on Google Maps",
          booked: true,
        },
        {
          name: "Schlosskrone Füssen",
          link: LINKS.schlosskrone,
          tag: "Füssen",
          text: "Already booked by Sabine. Please contact her for booking information.",
          linkLabel: "View on Google Maps",
          booked: true,
        },
        {
          name: "Hotel Sonne",
          tag: "Füssen",
          text: "A good choice if you are happy to drive a little in the evening. There are also many good options in other parts of Schwangau and the surrounding area.",
          link: LINKS.hotelSonne,
          linkLabel: "View on Google Maps",
        },
        {
          name: "Holiday apartments",
          tag: "For longer stays",
          text: "There are a few holiday apartments nearby as well. They are usually not available for just one night – but perhaps you would like to use the opportunity for a few days' holiday in the area?",
        },
        {
          name: "Pfronten",
          tag: "About 30 minutes by car",
          text: "Pfronten is Simon's hometown. If you find an affordable place to stay here and do not have a car, you may be able to get a lift with some of our friends. We cannot promise it yet, though.",
        },
        {
          name: "Kempten",
          tag: "About 40 minutes by car",
          text: "Kempten is where Shreetama lives. If you find an affordable place to stay here and do not have a car, you may be able to get a lift with some of our friends. We cannot promise it yet, though. A few places to check: <a href=\"https://maps.app.goo.gl/CwfEb63zuSgYHXEFA?g_st=iw\" target=\"_blank\" rel=\"noopener\">Allgäu ART Hotel</a>, <a href=\"https://maps.app.goo.gl/xJ9sFixkF1XHyGYi7?g_st=iw\" target=\"_blank\" rel=\"noopener\">JUFA Family Resort Kempten</a>, <a href=\"https://maps.app.goo.gl/BPodFPGN9qU8z3QSA?g_st=iw\" target=\"_blank\" rel=\"noopener\">Hotel Restaurant Waldhorn</a>, <a href=\"https://maps.app.goo.gl/dELHnTtvX1xhcjhB9?g_st=iw\" target=\"_blank\" rel=\"noopener\">B&B HOTEL Kempten</a>.",
        },
      ],
      tipLabel: "Our advice",
      tip: "Book as early as possible – especially in Hohenschwangau, there will certainly not be enough rooms for everyone. If you do not want to drive in the evening, Hohenschwangau itself is the best place to stay: several hotels there are within walking distance of our venue.",
      support:
        "Do you need help with booking? Just let us know. Otherwise, TripAdvisor, Booking.com, Google Maps – or your favourite travel agency – will be happy to help.",
    },
    gifts: {
      kicker: "Gifts",
      title: "Your presence is enough",
      intro:
        "You are already paying for your journey and the not exactly cheap accommodation, and you are giving us your valuable time – there really is no need for a gift! We are already so happy that you are coming. And even happier if you can come to the Indian wedding too.",
      giftPrompt: "...If you really do want to give a gift, you will find a list of wishes and gift ideas below. You can either choose a gift from this list or add your own ideas!",
      simonPreferences:
        "Although it may not fit Indian tradition, I don't need household appliances (I already have everything I need, and at the next move required by my job, the plug won't fit anyway) or more clothes (my three wardrobes are already full). I'd much rather have an experience, an outing, or something handmade. The most important thing about gifts to me is the element of surprise, so feel free to be creative!",
      indianGiftNote:
        "If you are coming to the Indian wedding, please save your gift for then. As part of the (much more extensive) programme there, there will be a single, coordinated gift-giving ceremony!",
      prefsTitle: "If you would still like to give a gift",
      editButton: "Edit list",
      simonLabel: "For Simon",
      simonText:
        "Even if this may not match Indian tradition: I do not need any kitchen appliances – I already have everything I need, and at my next work-related move the plugs will not fit anyway. I do not need any more clothes either; my three wardrobes are full already. I would much rather receive <em>an experience, a trip or something handmade</em>. And most importantly, I love the surprise – so feel free to be creative!",
      shreetamaLabel: "For Shreetama",
      shreetamaText:
        "We happily accept any gift you have <em>prepared with love</em>!",
      indianLabel: "For the Indian wedding",
      indianText:
        "If you are coming to the Indian wedding, please keep your gift until then. As part of the programme there – which is much bigger anyway – there is a joint gift-giving ceremony.",
      tableTitle: "Gifts",
      tableSub: "If you would still like to give a gift: here is a list you can choose from. Please write your name next to the gift you would like to give. You can edit the list using the button below.",
      headers: ["Gift", "Who will give the gift?"],
      rows: [
        ["x", ""],
        ["y", ""],
        ["z", ""],
        ["m", ""],
        ["n", ""],
      ],
    },
    rsvp: {
      kicker: "RSVP",
      title: "Will you be there?",
      intro:
        "We would love to celebrate with you. Please let us know here whether you can join us.",
      badge: "Available now",
      cardTitle: "RSVP Form",
      cardText:
        "Enter your response here – so we can plan ahead and know who's coming.",
      stepsLabel: "In the meantime",
      steps: [
        "Save the date: 5 June 2027 in Pfronten & Hohenschwangau.",
        "Book your accommodation early – especially in Hohenschwangau.",
        "Questions? Just write to Simon or Shreetama directly.",
      ],
      formTitle: "RSVP Form",
      formIntro: "Enter your response here – so we know in time who can come.",
      formCta: "Open form",
    },
    indian: {
      kicker: "27 February 2028 · Kolkata",
      title: "Indian Wedding",
      lead: "Planning has only just begun – but there are a few things we can already tell you.",
      imageAlt:
        "Howrah Bridge in Kolkata in golden morning light with orange flower garlands in the foreground",
      imageCaption: "Kolkata · West Bengal",
      facts: [
        { label: "Date", value: "27 February 2028" },
        { label: "Place", value: "Greater Kolkata" },
        { label: "Status", value: "In planning" },
      ],
      p1: "This much we can already tell you: the wedding will take place on <strong>27 February 2028</strong> in the greater area of Shreetama's hometown Kolkata.",
      aside:
        "Of course, an Indian wedding has to take place on an auspicious day at an auspicious time calculated by a priest – please do not ask us how, probably something to do with astronomy – so unfortunately it is not a “convenient” Saturday. But if you are travelling from Europe, you will need to take a few days off anyway.",
      whyTitle: "Why you absolutely have to come?",
      whyText:
        "Because the Indian wedding will outshine the German one in every way: more guests, more events, more colours – simply more of everything! You just have to see an Indian wedding once! Maybe it is also a good opportunity to explore a more distant holiday destination that you might otherwise never have visited? Simon will happily rave about India to you on request!",
      constructionBadge: "In preparation",
      constructionTitle: "More details to follow",
      constructionText:
        "We will announce the programme, accommodation and travel details in time. Check back soon – we are very much looking forward to seeing you!",
      constructionList: [
        { label: "Date & place", status: "Confirmed" },
        { label: "Programme", status: "In planning" },
        { label: "Accommodation", status: "To follow" },
        { label: "Travel", status: "To follow" },
      ],
      constructionFoot: "Until then: save the date!",
    },
    footer: {
      headline: "We look forward to seeing you.",
      contactLabel: "Contact details",
      contact:
        "For any questions, comments or other enquiries, please feel free to reach out to us at any time, preferably via WhatsApp:\n\n" +
        'Shreetama Mandal, <a href="https://wa.me/4916097523204">+49 160 97523204</a><br>' +
        'Simon Kleinpaß, <a href="https://wa.me/491627485432">+49 162 7485432</a> (also Signal)<br>' +
        "Sabine Kleinpaß (Simon's mum), <a href=\"https://wa.me/491782763475\">+49 178 2763475</a>",
      note: "Made with love",
      top: "Back to top",
    },
  },
};

/* ---------- State ---------- */

const state = {
  lang: "de",
  wedding: "german",
  tab: "plan",
  open: new Set([]),
};

const root = document.documentElement;
const germanPanel = document.getElementById("germanPanel");
const indianPanel = document.getElementById("indianPanel");
const germanContent = document.getElementById("germanContent");
const metaDescription = document.querySelector('meta[name="description"]');
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- Helpers ---------- */

function lookup(dict, path) {
  return path.split(".").reduce((value, key) => (value == null ? undefined : value[key]), dict);
}

function externalAttrs() {
  return 'target="_blank" rel="noopener noreferrer"';
}

function newTabLabel(d) {
  return `<span class="sr-only"> ${d.common.newTab}</span>`;
}

function accordionTrigger({ id, title, subtitle, open, extraClass }) {
  return `
    <button type="button" class="accordion-trigger${extraClass ? " " + extraClass : ""}" id="trigger-${id}" data-accordion="${id}" aria-expanded="${open}" aria-controls="panel-${id}">
      <span class="trigger-text">
        <span class="${extraClass === "trigger-card" ? "accordion-title" : "plan-title"}">${title}</span>
        <span class="${extraClass === "trigger-card" ? "accordion-sub" : "plan-sub"}">${subtitle}</span>
      </span>
      <span class="trigger-icon">${ICONS.chevron}</span>
    </button>`;
}

function accordionPanel(id, open, body) {
  return `
    <div class="accordion-panel" id="panel-${id}" role="region" aria-labelledby="trigger-${id}"${open ? "" : " inert"}>
      <div class="accordion-inner">
        <div class="accordion-body">${body}</div>
      </div>
    </div>`;
}

function sectionHead(kicker, title, lead, icon) {
  const iconHtml = icon ? `<span class="kicker-icon">${ICONS[icon]}</span>` : "";
  return `
    <header class="section-head">
      <span class="section-kicker">${iconHtml}${kicker}</span>
      <h2>${title}</h2>
      <p class="lead">${lead}</p>
    </header>`;
}

/* ---------- Tab renderers ---------- */

function renderPlan(d) {
  const p = d.plan;

  const items = p.items
    .map((item) => {
      const open = state.open.has(item.id);
      return `
        <article class="plan-item${open ? " is-open" : ""}">
          <div class="plan-time${item.time.length > 6 ? " is-long" : ""}">${item.time}</div>
          <div class="plan-marker" aria-hidden="true"><span class="plan-dot"></span></div>
          <div class="plan-card">
            ${accordionTrigger({ id: item.id, title: item.title, subtitle: item.subtitle, open })}
            ${accordionPanel(item.id, open, item.body)}
          </div>
        </article>`;
    })
    .join("");

  return `
    <div class="tab-panel">
      ${sectionHead(p.kicker, p.title, p.intro, "calendar")}
      <div class="timeline">${items}</div>
    </div>`;
}

function renderArrival(d) {
  const a = d.plan.arrival;
  const rows = a.rows
    .map((row) => {
      const link = row.link
        ? `<a class="inline-link cell-link" href="${row.link}" ${externalAttrs()}>${row.linkLabel}${ICONS.external}${newTabLabel(d)}</a>`
        : "";
      return `
        <tr>
          <td data-label="${a.colMode}"><span class="mode">${row.mode}</span></td>
          <td data-label="${a.colHow}">${row.how}${link}</td>
        </tr>`;
    })
    .join("");

  return `
    <div class="tab-panel">
      ${sectionHead(a.kicker, a.title, a.subtitle, "pin")}
      <div class="arrival-block">
        <p>${a.intro}</p>
        <table class="travel-table">
          <thead>
            <tr><th scope="col">${a.colMode}</th><th scope="col">${a.colHow}</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>`;
}

function renderStays(d) {
  const s = d.stays;
  const f = s.featured;

  const rates = f.rates
    .map(
      (rate) => `
        <div class="rate-row">
          <span class="rate-price">${rate.price}</span>
          <span class="rate-label">${rate.label}</span>
        </div>`
    )
    .join("") + (f.rateNote ? `<p class="rate-compare">${f.rateNote}</p>` : "");

  const renderOptions = (options) => options
    .map((option) => {
      const link = option.link
        ? `<a class="inline-link" href="${option.link}" ${externalAttrs()}>${option.linkLabel}${ICONS.external}${newTabLabel(d)}</a>`
        : "";
      return `
        <article class="stay-card">
          ${option.tag ? `<div class="stay-card-top"><span class="stay-tag">${option.tag}</span></div>` : ""}
          <h4 class="stay-name">${option.name}</h4>
          <p class="stay-text">${option.text}</p>
          ${link}
        </article>`;
    })
    .join("");
  const bookedOptions = s.options.filter((option) => option.booked);
  const alternativeOptions = s.options.filter((option) => !option.booked);

  return `
    <div class="tab-panel">
      ${sectionHead(s.kicker, s.title, s.intro, "home")}

      <section class="featured-stay" aria-label="${f.name}">
        <div class="featured-copy">
          <span class="badge-soon">${f.badge}</span>
          <h3>${f.name}</h3>
          <p class="featured-location">${f.location}</p>
          <p>${f.text}</p>
          <a class="btn btn-light" href="${f.link}" ${externalAttrs()}>${f.cta}${ICONS.external}${newTabLabel(d)}</a>
        </div>
        <div class="featured-rates">
          ${rates}
        </div>
      </section>

      <section class="stay-more">
        <div class="stay-more-head">
          <h3>${s.moreTitle}</h3>
          <p>${s.moreIntro}</p>
        </div>
        <section class="stay-group stay-group-booked" aria-labelledby="stay-booked-heading">
          <div class="stay-group-head">
            <span class="stay-group-kicker">${s.bookedKicker}</span>
            <h4 id="stay-booked-heading">${s.bookedTitle}</h4>
            <p>${s.bookedIntro}</p>
            <p class="stay-booked-warning">${s.bookedWarning}</p>
          </div>
          <div class="stay-grid">${renderOptions(bookedOptions)}</div>
        </section>
        <section class="stay-group stay-group-alternatives" aria-labelledby="stay-alternatives-heading">
          <div class="stay-group-head">
            <span class="stay-group-kicker">${s.alternativesKicker}</span>
            <h4 id="stay-alternatives-heading">${s.alternativesTitle}</h4>
            <p>${s.alternativesIntro}</p>
          </div>
          <div class="stay-grid">${renderOptions(alternativeOptions)}</div>
        </section>
        <p class="support-line">${s.support}</p>
      </section>
    </div>`;
}

function renderGifts(d) {
  const g = d.gifts;
  const SHEET_EMBED = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQxlhQJLjgwJ-alj6A-3FkkcHso_luf96U_WAjNcmk6cJyt4jKwPYh5TeaX0FmU_OQlB3GtaZqP3SeQ/pubhtml?gid=0&single=true&widget=true&headers=false&chrome=false&t=" + Date.now();

  return `
    <div class="tab-panel">
      <header class="section-head">
        <span class="section-kicker"><span class="kicker-icon">${ICONS.gift}</span>${g.kicker}</span>
        <h2>${g.title}</h2>
      </header>
      <p class="gift-intro">${g.intro}</p>
      <p class="gift-intro">${g.giftPrompt}</p>
      <p class="gift-indian-note">${g.indianGiftNote}</p>
      <blockquote class="gift-preferences"><p><strong>${d === I18N.de ? "Simons Präferenzen:" : "Simon's preferences:"}</strong> ${g.simonPreferences}</p></blockquote>

      <section class="gift-table-section">
        <p class="sheet-link"><a href="${LINKS.giftSheet}" ${externalAttrs()}>${g.editButton}${newTabLabel(d)}</a></p>
        <div class="sheet-embed">
          <iframe class="gift-sheet" src="${SHEET_EMBED}" title="Wishlist" loading="lazy"></iframe>
        </div>
      </section>
    </div>`;
}

function renderRsvp(d) {
  const r = d.rsvp;

  const steps = r.steps.map((step) => `<li>${step}</li>`).join("");

  return `
    <div class="tab-panel">
      ${sectionHead(r.kicker, r.title, r.intro, "mail")}

      <section class="tally-section">
        <h3 class="gift-prefs-title">${r.formTitle}</h3>
        <p class="tally-intro">${r.formIntro}</p>
        ${tallyEmbed()}
        <button type="button" class="btn btn-primary tally-submit" data-tally-submit>${r.formCta}</button>
      </section>
    </div>`;
}

const TAB_RENDERERS = {
  plan: renderPlan,
  arrival: renderArrival,
  stays: renderStays,
  gifts: renderGifts,
  rsvp: renderRsvp,
};

/* ---------- Indian panel ---------- */

function renderIndian() {
  const d = I18N[state.lang];
  const i = d.indian;

  const facts = i.facts
    .map((fact) => `<div><dt>${fact.label}</dt><dd>${fact.value}</dd></div>`)
    .join("");

  const constructionList = i.constructionList
    .map(
      (item) =>
        `<li><span>${item.label}</span><em>${item.status}</em></li>`
    )
    .join("");

  indianPanel.innerHTML = `
    <div class="indian-top">
      <div class="indian-copy">
        <span class="section-kicker">${i.kicker}</span>
        <h2>${i.title}</h2>
        <p class="indian-lead">${i.lead}</p>
        <dl class="indian-facts">${facts}</dl>
      </div>
    </div>
    <div class="indian-body">
      <div class="indian-prose">
        <p>${i.p1}</p>
        <p>${i.aside}</p>
        <div class="indian-why">
          <h3>${i.whyTitle}</h3>
          <p>${i.whyText}</p>
        </div>
      </div>
      <aside class="construction-card" aria-label="${i.constructionBadge}">
        <span class="construction-badge">${i.constructionBadge}</span>
        <h3>${i.constructionTitle}</h3>
        <p>${i.constructionText}</p>
        <ul class="construction-list">${constructionList}</ul>
        <p class="construction-foot">${i.constructionFoot}</p>
      </aside>
    </div>`;
}

/* ---------- UI state ---------- */

function applyStatic() {
  const d = I18N[state.lang];

  root.lang = state.lang;
  document.title = d.meta.title;
  if (metaDescription) metaDescription.setAttribute("content", d.meta.description);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = lookup(d, el.dataset.i18n);
    if (typeof value === "string") {
      if (el.dataset.i18n === "footer.contact") el.innerHTML = value.split("\n\n").map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`).join("");
      else el.textContent = value;
    }
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const value = lookup(d, el.dataset.i18nAlt);
    if (typeof value === "string") el.setAttribute("alt", value);
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const value = lookup(d, el.dataset.i18nAria);
    if (typeof value === "string") el.setAttribute("aria-label", value);
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === state.lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function updateWeddingUI() {
  document.querySelectorAll(".wedding-card[data-wedding]").forEach((btn) => {
    const active = btn.dataset.wedding === state.wedding;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
    btn.tabIndex = active ? 0 : -1;
  });

  germanPanel.hidden = state.wedding !== "german";
  indianPanel.hidden = state.wedding !== "indian";
  document.body.dataset.activeWedding = state.wedding;
  const heroImg = document.querySelector(".hero-visual img");
  if (heroImg) heroImg.src = state.wedding === "indian" ? "assets/hero-indian.jpg" : "assets/hero-german.jpg";
  const dateEl = document.querySelector(".hero-meta dd[data-i18n='hero.date']");
  const placeEl = document.querySelector(".hero-meta dd[data-i18n='hero.place']");
  const stampDay = document.querySelector(".stamp-day");
  const stampMonth = document.querySelector(".stamp-month");
  const stampYear = document.querySelector(".stamp-year");
  const stampLabel = document.querySelector(".stamp-label[data-i18n='hero.stamp']");
  const figCaption = document.querySelector("figcaption[data-i18n='hero.imageCaption']");
  if (state.wedding === "indian") {
    if (dateEl) dateEl.textContent = state.lang === "de" ? "27. Februar 2028" : "27 February 2028";
    if (placeEl) placeEl.textContent = "Kalkutta";
    if (stampDay) stampDay.textContent = "27";
    if (stampMonth) stampMonth.textContent = "02";
    if (stampYear) stampYear.textContent = "2028";
    if (stampLabel) stampLabel.textContent = state.lang === "de" ? "Kalkutta" : "Kolkata";
    if (figCaption) figCaption.textContent = state.lang === "de" ? "Kalkutta · Indien" : "Kolkata · India";
  } else {
    if (dateEl) dateEl.textContent = state.lang === "de" ? "5. Juni 2027" : "5 June 2027";
    if (placeEl) placeEl.textContent = "Pfronten & Hohenschwangau";
    if (stampDay) stampDay.textContent = "05";
    if (stampMonth) stampMonth.textContent = "06";
    if (stampYear) stampYear.textContent = "2027";
    if (stampLabel) stampLabel.textContent = "Allgäu";
    if (figCaption) figCaption.textContent = "Hohenschwangau · Allgäu";
  }
}

function updateTabsUI() {
  document.querySelectorAll("[data-tab]").forEach((btn) => {
    const active = btn.dataset.tab === state.tab;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
    btn.tabIndex = active ? 0 : -1;
  });
}

function renderGerman() {
  const d = I18N[state.lang];
  const renderer = TAB_RENDERERS[state.tab] || renderPlan;
  germanContent.innerHTML = renderer(d);
  germanContent.setAttribute("aria-labelledby", `tab-${state.tab}`);
}

function renderAll() {
  applyStatic();
  updateWeddingUI();
  updateTabsUI();
  renderGerman();
  renderIndian();
}

/* ---------- Interactions ---------- */

function scrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({
    behavior: prefersReducedMotion.matches ? "auto" : "smooth",
    block: "start",
  });
}

document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const langBtn = target.closest("[data-lang]");
  if (langBtn) {
    const nextLang = langBtn.dataset.lang;
    if (nextLang && nextLang !== state.lang) {
      state.lang = nextLang;
      renderAll();
    }
    return;
  }

  const weddingBtn = target.closest(".wedding-card[data-wedding]");
  if (weddingBtn) {
    const nextWedding = weddingBtn.dataset.wedding;
    if (nextWedding && nextWedding !== state.wedding) {
      state.wedding = nextWedding;
      updateWeddingUI();
    }
    return;
  }

  const tabBtn = target.closest("[data-tab]");
  if (tabBtn) {
    const nextTab = tabBtn.dataset.tab;
    if (nextTab && nextTab !== state.tab) {
      state.tab = nextTab;
      updateTabsUI();
      renderGerman();
    }
    return;
  }

  const gotoTab = target.closest("[data-goto-tab]");
  if (gotoTab) {
    event.preventDefault();
    const nextTab = gotoTab.dataset.gotoTab;
    if (nextTab && nextTab !== state.tab) {
      state.tab = nextTab;
      updateTabsUI();
      renderGerman();
    }
    scrollToSection("content");
    return;
  }

  const accBtn = target.closest("[data-accordion]");
  if (accBtn) {
    const id = accBtn.dataset.accordion;
    if (!id) return;
    if (state.open.has(id)) state.open.delete(id);
    else state.open.add(id);
    renderGerman();

    const nextBtn = document.querySelector(`[data-accordion="${id}"]`);
    if (nextBtn) nextBtn.focus({ preventScroll: true });
    return;
  }

  const scrollBtn = target.closest("[data-scroll]");
  if (scrollBtn) {
    const destination = scrollBtn.dataset.scroll;
    if (destination === "content") {
      state.wedding = "german";
      state.tab = "plan";
      updateWeddingUI();
      updateTabsUI();
      renderGerman();
    }
    scrollToSection(destination);
  }
});

document.addEventListener("keydown", (event) => {
  const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
  if (!keys.includes(event.key)) return;

  const target = event.target;
  if (!(target instanceof Element)) return;

  const moveInGroup = (selector) => {
    const current = target.closest(selector);
    if (!current) return false;
    const buttons = Array.from(document.querySelectorAll(selector));
    const index = buttons.indexOf(current);
    if (index === -1) return false;

    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % buttons.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + buttons.length) % buttons.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = buttons.length - 1;

    event.preventDefault();
    const next = buttons[nextIndex];
    next.focus();
    next.click();
    return true;
  };

  if (moveInGroup(".wedding-card[data-wedding]")) return;
  moveInGroup("[data-tab]");
});

document.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-tally-submit]");
  if (!btn) return;
  const formUrl = getTallyFormUrl();
  if (formUrl && !formUrl.includes("REPLACE_WITH")) {
    window.open(formUrl, "_blank", "noopener");
  }
});

const header = document.querySelector(".site-header");
const headerWeddingSwitch = document.querySelector(".wedding-switch-header");
const mobileHeader = window.matchMedia("(max-width: 760px)");
function onScroll() {
  if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  if (headerWeddingSwitch) {
    headerWeddingSwitch.classList.toggle("is-folded", mobileHeader.matches || window.scrollY > 8);
  }
}
window.addEventListener("scroll", onScroll, { passive: true });
mobileHeader.addEventListener("change", onScroll);
onScroll();


/* ---------- Hero background slideshow ---------- */
const HERO_IMAGES = [
  "assets/for marriage1.jpg","assets/for marriage2.jpg","assets/for marriage3.jpg","assets/for marriage4.jpg","assets/for marriage5.jpg",
  "assets/for marriage6.jpg","assets/for marriage7.jpg","assets/for marriage8.jpg","assets/for marriage9.jpg","assets/for marriage10.jpg",
  "assets/for marriage11.jpg","assets/for marriage12.jpg","assets/for marriage13.jpg","assets/for marriage14.jpg","assets/for marriage15.jpg",
  "assets/for marriage16.jpg","assets/for marriage17.jpg","assets/for marriage18.jpg","assets/for marriage19.jpg","assets/for marriage20.jpg",
  "assets/for marriage21.jpg","assets/for marriage22.jpg","assets/for marriage23.jpg","assets/for marriage24.jpg","assets/for marriage25.jpg",
];

function initHeroSlideshow() {
  const el = document.getElementById("hero-slideshow");
  if (!el) return;
  HERO_IMAGES.forEach((src, i) => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "";
    if (i === 0) img.classList.add("is-active");
    el.appendChild(img);
  });
  let idx = 0;
  setInterval(() => {
    const imgs = el.querySelectorAll("img");
    imgs[idx].classList.remove("is-active");
    idx = (idx + 1) % imgs.length;
    imgs[idx].classList.add("is-active");
  }, 4000);
}

/* ---------- Start ---------- */

onScroll();
initHeroSlideshow();

// Allows links like index.html?lang=en&tab=rsvp to set the language and open a specific tab.
const urlParams = new URLSearchParams(window.location.search);
const requestedLang = urlParams.get("lang");
if (requestedLang === "de" || requestedLang === "en") {
  state.lang = requestedLang;
}

const requestedTab = urlParams.get("tab");
const requestedTabBtn = requestedTab ? document.querySelector(`[data-tab="${requestedTab}"]`) : null;
if (requestedTabBtn) {
  state.tab = requestedTab;
}

renderAll();

if (requestedTabBtn) {
  requestedTabBtn.closest(".tabs").scrollIntoView({
    behavior: prefersReducedMotion.matches ? "auto" : "smooth",
    block: "start",
  });
}
