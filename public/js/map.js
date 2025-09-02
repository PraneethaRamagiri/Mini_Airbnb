// map.js

// Use the coordinates and title passed from show.ejs
const map = L.map("map", {
  center: listingData.coordinates, // [lat, lng]
  zoom: 12,
  zoomControl: true,
  attributionControl: true,
});

// Add OpenStreetMap tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);

// Add marker for the listing
const marker = L.marker(listingData.coordinates).addTo(map);

// Popup shows the listing title
marker.bindPopup(`<b>${listingData.title}</b>`).openPopup();

// Optional: add scale control
L.control.scale().addTo(map);
