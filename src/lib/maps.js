import templeData from "../data/templeData";

const { TEMPLE_GOOGLE_MAPS_URL, googleMapsPin, googleMapsEmbedUrl, mapAddressQuery } = templeData;

const encodedQuery = encodeURIComponent(mapAddressQuery);

// Link used by "Get Directions" buttons — opens Google Maps (app on mobile, web on desktop).
// Prefers the exact verified pin; falls back to the official share link, then a plain address search.
export const directionsUrl = googleMapsPin
  ? `https://www.google.com/maps/dir/?api=1&destination=${googleMapsPin.lat},${googleMapsPin.lng}`
  : TEMPLE_GOOGLE_MAPS_URL
    ? TEMPLE_GOOGLE_MAPS_URL
    : `https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}`;

// Embed URL for the inline map. Prefers the official Google "Embed a map" iframe src
// (Share > Embed a map) — Google's maps.app.goo.gl short links refuse to render in an <iframe>.
export const mapEmbedUrl = googleMapsEmbedUrl
  ? googleMapsEmbedUrl
  : googleMapsPin
    ? `https://www.google.com/maps?q=${googleMapsPin.lat},${googleMapsPin.lng}&z=17&output=embed`
    : `https://www.google.com/maps?q=${encodedQuery}&output=embed`;

// Link to the official Google Maps listing page (view/share), as opposed to the directions flow.
export const mapsListingUrl = TEMPLE_GOOGLE_MAPS_URL || directionsUrl;

export const isVerifiedPin = Boolean(googleMapsPin || TEMPLE_GOOGLE_MAPS_URL);
