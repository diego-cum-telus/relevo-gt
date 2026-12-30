function parsePrice(raw) {
  const n = raw.trim().replace(',', '.');
  return /^\d{1,7}(\.\d{1,2})?$/.test(n) ? Number(n) : 0;
}

function filterListings(listings, savedOnly, saved, zone) {
  return listings.filter(
    (x) => (!savedOnly || saved.includes(x.id)) && (zone === 'Todas' || x.zone === zone),
  );
}

module.exports = { parsePrice, filterListings };
