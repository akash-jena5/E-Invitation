/**
 * Groom-Side Odia Heritage Wedding Invitation Configuration (Option 2)
 * ---------------------------------------------------------------------
 * Styled in Softened Velvet Red & Antique Wedding Gold.
 * Follows groom-side details from AkashRasmitainvitation.netlify.app.
 */

export const WEDDING_CONFIG = {
  meta: {
    pageTitle: "Akash & Rasmita — ଶୁଭ ବିବାହ | Wedding Invitation",
    description:
      "Akash & Rasmita — Wedding Invitation & Celebrations. Friday, 12 February 2027, Odisha.",
    favicon: "./assets/favicon.svg",
  },

  theme: {
    silk: "#6e2f38",
    parchment: "#59232b",
    emerald: "#7d3640",
    emeraldDeep: "#42181f",
    gold: "#d4af37",
    goldBright: "#f3d58d",
    champagne: "#ead49b",
    saffron: "#e09f3e",
    ink: "#fdf6e7",
    light: "#fff8eb",
  },

  effects: {
    enableOpeningCurtain: true,
    enablePetals: true,
    petalCount: 14,
    enableEmbers: true,
    emberCount: 22,
    enableSparkCursor: true,
    enableHeroParallax: true,
    enableTiltCards: true,
    enableFlowerBlessings: true,
    enableDiyaLanterns: true,
  },

  music: {
    enabled: true,
    src: "./assets/song.mp3",
    volume: 0.45,
    muteLabel: "Mute Music",
    unmuteLabel: "Play Music",
  },

  opening: {
    odiaLabel: "ଶୁଭ ବିବାହ",
    kicker: "Shubha Vivaha · Wedding Invitation",
    coupleNames: "Akash & Rasmita",
    subtitle: "Two souls, one destiny, and a lifetime of love.",
    dateLine: "Friday, 12 February 2027",
    monogram: "A & R",
    tapPrompt: "TAP SEAL TO ENTER INVITATION",
  },

  hero: {
    odiaBlessing: "॥ ଶ୍ରୀ ଗଣେଶାୟ ନମଃ • ଜୟ ଜଗନ୍ନାଥ ॥",
    blessing: "Duburi, Jajpur, Odisha • Baleshwar, Odisha",
    odiaTitle: "ଶୁଭ ବିବାହ",
    kicker: "With the blessing of our families, we invite you to the wedding of",
    partnerOne: "Akash Jena",
    partnerTwo: "Rasmita Sahoo",
    ampersand: "&",
    subtitle:
      "Two souls, one destiny - celebrating love, laughter, and odia traditions.",
    dateDisplay: "Friday, 12 February 2027 · 07:00 PM IST",
    ctaLabel: "Explore Invitation",
    ctaHref: "#invitation",
    blessCtaLabel: "Shower Blessings",
    scrollHint: "Scroll to celebrate",
    backgroundImage: "./assets/images/4.jpg",
    mobileBackgroundImage: "./assets/images/12.jpg",
  },

  couple: {
    odiaKicker: "ବର ଓ କନ୍ୟା",
    kicker: "Cherished Moments",
    heading: "MEET THE BRIDE & GROOM",
    intro:
      "“Guided by love, tradition, and the blessings of our beloved families.”",
    partners: [
      {
        odiaRole: "ବର",
        role: "The Groom",
        name: "Akash Jena",
        image: "./assets/images/3.jpg",
        imagePosition: "50% 22%",
        alt: "Portrait of Akash Jena",
        cardClass: "groom-card",
      },
      {
        odiaRole: "କନ୍ୟା",
        role: "The Bride",
        name: "Rasmita Sahoo",
        image: "./assets/images/2.jpg",
        imagePosition: "50% 22%",
        alt: "Portrait of Rasmita Sahoo",
        cardClass: "bride-card",
      },
    ],
  },

  countdown: {
    odiaKicker: "ଶୁଭ ଲଗ୍ନର ଅପେକ୍ଷା",
    kicker: "AWAITING THE AUSPICIOUS HOUR",
    heading: "COUNTDOWN TO FOREVER",
    // Automatically switches to pastMessage once targetDate has passed (never goes negative)
    targetDate: "2027-02-12T11:00:00+05:30",
    pastMessage: "ଶୁଭ ବିବାହ ସମ୍ପନ୍ନ · Happily Married",
    labels: {
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
    },
  },

  invitation: {
    odiaKicker: "ନିମନ୍ତ୍ରଣ ପତ୍ର",
    kicker: "The Invitation",
    heading: "CORDIALLY INVITING YOU",
    showCrest: true,
    odiaHeader: "ଶ୍ରୀ ଗଣେଶାୟ ନମଃ • ଜୟ ଜଗନ୍ନାଥ",
    mantraLines: [],
    introCopy:
      "With the blessings of Lord Jagannath and our elders, we joyfully invite you to grace the wedding celebrations of",
    firstName: "Akash",
    firstParents: "Son of Niranjan Jena & Bandita Jena",
    withLabel: "With",
    secondName: "Rasmita",
    secondParents: "Daughter of Ajay Sahoo & Lalita Sahoo",
    grandparentsLabel: "With the Blessings of Groom’s Grandparents",
    grandparentsNames: "Smt. Godavari Jena & Late Purushottam Jena",
    dateLine: "On Friday, 12th February 2027 · 07:00 PM IST",
    venueLine: "At Duburi, Jajpur, Odisha",
    closingLine: "Your blessings and presence are the greatest gift we could ask for.",
    pdfUrl: "",
    enablePrintPdf: true,
    printPdfLabel: "Download PDF",
    viewPdfLabel: "View Printed Card",
    downloadPdfLabel: "Download PDF",
    downloadPdfFilename: "Akash-Rasmita-Invitation.pdf",
  },

  celebrations: {
    odiaKicker: "ବିବାହ ଉତ୍ସବ",
    kicker: "Wedding Celebrations",
    heading: "Schedule of Events",
    events: [
      {
        number: "1",
        odiaName: "ହଳଦୀ ଓ ମେହେନ୍ଦୀ",
        title: "Haldi & Mehendi",
        dateTime: "11 Feb 2027 · Thursday · 10:00 AM",
        venue: "Groom's Residence, Fulwar Kasaba, Baleshwar",
        mapUrl: "https://maps.app.goo.gl/osJMUvexWkubVMmm8",
        directionsLabel: "Get Directions",
        icon: "haldi",
      },
      {
        number: "2",
        odiaName: "ଶୁଭ ବିବାହ",
        title: "Wedding Ceremony",
        dateTime: "12 Feb 2027 · Friday · 07:00 PM",
        venue: "Deo Residency, Duburi, Jajpur, Odisha",
        mapUrl:
          "https://maps.app.goo.gl/H1BbaupCf89njzNp7",
        directionsLabel: "Get Directions",
        icon: "wedding",
      },
      {
        number: "3",
        odiaName: "ପ୍ରୀତି ଭୋଜନ",
        title: "Reception",
        dateTime: "14 Feb 2027 · Sunday · 7:30 PM",
        venue: "Sai Garden Mandap, Baleshwar",
        mapUrl: "https://maps.app.goo.gl/q9Hgb8L1Hst196rL6",
        directionsLabel: "Get Directions",
        icon: "reception",
      },
    ],
  },

  album: {
    odiaKicker: "ସ୍ମୃତିର ଝଲକ",
    kicker: "Cherished Moments",
    heading: "OUR STORY IN FRAMES",
    subtitle: "A few favorite memories before we begin our forever.",
    photos: [
      {
        src: "./assets/images/8.jpg",
        alt: "Akash and Rasmita standing in front of a carved Odisha stone temple",
        objectPosition: "50% 42%",
      },
      {
        src: "./assets/images/2.jpg",
        alt: "Portrait of Rasmita in pink handloom attire beside a wall",
        objectPosition: "50% 22%",
      },
      {
        src: "./assets/images/5.jpg",
        alt: "Akash and Rasmita seated on the temple steps",
        objectPosition: "50% 12%",
      },
      {
        src: "./assets/images/6.jpg",
        alt: "Akash and Rasmita leaning together in traditional attire",
        objectPosition: "50% 26%",
      },
      // {
      //   src: "./assets/images/7.jpg",
      //   alt: "Akash and Rasmita smiling before an Odisha stone temple",
      //   objectPosition: "50% 12%",
      // },
      {
        src: "./assets/images/9.jpg",
        alt: "Portrait of Akash by the heritage architecture",
        objectPosition: "50% 28%",
      },
      // {
      //   src: "./assets/images/4.jpg",
      //   alt: "Akash and Rasmita together beside a flower vase in park",
      //   objectPosition: "50% 35%",
      // },
    ],
  },

  venue: {
    odiaKicker: "ଉତ୍ସବ ସ୍ଥଳ",
    kicker: "Getting There",
    heading: "Celebration Venues",
    introScript: "We look forward to celebrating with you in Balasore and Jajpur.",
    venues: [
      {
        id: "haldi",
        tabLabel: "Haldi · 11 Feb",
        badge: "11 Feb · Haldi",
        name: "Fulwar Kasaba",
        address: "Baleshwar, Odisha",
        fullAddress: "Fulwar Kasaba, Baleshwar",
        dateTime: "Thursday, 11 Feb 2027 · 10:00 AM",
        mapTitle: "Fulwar Kasaba",
        mapSubtitle: "BALESHWAR, ODISHA",
        mapUrl: "https://maps.app.goo.gl/osJMUvexWkubVMmm8",
      },
      {
        id: "wedding",
        tabLabel: "Wedding · 12 Feb",
        badge: "12 Feb · Wedding Ceremony",
        name: "Hotel Deo Residency",
        address: "Duburi, Jajpur",
        fullAddress: "Hotel Deo Residency, Duburi, Jajpur, Odisha",
        dateTime: "Friday, 12 Feb 2027 · 07:00 PM",
        mapTitle: "Hotel Deo Residency",
        mapSubtitle: "JAJPUR, ODISHA",
        mapUrl:
          "https://maps.app.goo.gl/H1BbaupCf89njzNp7",
      },
      {
        id: "reception",
        tabLabel: "Reception · 14 Feb",
        badge: "14 Feb · Reception",
        name: "Sai Garden Mandap",
        address: "Baleshwar, Odisha",
        fullAddress: "Sai Garden Mandap, Baleshwar",
        dateTime: "Sunday, 14 Feb 2027 · 7:30 PM",
        mapTitle: "Sai Garden Mandap",
        mapSubtitle: "BALESHWAR, ODISHA",
        mapUrl: "https://maps.app.goo.gl/q9Hgb8L1Hst196rL6",
      },
    ],
    directionsLabel: "Get Directions",
    copyAddressLabel: "Copy Address",
    copiedAddressLabel: "Address Copied",
    calendarButtonLabel: "Add All Events to Calendar",
    calendarFilename: "Akash-and-Rasmita-Wedding.ics",
    calendarEvents: [
      {
        title: "Haldi & Mehendi — Akash & Rasmita",
        start: "2027-02-11T10:00:00+05:30",
        end: "2027-02-11T20:00:00+05:30",
        location: "Fulwar Kasaba, Baleshwar",
        description: "Haldi ceremony for Akash & Rasmita.",
      },
      {
        title: "Wedding Ceremony — Akash & Rasmita",
        start: "2027-02-12T19:00:00+05:30",
        end: "2027-02-12T23:00:00+05:30",
        location: "Hotel Deo Residency, Duburi, Jajpur, Odisha",
        description: "Shubha Vivaha of Akash Jena & Rasmita Sahoo.",
      },
      {
        title: "Reception — Akash & Rasmita",
        start: "2027-02-14T19:30:00+05:30",
        end: "2027-02-14T23:00:00+05:30",
        location: "Sai Garden Mandap, Baleshwar",
        description: "Wedding Reception of Akash Jena & Rasmita Sahoo.",
      },
    ],
  },

  footer: {
    photo: "./assets/images/11.jpg",
    photoAlt: "Akash Jena and Rasmita Sahoo together",
    photoPosition: "50% 12%",
    odiaKicker: "ସସ୍ନେହ ନିମନ୍ତ୍ରଣ",
    kicker: "WITH LOVE & GRATITUDE",
    coupleFullNames: "Akash Jena & Rasmita Sahoo",
    dateDisplay: "Friday, 12 February 2027 · 07:00 PM IST",
    venueDisplay: "Hotel Deo Residency, Duburi, Jajpur · Sai Garden Mandap, Baleshwar",
    compliments: "With the Blessings of Late Purushottam Jena & Smt. Godavari Jena · Niranjan Jena & Bandita Jena",
    rsvpLabel: "For directions, RSVP, or travel assistance:",
    rsvpContacts: [
      {
        name: "Niranjan Jena",
        phone: "6371809943",
        tel: "+916371809943",
      },
      {
        name: "Akash Jena",
        phone: "7978834692",
        tel: "+917978834692",
      },
    ],
    whatsapp: {
      phone: "",
      message:
        "Namaskar! I will gladly attend the wedding celebrations of Akash and Rasmita.",
      label: "RSVP on WhatsApp",
    },
    blessButtonLabel: "Shower Flower Blessings",
    lanternButtonLabel: "Light a Wish Diya",
    blessToastText: "ଶୁଭମସ୍ତୁ · May Akash & Rasmita be blessed forever!",
  },
};