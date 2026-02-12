const mongoose = require("mongoose");
const axios = require("axios");
const Listing = require("../../models/listing");

mongoose.connect("mongodb://127.0.0.1:27017/yourDBname");

async function geocodeLocation(location) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(location)}`;
  const res = await axios.get(url, {
    headers: { "User-Agent": "listing-app" },
  });

  if (res.data.length > 0) {
    return {
      lat: parseFloat(res.data[0].lat),
      lon: parseFloat(res.data[0].lon),
    };
  }
  return null;
}

async function fixListings() {
  const listings = await Listing.find({ geometry: { $exists: false } });

  for (let listing of listings) {
    console.log("Fixing:", listing.location);

    const coords = await geocodeLocation(listing.location);
    if (coords) {
      listing.geometry = {
        type: "Point",
        coordinates: [coords.lon, coords.lat],
      };
      await listing.save();
      console.log("✅ Saved:", listing.location);
    } else {
      console.log("❌ Could not geocode:", listing.location);
    }
  }

  mongoose.connection.close();
}

fixListings();
