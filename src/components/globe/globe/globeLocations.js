// Add a new place by adding one object to this list.
// lat/lng: find the city on Google Maps, right-click it, and copy the coordinates.
//
// Fields:
//   id            unique text, e.g. "jaipur"
//   name          city name shown in bold
//   label         short text under the name, e.g. "200+ people"
//   lat, lng      coordinates
//   labelPosition optional: "top" (default), "bottom", "left" or "right"
//                 use it when two nearby cities' labels overlap
//   color         optional: pin + text color for this city, e.g. "#f97316"

export const globeLocations = [
  { id: "udaipur", name: "Udaipur", label: "200+ people", lat: 24.5854, lng: 73.7125, labelPosition: "left" },
  { id: "vadodara", name: "Vadodara", label: "150+ people", lat: 22.3072, lng: 73.1812, labelPosition: "bottom" },
  { id: "bengaluru", name: "Bengaluru", label: "80+ people", lat: 12.9716, lng: 77.5946, labelPosition: "right" },
  { id: "delhi", name: "Delhi", label: "120+ people", lat: 28.6139, lng: 77.209 },
];
