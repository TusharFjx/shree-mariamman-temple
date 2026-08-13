// ============================================================================
// TEMPLE DATA — single source of truth for the site.
// Edit the values below to update the website. No code changes required.
// Anything marked "PLACEHOLDER" is not yet verified — replace when confirmed.
// ============================================================================

const templeData = {
  templeName: "Shree Mariamman Shitla Mata Kovil",
  location: "Namoli, Nadi, Fiji",
  tagline: "A place of worship, devotion, culture and community.",

  // ---- Founder / temple information --------------------------------------
  founder: "Amith Kumar",
  // established: not supplied — omitted intentionally, do not invent a year
  // Temple Contact / Priest fields removed from display until verified names are supplied.

  // ---- Contact -------------------------------------------------------------
  phone: "+679 809 6538",

  // ---- Facebook --------------------------------------------------------------
  facebookUrl: "https://www.facebook.com/share/1JTA1XUJTW/",

  // ---- Temple visiting hours -------------------------------------------------
  // Only these two verified time slots exist — do not add more without confirmation.
  visitingHours: [
    { day: "Tuesday", time: "6:30 PM", period: "Afternoon Puja" },
    { day: "Friday", time: "9:00 AM", period: "Morning Puja" },
  ],

  // ---- The Strivers Club ------------------------------------------------------
  striversClub: {
    name: "The Strivers Club",
    // No official description supplied yet — replace with verified copy.
    description:
      "A community initiative connected with Shree Mariamman Shitla Mata Kovil. Official description coming soon.",
    facebookUrl: "https://www.facebook.com/share/19Qbkx4SwU/",
    logo: "/images/strivers-club-logo.jpg",
  },

  // ---- Location / Google Maps -------------------------------------------------
  // Verified official Google Maps listing (opens in Get Directions / Facebook-style buttons).
  TEMPLE_GOOGLE_MAPS_URL: "https://maps.app.goo.gl/SWW8ToAas8zdPVUn6",
  // Verified pin resolved from the link above — used for precise "Get Directions" links.
  googleMapsPin: {
    lat: -17.7767024,
    lng: 177.457113,
    placeName: "Namoli Mariamman Shitla Mata Temple",
  },
  // Official Google-generated "Embed a map" iframe src (Share > Embed a map) — the
  // reliable way to embed, since maps.app.goo.gl short links refuse to render in an <iframe>.
  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1899.6657839445086!2d177.45604946488712!3d-17.776107573812066!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6e175ba5972fb6e1%3A0x8317c28b823e755a!2sNamoli%20Mariamman%20Shitla%20Mata%20Temple!5e0!3m2!1sen!2sfj!4v1786629006862!5m2!1sen!2sfj",
  mapAddressQuery: "Shree Mariamman Shitla Mata Kovil, Namoli, Nadi, Fiji",

  // ---- Images (placeholders until real photographs are supplied) -------------
  images: {
    hero: "", // main temple hero photo
    exterior: "/images/temple-exterior.jpg",
    deity: "", // deity photograph
    festival: "", // community / festival photograph
    founder: "/images/amith-kumar.jpg",
  },
};

export default templeData;
