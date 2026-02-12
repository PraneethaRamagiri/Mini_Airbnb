const map = L.map("map").setView(listingData.coordinates, 12);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);

const marker = L.marker(listingData.coordinates).addTo(map);
marker.bindPopup(`<b>${listingData.title}</b>`).openPopup();
