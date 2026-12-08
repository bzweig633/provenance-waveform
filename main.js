window.onerror = function (msg, src, line) {
  var box = document.getElementById("errBox");
  if (box) { box.style.display = "block"; box.textContent = "Error: " + msg + " (line " + line + ")"; }
  return false;
};

(function () {
  try {

    var ARTWORKS = [
      {
        // Art Institute of Chicago 1933.1158 - provenance per the AIC record
        id: "monet_normandy", title: "Arrival of the Normandy Train, Gare Saint-Lazare", artist: "Claude Monet", when: "1877",
        events: [
          { date: 1877,     precision: 4, owner: "Claude Monet",                                  place: "Paris",       note: "Painted at the Gare Saint-Lazare in early 1877." },
          { date: 1877.25,  precision: 5, owner: "Ernest Hoschede",                               place: "Montgeron",   note: "Sold by the artist, March 1877; Hoschede kept houses in Paris and Montgeron." },
          { date: 1878,     precision: 4, owner: "Georges de Bellio",                             place: "Paris",       note: "In de Bellio's possession by 1878." },
          { date: 1894,     precision: 4, owner: "Victorine and Eugene Donop de Monchy",          place: "Paris",       note: "By descent to de Bellio's daughter and son-in-law on his death, 1894." },
          { date: 1899,     precision: 3, owner: "Bernheim-Jeune",                                place: "Paris",       note: "Acquired by the dealer around 1899." },
          { date: 1911.7,   precision: 4, owner: "Paul Rosenberg",                                place: "Paris",       note: "Dealer; held the picture by 13 October 1911." },
          { date: 1911.784, precision: 6, owner: "Durand-Ruel",                                   place: "Paris",       note: "Bought from Rosenberg on 13 Oct 1911 for 13,000 francs." },
          { date: 1911.959, precision: 6, owner: "Martin A. Ryerson",                             place: "Chicago",     note: "Sold by Durand-Ruel, New York, on 16 Dec 1911 for $7,000." },
          { date: 1933,     precision: 4, owner: "Art Institute of Chicago",                      place: "Chicago",     note: "Bequest of Martin A. Ryerson (d. 1932), accession 1933.1158." }
        ]
      },
      {
        // National Gallery of Art 1961.9.15 - provenance per the NGA record
        id: "david_napoleon", title: "The Emperor Napoleon in His Study at the Tuileries", artist: "Jacques-Louis David", when: "1812",
        events: [
          { date: 1811,     precision: 4, owner: "Jacques-Louis David",                           place: "Paris",                    note: "Commissioned for Britain; signed and dated 1812." },
          { date: 1812,     precision: 4, owner: "Alexander Douglas, Marquis of Douglas",         place: "Hamilton Palace, Scotland", note: "Commissioned the portrait; became 10th Duke of Hamilton in 1819." },
          { date: 1852,     precision: 4, owner: "William, 11th Duke of Hamilton",                place: "Hamilton Palace, Scotland", note: "By inheritance on the 10th duke's death." },
          { date: 1863,     precision: 4, owner: "William, 12th Duke of Hamilton",                place: "Hamilton Palace, Scotland", note: "By inheritance." },
          { date: 1882.518, precision: 6, owner: "F. Davis, for the 5th Earl of Rosebery",        place: "London",                   note: "Hamilton Palace sale, Christie's, 8 July 1882, lot 1108." },
          { date: 1929,     precision: 4, owner: "Harry Primrose, 6th Earl of Rosebery",          place: "London",                   note: "By inheritance on the 5th earl's death." },
          { date: 1951.455, precision: 6, owner: "Wildenstein & Co.",                             place: "New York",                 note: "Sold 15 June 1951 to the dealer's London and New York firm." },
          { date: 1954.112, precision: 6, owner: "Samuel H. Kress Foundation",                    place: "New York",                 note: "Bill of sale dated 10 Feb 1954, one of fourteen paintings." },
          { date: 1961,     precision: 4, owner: "National Gallery of Art",                       place: "Washington, DC",           note: "Kress gift, 1961; accession 1961.9.15." }
        ]
      },
      {
        // Metropolitan Museum of Art 14.40.618 - provenance per the Met record
        id: "rembrandt_1660", title: "Self-Portrait", artist: "Rembrandt van Rijn", when: "1660",
        events: [
          { date: 1660,     precision: 4, owner: "Rembrandt van Rijn",                            place: "Amsterdam",   note: "Painted when the artist was fifty-four." },
          { date: 1750,     precision: 1, owner: "Duc de Valentinois",                            place: "Paris",       note: "Earliest recorded owner; the record gives no date." },
          { date: 1810,     precision: 2, owner: "Admiral William Waldegrave, 1st Baron Radstock", place: "London",      note: "Acquisition undated; owned until his death in 1825." },
          { date: 1826.364, precision: 6, owner: "Alexander Baring, 1st Baron Ashburton",         place: "London",      note: "Radstock estate sale, Christie's, 13 May 1826, lot 31, for 299 pounds 5s." },
          { date: 1848,     precision: 4, owner: "The Barons Ashburton",                          place: "London",      note: "By descent in the family, 1848-89." },
          { date: 1889,     precision: 4, owner: "Francis Baring, 5th Baron Ashburton",           place: "London",      note: "Until 1907; sold, probably to Sulley." },
          { date: 1907,     precision: 4, owner: "Sulley and Co.",                                place: "London",      note: "Dealer." },
          { date: 1908,     precision: 3, owner: "Sedelmeyer",                                    place: "Paris",       note: "Dealer; sold to Altman in 1909." },
          { date: 1909,     precision: 4, owner: "Benjamin Altman",                               place: "New York",    note: "Bought from Sedelmeyer; owned until his death in 1913." },
          { date: 1913,     precision: 4, owner: "The Metropolitan Museum of Art",                place: "New York",    note: "Bequest of Benjamin Altman, 1913; accession 14.40.618." }
        ]
      }
    ];

    // Institution / museum abbreviations and their canonical locations.
    // Used to translate things like "NGA" (National Gallery of Art) to a
    // proper geographic anchor rather than risking a bad Nominatim match.
    var INSTITUTION_PLACES = {
      "nga":   "Washington, DC",         // National Gallery of Art
      "moma":  "New York",                // Museum of Modern Art
      "met":   "New York",                // Metropolitan Museum of Art
      "metropolitan museum": "New York",
      "the met": "New York",
      "guggenheim": "New York",
      "whitney": "New York",
      "v&a":   "London",                  // Victoria and Albert Museum
      "va museum": "London",
      "tate":  "London",
      "tate britain": "London",
      "tate modern": "London",
      "british museum": "London",
      "national gallery": "London",
      "louvre": "Paris",
      "musee dorsay": "Paris",
      "musee d'orsay": "Paris",
      "centre pompidou": "Paris",
      "pmA":  "Philadelphia",
      "pma":  "Philadelphia",            // Philadelphia Museum of Art
      "philadelphia museum": "Philadelphia",
      "philadelphia museum of art": "Philadelphia",
      "mfa":  "Boston",                  // Museum of Fine Arts, Boston
      "mfa boston": "Boston",
      "lacma": "Los Angeles",
      "sfmoma": "San Francisco",
      "art institute": "Chicago",
      "art institute of chicago": "Chicago",
      "aic": "Chicago",
      "ngv": "Melbourne",                // National Gallery of Victoria
      "rijksmuseum": "Amsterdam",
      "stedelijk": "Amsterdam",
      "van gogh museum": "Amsterdam",
      "prado": "Madrid",
      "uffizi": "Florence",
      "hermitage": "Saint Petersburg",
      "kunsthistorisches museum": "Vienna",
      "albertina": "Vienna",
      "kunsthaus": "Zurich",
      "fondation beyeler": "Basel",
      "kunstmuseum basel": "Basel",
      "alte pinakothek": "Munich",
      "neue pinakothek": "Munich",
      "pinakothek": "Munich",
      "gemaldegalerie": "Berlin",
      // Famous churches and landmarks (so "Santa Croce, Florence" -> Florence even
      // if just the church name appears in a separate phrase)
      "santa croce": "Florence",
      "santa maria novella": "Florence",
      "santa maria del fiore": "Florence",
      "ognissanti": "Florence",
      "san marco": "Florence",
      "san lorenzo": "Florence",
      "santo spirito": "Florence",
      "duomo": "Florence",
      "st peters basilica": "Rome",
      "st peter's basilica": "Rome",
      "sistine chapel": "Rome",
      "vatican": "Rome",
      "notre dame": "Paris",
      "westminster abbey": "London",
      "st pauls cathedral": "London"
    };
    // Normalize lookup -- lower-case the keys
    (function() {
      var lc = {};
      for (var k in INSTITUTION_PLACES) {
        if (INSTITUTION_PLACES.hasOwnProperty(k)) lc[k.toLowerCase()] = INSTITUTION_PLACES[k];
      }
      INSTITUTION_PLACES = lc;
    })();

    // Lat/lon for places used across artworks. Imported provenance places
    // that aren't in this map will fall back to async Nominatim geocoding.
    // The keys are lowercase, no diacritics, no punctuation. Lookup uses an
    // aggressive normalization on input strings.
    var PLACE_COORDS = {
      // built-in artwork sample places
      "florence":      [43.7696,  11.2558],
      "vienna":        [48.2082,  16.3738],
      "vaduz":         [47.1410,   9.5209],
      "washington, dc":[38.9072, -77.0369],
      "washington dc": [38.9072, -77.0369],
      "washington":    [38.9072, -77.0369],
      "france":        [46.6034,   1.8883],
      "london":        [51.5074,  -0.1278],
      "richmond, uk":  [51.4613,  -0.3037],
      "richmond uk":   [51.4613,  -0.3037],
      "new york":      [40.7128, -74.0060],
      "new york city": [40.7128, -74.0060],
      "nyc":           [40.7128, -74.0060],
      "geneva":        [46.2044,   6.1432],
      "monaco":        [43.7384,   7.4246],
      "geneva / monaco":[46.2044,  6.1432],
      "paris":         [48.8566,   2.3522],
      "madrid":        [40.4168,  -3.7038],
      "kristiania":    [59.9139,  10.7522],
      "oslo":          [59.9139,  10.7522],
      "norway":        [60.4720,   8.4689],
      "montgeron":     [48.7053,   2.4594],
      "chicago, il":   [41.8781, -87.6298],
      "hamilton palace":          [55.7779,  -4.0389],
      "hamilton palace, scotland":[55.7779,  -4.0389],
      "hamilton, scotland":       [55.7779,  -4.0389],
      "scotland":      [56.4907,  -4.2026],
      // European art capitals
      "amsterdam":     [52.3676,   4.9041],
      "rome":          [41.9028,  12.4964],
      "milan":         [45.4642,   9.1900],
      "venice":        [45.4408,  12.3155],
      "berlin":        [52.5200,  13.4050],
      "munich":        [48.1351,  11.5820],
      "frankfurt":     [50.1109,   8.6821],
      "hamburg":       [53.5511,   9.9937],
      "cologne":       [50.9375,   6.9603],
      "dresden":       [51.0504,  13.7373],
      "stuttgart":     [48.7758,   9.1829],
      "brussels":      [50.8503,   4.3517],
      "antwerp":       [51.2194,   4.4025],
      "the hague":     [52.0705,   4.3007],
      "rotterdam":     [51.9244,   4.4777],
      "barcelona":     [41.3851,   2.1734],
      "lisbon":        [38.7223,  -9.1393],
      "zurich":        [47.3769,   8.5417],
      "basel":         [47.5596,   7.5886],
      "lucerne":       [47.0502,   8.3093],
      "prague":        [50.0755,  14.4378],
      "budapest":      [47.4979,  19.0402],
      "warsaw":        [52.2297,  21.0122],
      "krakow":        [50.0647,  19.9450],
      "st petersburg": [59.9311,  30.3609],
      "saint petersburg":[59.9311,30.3609],
      "moscow":        [55.7558,  37.6173],
      "athens":        [37.9838,  23.7275],
      "istanbul":      [41.0082,  28.9784],
      "stockholm":     [59.3293,  18.0686],
      "copenhagen":    [55.6761,  12.5683],
      "helsinki":      [60.1699,  24.9384],
      "dublin":        [53.3498,  -6.2603],
      "edinburgh":     [55.9533,  -3.1883],
      "glasgow":       [55.8642,  -4.2518],
      "manchester":    [53.4808,  -2.2426],
      "oxford":        [51.7520,  -1.2577],
      "cambridge":     [52.2053,   0.1218],
      "lyon":          [45.7640,   4.8357],
      "marseille":     [43.2965,   5.3698],
      "nice":          [43.7102,   7.2620],
      "florence, italy":[43.7696, 11.2558],
      "naples":        [40.8518,  14.2681],
      "turin":         [45.0703,   7.6869],
      "bologna":       [44.4949,  11.3426],
      // North America
      "boston":        [42.3601, -71.0589],
      "philadelphia":  [39.9526, -75.1652],
      "chicago":       [41.8781, -87.6298],
      "los angeles":   [34.0522,-118.2437],
      "san francisco": [37.7749,-122.4194],
      "seattle":       [47.6062,-122.3321],
      "denver":        [39.7392,-104.9903],
      "houston":       [29.7604, -95.3698],
      "miami":         [25.7617, -80.1918],
      "atlanta":       [33.7490, -84.3880],
      "detroit":       [42.3314, -83.0458],
      "cleveland":     [41.4993, -81.6944],
      "minneapolis":   [44.9778, -93.2650],
      "baltimore":     [39.2904, -76.6122],
      "pittsburgh":    [40.4406, -79.9959],
      "st louis":      [38.6270, -90.1994],
      "saint louis":   [38.6270, -90.1994],
      "kansas city":   [39.0997, -94.5786],
      "dallas":        [32.7767, -96.7970],
      "new orleans":   [29.9511, -90.0715],
      "upperville":    [38.9967, -77.8908],
      "upperville, va":[38.9967, -77.8908],
      "montreal":      [45.5017, -73.5673],
      "toronto":       [43.6532, -79.3832],
      "ottawa":        [45.4215, -75.6972],
      "vancouver":     [49.2827,-123.1207],
      "mexico city":   [19.4326, -99.1332],
      "havana":        [23.1136, -82.3666],
      // South America
      "buenos aires":  [-34.6037, -58.3816],
      "rio de janeiro":[-22.9068, -43.1729],
      "sao paulo":     [-23.5505, -46.6333],
      "santiago":      [-33.4489, -70.6693],
      "lima":          [-12.0464, -77.0428],
      // Asia
      "tokyo":         [35.6762, 139.6503],
      "kyoto":         [35.0116, 135.7681],
      "osaka":         [34.6937, 135.5023],
      "beijing":       [39.9042, 116.4074],
      "shanghai":      [31.2304, 121.4737],
      "hong kong":     [22.3193, 114.1694],
      "singapore":     [1.3521,  103.8198],
      "seoul":         [37.5665, 126.9780],
      "mumbai":        [19.0760,  72.8777],
      "delhi":         [28.7041,  77.1025],
      "bangkok":       [13.7563, 100.5018],
      "jakarta":       [-6.2088, 106.8456],
      "manila":        [14.5995, 120.9842],
      // Middle East / Africa
      "tel aviv":      [32.0853,  34.7818],
      "jerusalem":     [31.7683,  35.2137],
      "cairo":         [30.0444,  31.2357],
      "alexandria":    [31.2001,  29.9187],
      "casablanca":    [33.5731,  -7.5898],
      "cape town":     [-33.9249, 18.4241],
      "lagos":         [6.5244,    3.3792],
      "nairobi":       [-1.2921,  36.8219],
      // Oceania
      "sydney":        [-33.8688, 151.2093],
      "melbourne":     [-37.8136, 144.9631],
      "auckland":      [-36.8485, 174.7633],
      // Countries (fallback if city isn't more specific)
      "italy":         [42.5040,  12.5764],
      "germany":       [51.1657,  10.4515],
      "spain":         [40.4637,  -3.7492],
      "united kingdom":[55.3781,  -3.4360],
      "uk":            [55.3781,  -3.4360],
      "england":       [52.3555,  -1.1743],
      "scotland":      [56.4907,  -4.2026],
      "ireland":       [53.1424,  -7.6921],
      "netherlands":   [52.1326,   5.2913],
      "holland":       [52.1326,   5.2913],
      "belgium":       [50.5039,   4.4699],
      "switzerland":   [46.8182,   8.2275],
      "austria":       [47.5162,  14.5501],
      "portugal":      [39.3999,  -8.2245],
      "greece":        [39.0742,  21.8243],
      "turkey":        [38.9637,  35.2433],
      "russia":        [61.5240, 105.3188],
      "poland":        [51.9194,  19.1451],
      "czech republic":[49.8175,  15.4730],
      "hungary":       [47.1625,  19.5033],
      "sweden":        [60.1282,  18.6435],
      "denmark":       [56.2639,   9.5018],
      "finland":       [61.9241,  25.7482],
      "united states": [37.0902, -95.7129],
      "usa":           [37.0902, -95.7129],
      "us":            [37.0902, -95.7129],
      "canada":        [56.1304,-106.3468],
      "mexico":        [23.6345,-102.5528],
      "brazil":        [-14.235, -51.9253],
      "argentina":     [-38.4161,-63.6167],
      "japan":         [36.2048, 138.2529],
      "china":         [35.8617, 104.1954],
      "india":         [20.5937,  78.9629],
      "australia":     [-25.2744, 133.7751]
    };

    // Strip diacritics, lowercase, collapse internal whitespace, trim.
    // Maps accented chars to ASCII equivalents so "Cezanne" and "Cezanne" hash the same.
    function normalizePlace(s) {
      if (!s) return "";
      // Normalize unicode (NFD) and strip combining marks
      var n = s.normalize ? s.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : s;
      return n.toLowerCase().replace(/[^a-z0-9, ]/g, " ").replace(/\s+/g, " ").trim();
    }

    function placeCoords(place) {
      if (!place) return null;
      var key = normalizePlace(place);
      if (PLACE_COORDS[key]) return PLACE_COORDS[key];
      // Institution abbreviation lookup (NGA, MoMA, Tate, etc.)
      if (INSTITUTION_PLACES[key]) {
        var resolvedKey = normalizePlace(INSTITUTION_PLACES[key]);
        if (PLACE_COORDS[resolvedKey]) return PLACE_COORDS[resolvedKey];
      }
      // Try splitting on comma and using first part
      var first = key.split(",")[0].trim();
      if (PLACE_COORDS[first]) return PLACE_COORDS[first];
      // Try last part (e.g. "Paris, France" -> "France")
      var parts = key.split(",").map(function(s) { return s.trim(); });
      for (var i = 0; i < parts.length; i++) {
        if (PLACE_COORDS[parts[i]]) return PLACE_COORDS[parts[i]];
      }
      return null;
    }

    // Build a sorted list of place names (longest first) for the scanner.
    // Longest-first matching avoids "the hague" being eclipsed by "hague" or
    // "new york" by "york".
    var _placeNamesByLength = null;
    function getPlaceNamesByLength() {
      if (_placeNamesByLength) return _placeNamesByLength;
      var names = [];
      for (var k in PLACE_COORDS) {
        if (PLACE_COORDS.hasOwnProperty(k) && k.indexOf(",") < 0) names.push({ name: k, isInstitution: false });
      }
      // Also include institution abbreviations so "NGA", "MoMA", "Tate" etc.
      // are recognized as places in the scanner output. Tagged separately so
      // scanKnownPlaces can prefer an explicit city/country name over these --
      // some institution names are genuinely ambiguous (a bare "National
      // Gallery" could mean London, DC, Melbourne, Dublin...), so a direct
      // place name mentioned in the same text is the more reliable signal.
      for (var i in INSTITUTION_PLACES) {
        if (INSTITUTION_PLACES.hasOwnProperty(i) && i.indexOf(",") < 0 && i.length >= 2) {
          names.push({ name: i, isInstitution: true });
        }
      }
      names.sort(function(a, b) { return b.name.length - a.name.length; });
      _placeNamesByLength = names;
      return names;
    }

    // Find all known places mentioned anywhere in `text`, returning them as
    // their canonical PLACE_COORDS keys. Each place is matched only once per
    // scan (no duplicate hits from overlapping aliases). Direct place names
    // sort before institution aliases regardless of where either appears in
    // the text -- callers that just want "the" place (e.g. parseProvSegment
    // taking element 0) should prefer an explicit, unambiguous city/country
    // name over a possibly-ambiguous institution alias mentioned earlier in
    // the same sentence (e.g. "National Gallery of Art, Washington, DC"
    // contains both "national gallery" -> London and "washington dc" -> the
    // right answer; the real city name should win even though it comes later).
    function scanKnownPlaces(text) {
      if (!text) return [];
      var norm = normalizePlace(text);
      // Add commas as spaces too so "Paris," matches as "paris"
      norm = " " + norm.replace(/,/g, " ") + " ";
      var hits = [];
      var seen = {};
      var names = getPlaceNamesByLength();
      // We track which character positions are already consumed by a longer
      // match so that "new york" doesn't also match "york" inside the same span.
      var consumed = new Array(norm.length);
      for (var i = 0; i < names.length; i++) {
        var name = names[i].name;
        var pat = " " + name + " ";
        var from = 0;
        while (true) {
          var pos = norm.indexOf(pat, from);
          if (pos < 0) break;
          // Check whether this span is already consumed by a longer match
          var clash = false;
          for (var c = pos + 1; c < pos + pat.length - 1; c++) {
            if (consumed[c]) { clash = true; break; }
          }
          if (!clash && !seen[name]) {
            hits.push({ name: name, position: pos, isInstitution: names[i].isInstitution });
            seen[name] = true;
            for (var c2 = pos + 1; c2 < pos + pat.length - 1; c2++) consumed[c2] = true;
          }
          from = pos + 1;
        }
      }
      // Sort direct place names before institution aliases; within each
      // group, by position of first occurrence.
      hits.sort(function(a, b) {
        if (a.isInstitution !== b.isInstitution) return a.isInstitution ? 1 : -1;
        return a.position - b.position;
      });
      return hits.map(function(h) { return h.name; });
    }

    // Async geocode unknown places via Nominatim. Caches results into PLACE_COORDS
    // so subsequent placeCoords() lookups succeed. Free, no API key, but rate-limited
    // to ~1 req/sec per their terms -- we serialize requests with small delays.
    var _geocodeQueue = [];
    var _geocodeRunning = false;

    // Persistent geocode cache so a reload (or a second import naming the
    // same town) never re-queries Nominatim. Hits live 30 days, misses 7,
    // and the store is capped so it cannot grow without bound.
    var GEO_CACHE_KEY = "pw.geocache", GEO_CACHE_MAX = 500;
    var GEO_HIT_TTL = 30 * 86400000, GEO_MISS_TTL = 7 * 86400000;
    var _geoCache = (function() {
      try {
        var raw = JSON.parse(localStorage.getItem(GEO_CACHE_KEY) || "{}") || {};
        var now = Date.now(), kept = {};
        for (var k in raw) {
          if (!raw.hasOwnProperty(k) || !raw[k]) continue;
          var ttl = raw[k].c ? GEO_HIT_TTL : GEO_MISS_TTL;
          if (now - (raw[k].t || 0) < ttl) kept[k] = raw[k];
        }
        return kept;
      } catch (e) { return {}; }
    })();
    function geoCacheGet(key) {
      var hit = _geoCache[key];
      if (!hit) return undefined;        // unknown
      return hit.c || null;              // coords, or null for a known miss
    }
    function geoCachePut(key, coords) {
      _geoCache[key] = { c: coords || null, t: Date.now() };
      try {
        var keys = Object.keys(_geoCache);
        if (keys.length > GEO_CACHE_MAX) {
          keys.sort(function(a, b) { return _geoCache[a].t - _geoCache[b].t; });
          for (var i = 0; i < keys.length - GEO_CACHE_MAX; i++) delete _geoCache[keys[i]];
        }
        localStorage.setItem(GEO_CACHE_KEY, JSON.stringify(_geoCache));
      } catch (e) {}
    }

    function geocodePlace(place, onResult) {
      if (!place) { onResult(null); return; }
      var key = normalizePlace(place);
      // Step 1: Institution abbreviation lookup. "NGA" -> "Washington, DC", etc.
      // This must run BEFORE Nominatim because short institution acronyms produce
      // garbage geocoding hits (e.g. "NGA" matches a hamlet in Russia).
      if (INSTITUTION_PLACES[key]) {
        var resolved = INSTITUTION_PLACES[key];
        var resolvedKey = normalizePlace(resolved);
        if (PLACE_COORDS[resolvedKey]) {
          PLACE_COORDS[key] = PLACE_COORDS[resolvedKey];  // cache by abbreviation too
          onResult(PLACE_COORDS[resolvedKey]); return;
        }
        // The institution maps to a known place but its coords still need
        // resolving -- queue the resolved place name instead.
        place = resolved;
        key = resolvedKey;
      }
      if (PLACE_COORDS[key]) { onResult(PLACE_COORDS[key]); return; }
      // Try first comma-field as a key too
      var first = key.split(",")[0].trim();
      if (PLACE_COORDS[first]) { onResult(PLACE_COORDS[first]); return; }
      // Skip very short / ambiguous strings (under 4 chars, all-caps acronyms).
      // Nominatim returns unrelated matches for these. If we don't recognize
      // it as a known place or institution, leave it unresolved rather than
      // landing the marker in Russia.
      if (key.length < 4 || /^[a-z]{2,3}$/i.test(key)) {
        onResult(null);
        return;
      }
      // Cached from an earlier session?
      var cached = geoCacheGet(key);
      if (cached !== undefined) {
        if (cached) PLACE_COORDS[key] = cached;
        onResult(cached);
        return;
      }
      _geocodeQueue.push({ place: place, key: key, cb: onResult });
      if (!_geocodeRunning) drainGeocodeQueue();
    }
    function drainGeocodeQueue() {
      if (_geocodeQueue.length === 0) { _geocodeRunning = false; return; }
      _geocodeRunning = true;
      var item = _geocodeQueue.shift();
      // If another caller resolved the same key while we were queued, skip the fetch
      if (PLACE_COORDS[item.key]) {
        item.cb(PLACE_COORDS[item.key]);
        setTimeout(drainGeocodeQueue, 50);
        return;
      }
      var url = "https://nominatim.openstreetmap.org/search?format=json&limit=1&q=" + encodeURIComponent(item.place);
      fetch(url, { headers: { "Accept": "application/json" } })
        .then(function(r) { return r.ok ? r.json() : []; })
        .then(function(arr) {
          if (arr && arr.length > 0 && arr[0].lat && arr[0].lon) {
            var coords = [parseFloat(arr[0].lat), parseFloat(arr[0].lon)];
            PLACE_COORDS[item.key] = coords;
            geoCachePut(item.key, coords);
            item.cb(coords);
          } else {
            geoCachePut(item.key, null);   // remember the miss too
            item.cb(null);
          }
        })
        .catch(function() { item.cb(null); })   // network errors are not cached
        .then(function() {
          // Be polite: wait 1100ms between requests per Nominatim usage policy
          setTimeout(drainGeocodeQueue, 1100);
        });
    }

    // Small persisted preferences (theme is stored separately under
    // "pw.theme" so the inline boot script in index.html can apply it before
    // first paint). Everything is best-effort: private mode may throw.
    var PREFS_KEY = "pw.prefs";
    function loadPrefs() { try { return JSON.parse(localStorage.getItem(PREFS_KEY) || "{}") || {}; } catch (e) { return {}; } }
    function savePref(k, v) { try { var o = loadPrefs(); o[k] = v; localStorage.setItem(PREFS_KEY, JSON.stringify(o)); } catch (e) {} }
    var prefs = loadPrefs();
    var initialTheme = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    var WAVE_TYPES = { sine: 1, triangle: 1, sawtooth: 1, revsaw: 1, square: 1, pulse: 1 };

    var state = {
      currentId: "monet_normandy",
      waveType: WAVE_TYPES[prefs.waveType] ? prefs.waveType : "sine",
      importMode: "text",
      revealRaf: null,
      theme: initialTheme,
      audioOn: false,
      audioCtx: null,
      voice: "lead",
      filterType: "lowpass",       // "lowpass" | "bandpass"
      droneOn: prefs.droneOn !== false,
      bellTimbre: false,           // set by the Bell envelope preset: FM bell instead of the wave shape
      drone: null,
      scaleRoot: "D",
      scaleType: "minor_pentatonic",
      adsr: { a: 120, d: 280, s: 0.55, r: 1200 },
      dotPositions: [],
      playSequence: { running: false, paused: false, timers: [], schedule: [], pausedAt: 0, nextIdx: 0, handles: [], pump: null },
      playSpeed: 1.0,
      repeat: false,
      map: null,
      mapMarkers: [],   // [{el, ev, idx, marker}]
      contextMarkers: [],  // [{name, marker}] -- places mentioned but not anchored to an event
      mapTileLayer: null,
      // OpenStreetMap in both themes (dark mode inverts it with a CSS filter).
      // Carto styles are keyed (see CARTO_KEY below). An explicit pick is
      // remembered across sessions.
      basemap: prefs.basemap || "osm",
      showRoute: false,
      showContext: true,
      routeSegments: [],
      colorScale: "viridis",
      routeSpeed: 1.0,
      mapNeedsInitialFit: false,
      pingedIdx: {}            // event indexes pinged so far (reset per artwork)
    };

    var ADSR_PRESETS = {
      pluck: { a: 20,  d: 150, s: 0.05, r: 500 },
      pad:   { a: 120, d: 280, s: 0.55, r: 1200 },
      bell:  { a: 15,  d: 500, s: 0.05, r: 1800 },
      stab:  { a: 25,  d: 90,  s: 0.0,  r: 350 }
    };

    // Waveform canvas size in CSS pixels. The SVG viewBox is kept at
    // 1 unit = 1 px (measured from the element itself) so strokes, dots and
    // year labels render at true size at any container width instead of being
    // stretched from a fixed 900x200 box.
    var WAVE = { W: 900, H: 200 };
    function measureWave() {
      var svg = document.getElementById("waveSvg");
      if (!svg) return false;
      var box = svg.getBoundingClientRect();
      var w = Math.round(box.width), h = Math.round(box.height);
      if (w < 50 || h < 50) return false;   // hidden (display:none) -- keep last size
      if (w === WAVE.W && h === WAVE.H) return false;
      var oldW = WAVE.W;
      WAVE.W = w; WAVE.H = h;
      // Keep the zoomed view centred on the same moment in time.
      if (typeof state.waveViewCenter === "number") state.waveViewCenter *= WAVE.W / oldW;
      return true;
    }

    function precisionToAmp(p) { var t = (p-1)/5; return 0.02 + 0.98 * Math.pow(t, 2.2); }
    function precisionToFreq(p) {
      if (p <= 1) return 0.012; if (p === 2) return 0.025; if (p === 3) return 0.05;
      if (p === 4) return 0.12; if (p === 5) return 0.6; return 1.4;
    }
    function precisionLabel(p) { return ["century","quarter-century","decade","year","month","day"][p-1] || "unknown"; }
    function fmtDate(d, p) {
      var year = Math.floor(d);
      if (p <= 1) return "c. " + (Math.floor(year/100)*100) + "s";
      if (p === 2) return "c. " + year;
      if (p === 3) return Math.floor(year/10)*10 + "s";
      if (p === 4) return String(year);
      if (p === 5) { var mo = Math.max(1,Math.min(12,Math.round((d-year)*12)||1)); return ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][mo-1]+" "+year; }
      var dt = new Date(year,0,1); dt.setDate(dt.getDate()+Math.round((d-year)*365)-1); return dt.toDateString();
    }
    function esc(s) { return (s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }

    // Shared HTML builders for the owner/place/date/note blurb, used by the
    // detail panel and the map popup (previously duplicated verbatim at each call site).
    function eventDetailHTML(ev) {
      return "<b>"+esc(ev.owner)+"</b> &middot; "+esc(ev.place)+" &middot; "+esc(fmtDate(ev.date,ev.precision))+
        " <span style='font-size:11px;color:var(--text-dim);'>("+precisionLabel(ev.precision)+")</span>"+
        (ev.note?"<br><span style='font-size:11px;color:var(--text-dim);'>"+esc(ev.note)+"</span>":"");
    }
    function eventPopupHTML(ev) {
      return "<b>" + esc(ev.owner) + "</b><br>" +
        esc(ev.place) + " &middot; " + esc(fmtDate(ev.date, ev.precision)) +
        (ev.note ? "<br><span style='font-size:11px;color:var(--text-dim);'>" + esc(ev.note) + "</span>" : "");
    }

    // ---- AUDIO ENGINE ----
    // Pitch encodes precision over a 2-octave range (220 Hz / A3 -> 880 Hz / A5),
    // snapped to D natural minor: D E F G A Bb C D ...
    // Semitone offsets from A (so A=0): D=-7, E=-5, F=-4, G=-2, A=0, Bb=1, C=3
    // D minor as positive semitones from A3 (220 Hz):
    //   A3=0, Bb3=1, C4=3, D4=5, E4=7, F4=8, G4=10, A4=12,
    //   Bb4=13, C5=15, D5=17, E5=19, F5=20, G5=22, A5=24
    // Each pattern has exactly 6 semitone offsets -- one per precision level
    // (1=century .. 6=day) -- chosen to be the degrees that actually carry a
    // mode's character (root, 3rd, 6th, 7th, octave, 2 octaves) rather than an
    // evenly-spaced subsample of the full scale. An earlier version stored each
    // scale as its full two-octave note list and picked 6 evenly-spaced indices
    // out of it; for the 7-note diatonic modes that stride landed on identical
    // degrees for minor/dorian/mixolydian (all sounded the same) and missed the
    // 3rd/6th entirely, so switching among most of the modes was inaudible.
    // Pentatonic scales have no half-step intervals so they're buzz-free under
    // detuning + harmonic stacking; the diatonic ones may produce mild beating
    // with the octave harmonic, accepted as a tradeoff when explicitly chosen.
    var SCALE_PATTERNS = {
      // Minor pentatonic: 1, b3, 4, 5, b7 (the "blues" pentatonic)
      minor_pentatonic: [0, 5, 10, 15, 19, 24],
      // Major pentatonic: 1, 2, 3, 5, 6
      major_pentatonic: [0, 4, 9, 14, 19, 24],
      // Natural minor: root, b3, b6, b7, octave, 2 octaves
      minor:            [0, 3, 8, 10, 12, 24],
      // Major (Ionian): root, 3, 6, 7, octave, 2 octaves
      major:            [0, 4, 9, 11, 12, 24],
      // Dorian (minor with a raised 6th): root, b3, 6, b7, octave, 2 octaves
      dorian:           [0, 3, 9, 10, 12, 24],
      // Mixolydian (major with a flatted 7th): root, 3, 6, b7, octave, 2 octaves
      mixolydian:       [0, 4, 9, 10, 12, 24]
    };

    // Note name to semitone offset from C
    var NOTE_OFFSETS = {
      "c": 0, "c#": 1, "db": 1, "d": 2, "d#": 3, "eb": 3, "e": 4,
      "f": 5, "f#": 6, "gb": 6, "g": 7, "g#": 8, "ab": 8, "a": 9,
      "a#": 10, "bb": 10, "b": 11
    };

    // C3 frequency. The actual base for a scale root is C3 transposed by
    // the root's semitone offset, but also adjusted so the base sits in a
    // similar register regardless of root (D3 vs C3 wouldn't matter much, but
    // we don't want B-as-root to be either super-high or super-low).
    var C3_HZ = 130.81;

    // Full one-octave scales (semitones from the root). SCALE_PATTERNS above
    // picks the six anchor notes that precision maps to; these are used to
    // step to the neighbouring note of the same scale.
    var SCALE_FULL = {
      minor_pentatonic: [0, 3, 5, 7, 10],
      major_pentatonic: [0, 2, 4, 7, 9],
      minor:            [0, 2, 3, 5, 7, 8, 10],
      major:            [0, 2, 4, 5, 7, 9, 11],
      dorian:           [0, 2, 3, 5, 7, 9, 10],
      mixolydian:       [0, 2, 4, 5, 7, 9, 10]
    };

    function rootOffsetSemis() {
      var r = NOTE_OFFSETS[state.scaleRoot.toLowerCase()];
      return typeof r === "number" ? r : 2;  // fallback to D
    }

    // Move `steps` scale degrees up (positive) or down from a semitone offset.
    function stepInScale(semis, steps) {
      var sc = SCALE_FULL[state.scaleType] || SCALE_FULL.minor_pentatonic, n = sc.length;
      var oct = Math.floor(semis / 12), within = semis - oct * 12, deg = 0;
      for (var i = 0; i < n; i++) if (sc[i] <= within) deg = i;
      var pos = oct * n + deg + steps;
      var o2 = Math.floor(pos / n);
      return o2 * 12 + sc[pos - o2 * n];
    }

    function pitchFor(p, step) {
      var pattern = SCALE_PATTERNS[state.scaleType] || SCALE_PATTERNS.minor_pentatonic;
      // Precision (1..6) indexes directly into the pattern's 6 degrees.
      var idx = Math.max(0, Math.min(pattern.length - 1, p - 1));
      var semitones = pattern[idx];
      if (step) semitones = stepInScale(semitones, step);
      // Base at the root note in octave 3 (~130 Hz to ~245 Hz depending on root).
      // C3 is the absolute anchor, transposed by the root offset, so C-rooted
      // starts at ~131 Hz, D at ~147 Hz, A at ~220 Hz, B at ~247 Hz.
      return C3_HZ * Math.pow(2, (rootOffsetSemis() + semitones) / 12);
    }

    // ---- AUDIO ENGINE ----
    // Signal flow, built once on first use:
    //
    //   note voices --> dryBus -----------------------------------------+
    //        |                                                          v
    //        +--> revSend --> low-cut --> convolver --> revReturn --> glue comp
    //   drone ---> dryBus and revSend                                   |
    //                                        speakers <-- limiter <-- makeup
    //
    // The convolver replaces an earlier pair of cross-fed delays, which only
    // produced a few discrete echoes per second: a metallic flutter rather
    // than a room.
    var MASTER_MAKEUP = 2.0;     // brings typical playback up to a normal listening level
    var REVERB_RETURN = 0.5;     // overall reverb amount; voices scale their own sends
    var DRONE_LEVEL = 0.07;

    function ensureAudio() {
      if (!state.audioCtx) {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        try { state.audioCtx = new Ctx({ latencyHint: "interactive" }); }
        catch (e) { state.audioCtx = new Ctx(); }
      }
      if (state.audioCtx.state === "suspended") state.audioCtx.resume();
      if (!state.audioFx) state.audioFx = buildFxChain(state.audioCtx);
      if (state.audioFx.muted && state.audioOn) setMasterMuted(false);
      return state.audioCtx;
    }

    // The mute button silences everything at once, reverb tail included.
    // Any later sound (Play, unmute, a click with audio on) lifts it again.
    function setMasterMuted(muted) {
      var fx = state.audioFx;
      if (!fx || !state.audioCtx || fx.muted === muted) return;
      var now = state.audioCtx.currentTime;
      fx.muted = muted;
      holdParam(fx.master.gain, now);
      fx.master.gain.setTargetAtTime(muted ? 0 : MASTER_MAKEUP, now, 0.03);
    }

    function buildFxChain(ctx) {
      // Safety limiter: only touches peaks above -1.5 dBFS.
      var limiter = ctx.createDynamicsCompressor();
      limiter.threshold.value = -1.5; limiter.knee.value = 0; limiter.ratio.value = 20;
      limiter.attack.value = 0.002; limiter.release.value = 0.1;
      limiter.connect(ctx.destination);

      var makeup = ctx.createGain();
      makeup.gain.value = MASTER_MAKEUP;
      makeup.connect(limiter);

      // Gentle "glue" compression so overlapping notes and their reverb sit
      // together instead of each note poking out on its own.
      var glue = ctx.createDynamicsCompressor();
      glue.threshold.value = -22; glue.knee.value = 12; glue.ratio.value = 2.5;
      glue.attack.value = 0.015; glue.release.value = 0.3;
      glue.connect(makeup);

      var dryBus = ctx.createGain();
      dryBus.connect(glue);

      var revSend = ctx.createGain();
      var lowCut = ctx.createBiquadFilter();  // keeps the low end out of the tail (no mud)
      lowCut.type = "highpass"; lowCut.frequency.value = 200; lowCut.Q.value = 0.5;
      var conv = ctx.createConvolver();
      conv.buffer = makeReverbIR(ctx, 2.6, 0.022);
      var revReturn = ctx.createGain();
      revReturn.gain.value = REVERB_RETURN;
      revSend.connect(lowCut); lowCut.connect(conv); conv.connect(revReturn); revReturn.connect(glue);

      return { dryBus: dryBus, revSend: revSend, master: makeup, muted: false };
    }

    // Synthetic stereo impulse response: a few early reflections, then a
    // dense noise tail that decays exponentially and darkens as it goes
    // (high frequencies die first, as in a real room). Each channel gets
    // independent noise, which is what makes the tail sound wide.
    function makeReverbIR(ctx, seconds, preDelay) {
      var rate = ctx.sampleRate, len = Math.floor(rate * seconds), pre = Math.floor(rate * preDelay);
      var buf = ctx.createBuffer(2, len, rate);
      var early = [[0.011, 0.5], [0.019, 0.38], [0.029, 0.3], [0.041, 0.22], [0.057, 0.16]];
      for (var ch = 0; ch < 2; ch++) {
        var data = buf.getChannelData(ch), lp = 0;
        for (var i = pre; i < len; i++) {
          var t = (i - pre) / rate;                         // seconds into the tail
          var env = Math.exp(-t * 6.9 / (seconds * 0.85));  // about -60 dB near the end
          var fadeIn = Math.min(1, t / 0.012);
          var k = Math.min(0.92, 0.25 + t * 0.35);          // one-pole low-pass that closes over time
          lp = lp * k + (Math.random() * 2 - 1) * (1 - k);
          data[i] = lp * env * fadeIn * (1 + k);            // (1 + k) offsets some of the low-pass level loss
        }
        for (var e = 0; e < early.length; e++) {
          var at = pre + Math.floor(rate * early[e][0] * (ch ? 1.07 : 1));
          if (at < len) data[at] += early[e][1] * (ch ? -1 : 1);
        }
      }
      return buf;
    }

    function makePanner(ctx, pan) {
      if (ctx.createStereoPanner) {
        var p = ctx.createStereoPanner();
        p.pan.value = Math.max(-1, Math.min(1, pan));
        return p;
      }
      return ctx.createGain();  // very old browsers: mono
    }

    // Freeze an AudioParam at its current value so a new ramp can start from
    // there (cancelAndHoldAtTime is missing in some browsers).
    function holdParam(param, t) {
      if (param.cancelAndHoldAtTime) { param.cancelAndHoldAtTime(t); return; }
      var v = param.value;
      param.cancelScheduledValues(t);
      param.setValueAtTime(v, t);
    }

    // ---- DRONE ----
    // A quiet root-and-fifth pad under Play gives the pings a key to sit in.
    function droneRootHz() { return C3_HZ * Math.pow(2, rootOffsetSemis() / 12); }

    function startDrone() {
      if (!state.droneOn || !state.audioOn || state.drone) return;
      var ctx = ensureAudio();
      if (!ctx || !state.audioFx) return;
      var fx = state.audioFx, now = ctx.currentTime, root = droneRootHz();
      var out = ctx.createGain();
      out.gain.value = 0;
      var tone = ctx.createBiquadFilter();
      tone.type = "lowpass"; tone.frequency.value = 700; tone.Q.value = 0.5;
      tone.connect(out);
      out.connect(fx.dryBus);
      var send = ctx.createGain();
      send.gain.value = 0.8;
      out.connect(send); send.connect(fx.revSend);
      // [frequency ratio, detune cents, pan, level]
      var parts = [[1, -6, -0.35, 0.5], [1, 6, 0.35, 0.5], [1.5, -3, 0.2, 0.32], [1.5, 4, -0.2, 0.32], [0.5, 0, 0, 0.3]];
      var oscs = [];
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i], o = ctx.createOscillator(), g = ctx.createGain(), pn = makePanner(ctx, p[2]);
        o.type = "triangle"; o.frequency.value = root * p[0]; o.detune.value = p[1];
        g.gain.value = p[3];
        o.connect(g); g.connect(pn); pn.connect(tone);
        o.start(now);
        oscs.push({ osc: o, ratio: p[0] });
      }
      // Slow filter drift keeps the pad from sounding static.
      var lfo = ctx.createOscillator(), lfoAmt = ctx.createGain();
      lfo.frequency.value = 0.08; lfoAmt.gain.value = 220;
      lfo.connect(lfoAmt); lfoAmt.connect(tone.frequency);
      lfo.start(now);
      out.gain.setValueAtTime(0, now);
      out.gain.setTargetAtTime(DRONE_LEVEL, now, 0.7);
      state.drone = { out: out, oscs: oscs, lfo: lfo };
    }

    function stopDrone() {
      var d = state.drone;
      if (!d || !state.audioCtx) return;
      state.drone = null;
      var now = state.audioCtx.currentTime;
      holdParam(d.out.gain, now);
      d.out.gain.setTargetAtTime(0, now, 0.5);
      for (var i = 0; i < d.oscs.length; i++) d.oscs[i].osc.stop(now + 3.5);
      d.lfo.stop(now + 3.5);
    }

    function retuneDrone() {
      var d = state.drone;
      if (!d || !state.audioCtx) return;
      var now = state.audioCtx.currentTime, root = droneRootHz();
      for (var i = 0; i < d.oscs.length; i++) d.oscs[i].osc.frequency.setTargetAtTime(root * d.oscs[i].ratio, now, 0.3);
    }

    // Build a 20% duty-cycle pulse wave from Fourier coefficients.
    // Cached so we don't rebuild on every ping.
    var _pulseWave = null;
    function getPulseWave(ctx) {
      if (_pulseWave) return _pulseWave;
      var n = 32;
      var real = new Float32Array(n), imag = new Float32Array(n);
      var d = 0.2;
      real[0] = 0;
      for (var k = 1; k < n; k++) {
        real[k] = (2 / (k * Math.PI)) * Math.sin(k * Math.PI * d);
        imag[k] = 0;
      }
      _pulseWave = ctx.createPeriodicWave(real, imag, { disableNormalization: false });
      return _pulseWave;
    }

    // Map our wave type names to Web Audio oscillator type (or apply periodic wave)
    function applyOscType(osc, ctx, waveType) {
      if (waveType === "sine"     ) { osc.type = "sine";     return; }
      if (waveType === "triangle" ) { osc.type = "triangle"; return; }
      if (waveType === "sawtooth" ) { osc.type = "sawtooth"; return; }
      if (waveType === "revsaw"   ) { osc.type = "sawtooth"; return; }
      if (waveType === "square"   ) { osc.type = "square";   return; }
      if (waveType === "pulse"    ) { osc.setPeriodicWave(getPulseWave(ctx)); return; }
      osc.type = "sine";
    }

    // Soft-clip curve for the bass voice. It adds upper harmonics so the note
    // is heard on laptop and phone speakers that cannot reproduce its
    // fundamental: the ear fills the missing low note back in.
    var _driveCurves = {};
    function driveCurve(amount) {
      if (_driveCurves[amount]) return _driveCurves[amount];
      var n = 1024, c = new Float32Array(n), norm = Math.tanh(amount);
      for (var i = 0; i < n; i++) {
        var x = i / (n - 1) * 2 - 1;
        c[i] = Math.tanh(amount * x) / norm;
      }
      _driveCurves[amount] = c;
      return c;
    }

    // Voice configurations. The user picks a voice in the sidebar; switching
    // voice also applies that voice's default ADSR (sliders can tweak after).
    var VOICE_CONFIGS = {
      lead: {
        pitchShift: 0,
        // Three-oscillator unison: a centre voice plus two detuned copies
        // spread left and right, for width and a gentle chorus.
        unisonCents: 9, unisonSpread: 0.45, unisonLevel: 0.55,
        upperOctaveLevel: 0.16,  // mellow wave shapes only
        drive: 0,
        // Filter cutoffs as multiples of the note frequency.
        mellowFilter: { closed: 1.5, open: 5.0, cap: 5200, q: 2.0 },
        harshFilter:  { closed: 1.2, open: 3.0, cap: 3600, q: 1.3 },
        reverbSend: 0.55,
        peakMellow: 0.2,
        peakHarsh:  0.12,
        defaultAdsr: { a: 120, d: 280, s: 0.55, r: 1200 }
      },
      bass: {
        pitchShift: -12,
        unisonCents: 5, unisonSpread: 0.12, unisonLevel: 0.4,
        upperOctaveLevel: 0,
        // Saturation replaces the old sub-octave oscillator, which sat at
        // 36-73 Hz: below what laptop speakers can play at all.
        drive: 2.4,
        // Higher resonance and a wider sweep give the bass a plucked snap.
        mellowFilter: { closed: 1.6, open: 7.0, cap: 2600, q: 3.2 },
        harshFilter:  { closed: 1.3, open: 4.5, cap: 2200, q: 2.2 },
        reverbSend: 0.18,
        peakMellow: 0.22,
        peakHarsh:  0.14,
        defaultAdsr: { a: 15, d: 200, s: 0.20, r: 500 }
      }
    };

    // Gated ADSR on an AudioParam using exponential-approach segments (fast
    // start, gentle settle), which sound natural where straight-line ramps
    // sound mechanical. The value holds at the sustain level until the gate
    // closes, then releases back to `base`. Returns the release start time.
    function scheduleEnvelope(param, t0, base, peak, a, d, s, r, gate) {
      var relAt = t0 + Math.max(0.005, gate);
      param.setValueAtTime(base, t0);
      param.setTargetAtTime(peak, t0, Math.max(0.002, a / 3));
      if (t0 + a < relAt) param.setTargetAtTime(base + (peak - base) * s, t0 + a, Math.max(0.004, d / 3));
      param.setTargetAtTime(base, relAt, Math.max(0.008, r / 5));
      return relAt;
    }

    // Play one note. spec = { precision, uncertain, step, pan, gate }, where
    // gate is how long (seconds) the note is held before its release starts.
    // `when` is an AudioContext time (omit for now). Returns a handle:
    // cancel() silences the note (one that has not started never sounds),
    // release() lets a held note go now and ring out.
    function playNote(spec, when) {
      if (!spec || !state.audioOn) return null;
      var ctx = ensureAudio();
      if (!ctx || !state.audioFx) return null;
      var fx = state.audioFx;
      var voice = VOICE_CONFIGS[state.voice] || VOICE_CONFIGS.lead;
      var t0 = Math.max(when || 0, ctx.currentTime + 0.005);
      var uncertain = !!spec.uncertain;
      var bell = !!state.bellTimbre;

      var freq = pitchFor(spec.precision, spec.step || 0) * Math.pow(2, voice.pitchShift / 12);
      var harshTypes = { sawtooth: 1, revsaw: 1, square: 1, pulse: 1 };
      var isHarsh = !bell && !!harshTypes[state.waveType];
      var peak = isHarsh ? voice.peakHarsh : voice.peakMellow;

      var a = state.adsr.a / 1000, d = state.adsr.d / 1000, s = state.adsr.s, r = state.adsr.r / 1000;
      var gate = Math.max(0.02, spec.gate || 0.3);
      var sendLevel = voice.reverbSend, brightness = 1;
      // Undocumented transfers: quieter, softer onset, darker and further
      // away (more reverb), with a gentle vibrato -- "unsure" without being
      // out of tune. (They used to be detuned by 22 cents, which just
      // sounded like a wrong note.)
      if (uncertain) {
        peak *= 0.7;
        a = Math.max(0.06, a * 2.2);
        brightness = 0.55;
        sendLevel = Math.min(1, sendLevel * 1.8);
      }
      // Frequency-dependent trim keeps the top notes from piercing.
      if (freq > 200) peak *= Math.max(0.6, 1.0 - 0.4 * Math.min(1, (freq - 200) / 400));

      var filter = ctx.createBiquadFilter();
      var cfg = isHarsh ? voice.harshFilter : voice.mellowFilter;
      var fClosed, fOpen;
      if (bell) {
        filter.type = "lowpass"; filter.Q.value = 0.5;
        fClosed = fOpen = 12000;
      } else if (state.filterType === "bandpass") {
        // A resonant peak sweeps up through the overtones: a nasal, vocal
        // "wah" that is clearly different from the low-pass.
        filter.type = "bandpass"; filter.Q.value = 3.2;
        fClosed = freq * 1.1;
        fOpen = Math.min(cfg.cap, freq * cfg.open * 0.8 * brightness);
        peak *= 2.2;  // a band-pass removes most of the energy; make up for it
      } else {
        filter.type = "lowpass"; filter.Q.value = cfg.q;
        fClosed = Math.min(cfg.cap, freq * cfg.closed);
        fOpen = Math.min(cfg.cap, freq * cfg.open * brightness);
      }
      fOpen = Math.max(fOpen, fClosed);

      // Oscillators -> per-oscillator level and pan -> mix -> envelope ->
      // filter -> [saturation] -> voiceOut -> dry bus and reverb send.
      var mix = ctx.createGain();
      var noteGain = ctx.createGain();
      noteGain.gain.value = 0;
      var voiceOut = ctx.createGain();
      mix.connect(noteGain);
      noteGain.connect(filter);
      if (voice.drive && !bell) {
        var shaper = ctx.createWaveShaper(), post = ctx.createGain();
        shaper.curve = driveCurve(voice.drive); shaper.oversample = "2x";
        post.gain.value = 0.5;
        filter.connect(shaper); shaper.connect(post); post.connect(voiceOut);
      } else {
        filter.connect(voiceOut);
      }
      voiceOut.connect(fx.dryBus);
      var send = ctx.createGain();
      send.gain.value = sendLevel;
      voiceOut.connect(send); send.connect(fx.revSend);

      var pan = Math.max(-1, Math.min(1, spec.pan || 0));
      var sources = [], levelSq = 0;
      function addOsc(type, f, cents, level, oscPan) {
        var o = ctx.createOscillator(), g = ctx.createGain(), pn = makePanner(ctx, oscPan);
        if (type === "wave") applyOscType(o, ctx, state.waveType); else o.type = type;
        o.frequency.value = f; o.detune.value = cents;
        g.gain.value = level;
        o.connect(g); g.connect(pn); pn.connect(mix);
        sources.push(o);
        levelSq += level * level;
        return o;
      }

      if (bell) {
        // Two-operator FM at Chowning's inharmonic 1:1.4 ratio. The
        // modulation index falls over the note, so the strike is bright and
        // clangorous and the tail settles toward a pure tone -- the part of a
        // bell that an envelope alone cannot imitate.
        var car = addOsc("sine", freq, 0, 1, pan);
        var mod = ctx.createOscillator(), index = ctx.createGain(), dev = freq * 1.4;
        mod.frequency.value = freq * 1.4;
        index.gain.setValueAtTime(dev * 3.2, t0);
        index.gain.setTargetAtTime(dev * 0.15, t0, Math.max(0.05, (d + r) / 3.5));
        mod.connect(index); index.connect(car.frequency);
        sources.push(mod);
        addOsc("sine", freq * 0.5, 0, 0.22, pan);  // the low "hum" tone of a bell
      } else {
        var u = voice.unisonCents, w = voice.unisonSpread;
        addOsc("wave", freq, 0, 1, pan);
        addOsc("wave", freq, -u, voice.unisonLevel, pan - w);
        addOsc("wave", freq,  u, voice.unisonLevel, pan + w);
        if (!isHarsh && voice.upperOctaveLevel > 0) {
          // Fade the octave harmonic out on high notes so they don't pierce.
          var harmTrim = freq > 220 ? Math.max(0, 1 - (freq - 220) / 300) : 1;
          if (voice.upperOctaveLevel * harmTrim > 0.01) addOsc("wave", freq * 2, 0, voice.upperOctaveLevel * harmTrim, pan);
        }
      }
      // More oscillators should mean a wider sound, not a louder one.
      mix.gain.value = 1 / Math.sqrt(Math.max(1, levelSq));

      if (uncertain) {
        // Vibrato fades in after the attack; it wobbles around the true pitch.
        var vib = ctx.createOscillator(), depth = ctx.createGain();
        vib.frequency.value = 5.2;
        depth.gain.setValueAtTime(0, t0);
        depth.gain.setTargetAtTime(12, t0 + a, 0.25);
        vib.connect(depth);
        for (var k = 0; k < sources.length; k++) depth.connect(sources[k].detune);
        sources.push(vib);
      }

      var relAt = scheduleEnvelope(noteGain.gain, t0, 0, peak, a, d, s, r, gate);
      scheduleEnvelope(filter.frequency, t0, fClosed, fOpen, a, d, s * 0.7 + 0.1, r, gate);
      var stopAt = relAt + r + 0.15;
      for (var j = 0; j < sources.length; j++) { sources[j].start(t0); sources[j].stop(stopAt); }

      function stopAll(at) {
        for (var i = 0; i < sources.length; i++) { try { sources[i].stop(at); } catch (e) {} }
      }
      function cancel() {
        var now = ctx.currentTime;
        holdParam(voiceOut.gain, now);
        voiceOut.gain.setTargetAtTime(0, now, 0.02);
        stopAll(t0 > now ? now : now + 0.15);  // stopping before the start time means it never plays
      }
      function release() {
        var now = ctx.currentTime;
        if (t0 > now) { cancel(); return; }
        if (now >= relAt) return;  // already releasing
        holdParam(voiceOut.gain, now);
        voiceOut.gain.setTargetAtTime(0, now, Math.max(0.02, r / 5));
        stopAll(now + r + 0.15);
      }
      return { start: t0, end: stopAt, cancel: cancel, release: release };
    }

    // ---- ADSR PING VISUAL OVERLAY ----
    // Draws the note's envelope over the dot. gateMs is how long the note is
    // held, matching playNote: attack, decay, hold at sustain, then release.
    function triggerPing(ev, cx, cy, gateMs) {
      var svg = document.getElementById("waveSvg");
      var ns = "http://www.w3.org/2000/svg";
      var H = WAVE.H, MY = H / 2;
      var A = Math.max(1, state.adsr.a), D = Math.max(1, state.adsr.d), S = state.adsr.s, R = Math.max(1, state.adsr.r);
      var G = Math.max(10, gateMs || 300);
      var totalMs = G + R + 200;
      var overlayWidth = Math.min(280, 140 * (7 - ev.precision));

      function preRelease(e) {
        if (e < A) return e / A;
        if (e < A + D) return 1 - (1 - S) * ((e - A) / D);
        return S;
      }
      var relLevel = preRelease(G);
      function envAt(tFrac) {
        var elapsed = tFrac * totalMs;
        if (elapsed < G) return preRelease(elapsed);
        if (elapsed < G + R) return relLevel * (1 - (elapsed - G) / R);
        return 0;
      }

      var startX = cx - overlayWidth / 2, endX = cx + overlayWidth / 2;
      var peakAmp = Math.abs(MY - cy) * 1.3 + 20;
      var topPts = [];
      for (var i = 0; i <= 80; i++) {
        var f = i / 80;
        topPts.push({ x: startX + f * overlayWidth, y: cy - envAt(f) * peakAmp });
      }
      var outlineD = "M" + startX + "," + cy + " ";
      for (var i2 = 0; i2 < topPts.length; i2++) outlineD += "L" + topPts[i2].x.toFixed(1) + "," + topPts[i2].y.toFixed(1) + " ";
      outlineD += "L" + endX + "," + cy;
      var outline = document.createElementNS(ns, "path");
      outline.setAttribute("d", outlineD);
      outline.setAttribute("fill", "none");
      outline.setAttribute("stroke", "var(--accent-warm)");
      outline.setAttribute("stroke-width", "1.5");
      outline.setAttribute("stroke-dasharray", "3,3");
      outline.setAttribute("opacity", "0");
      svg.appendChild(outline);

      var oscPath = document.createElementNS(ns, "path");
      oscPath.setAttribute("fill", "none");
      oscPath.setAttribute("stroke", "var(--accent-warm)");
      oscPath.setAttribute("stroke-width", "2");
      svg.appendChild(oscPath);

      var start = null;
      function step(ts) {
        if (!start) start = ts;
        var elapsed = ts - start;
        if (elapsed > totalMs + 200) {
          if (outline.parentNode) outline.parentNode.removeChild(outline);
          if (oscPath.parentNode) oscPath.parentNode.removeChild(oscPath);
          return;
        }
        var globalT = Math.min(1, elapsed / totalMs);
        var op = globalT < 0.1 ? globalT * 10 : globalT > 0.9 ? (1 - globalT) * 10 : 1;
        outline.setAttribute("opacity", (op * 0.6).toFixed(2));

        var oscD = "M" + startX + "," + cy + " ";
        var oscPts = 200;
        for (var i3 = 0; i3 <= oscPts; i3++) {
          var f3 = i3 / oscPts;
          var px3 = startX + f3 * overlayWidth;
          if (f3 > globalT * 1.2) break;
          var env = envAt(f3);
          var ph = f3 * 30 + elapsed * 0.012;
          var py3 = cy - env * peakAmp * Math.sin(ph) * (1 - Math.max(0, (f3 - globalT * 1.1) * 5));
          oscD += "L" + px3.toFixed(1) + "," + py3.toFixed(1) + " ";
        }
        oscPath.setAttribute("d", oscD);
        oscPath.setAttribute("opacity", (0.85 - globalT * 0.3).toFixed(2));

        requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    function getCurrent() { for (var i=0;i<ARTWORKS.length;i++) if (ARTWORKS[i].id===state.currentId) return ARTWORKS[i]; return ARTWORKS[0]; }

    function waveSample(type, phase) {
      var p = phase/(Math.PI*2); p = p - Math.floor(p);
      if (type==="sine") return Math.sin(phase);
      if (type==="triangle") { if(p<0.25)return p*4; if(p<0.75)return 2-p*4; return p*4-4; }
      if (type==="sawtooth") return 2*p-1; if (type==="revsaw") return 1-2*p;
      if (type==="square") return p<0.5?1:-1; if (type==="pulse") return p<0.2?1:-1;
      return 0;
    }

    function buildSamples(events, opts) {
      var waveType = (opts && opts.waveType) || state.waveType;
      var drawW = (opts && opts.width) || WAVE.W;
      var t0=events[0].date, t1=events[events.length-1].date, span=t1-t0;
      if (span<=0) span=1;
      var tgt=[];
      for (var k=0;k<events.length;k++) tgt.push({t:events[k].date, a:precisionToAmp(events[k].precision), f:precisionToFreq(events[k].precision), ev:events[k]});

      // Segment lookup with a moving hint: callers sweep t upward, so this
      // is O(1) amortised instead of a scan over every event per sample.
      var segHint=0;
      function findSeg(t) {
        if (t<tgt[segHint].t) segHint=0;
        while (segHint<tgt.length-2 && t>=tgt[segHint+1].t) segHint++;
        return segHint;
      }
      function getEnv(t) {
        if (t<=tgt[0].t) return {a:tgt[0].a, f:tgt[0].f, si:0, sl:0};
        if (t>=tgt[tgt.length-1].t) { var l=tgt.length-1; return {a:tgt[l].a, f:tgt[l].f, si:l-1, sl:0}; }
        var si=findSeg(t);
        var L=tgt[si], R=tgt[si+1], sl=R.t-L.t, fr=(t-L.t)/sl;
        var ma=Math.min(L.a,R.a)*Math.exp(-sl/40);
        var pk=0.2+((L.ev.precision+R.ev.precision)/2-1)/5*0.45;
        var a,f;
        if (fr<pk) { var h=fr/pk, sm=0.5-0.5*Math.cos(Math.PI*h); a=L.a+(ma-L.a)*sm; f=L.f+(R.f-L.f)*sm*0.5; }
        else { var h2=(fr-pk)/(1-pk), sm2=0.5-0.5*Math.cos(Math.PI*h2); a=ma+(R.a-ma)*sm2; f=L.f*(1-sm2*0.5)+R.f*sm2*0.5; }
        return {a:a, f:f, si:si, sl:sl};
      }

      // Sample density follows the drawn width: ~2.5 samples per pixel is
      // beyond what a 1.8px stroke can show, and the count stays bounded.
      var N=Math.max(1500, Math.min(4000, Math.round(drawW*2.5))), out=[];

      // Two-pass phase lock: ensure the wave reaches +1 (peak) at every event time.
      // Pass 1: walk through and accumulate raw phase. At each event boundary, compute
      // what the phase needs to be (pi/2 + 2*pi*k for some k), then distribute the
      // phase correction across the preceding segment so the wave smoothly aligns
      // and lands on the peak exactly when t == event.date.

      // Phase value at which each wave type reaches its maximum (+1).
      // We snap event phases to this offset so dots always sit on the wave's peak.
      function peakPhaseFor(wt) {
        // sine, triangle: peak at pi/2
        // sawtooth (2p-1): peaks as p->1, just before wrap. Use 2*pi - small offset
        // revsaw (1-2p): peaks at p=0 (phase = 2*pi*k)
        // square (1 if p<0.5): plateau across [0, pi); pick pi/4 (mid of high half)
        // pulse (1 if p<0.2): plateau across [0, 0.4*pi); pick 0.2*pi (mid of high portion)
        if (wt === "sine" || wt === "triangle") return Math.PI / 2;
        if (wt === "sawtooth") return 2 * Math.PI - 0.001;
        if (wt === "revsaw")   return 0;
        if (wt === "square")   return Math.PI / 4;
        if (wt === "pulse")    return 0.2 * Math.PI;
        return Math.PI / 2;
      }
      var peakPh = peakPhaseFor(waveType);

      var eventPhases = [peakPh];
      // Raw (unsnapped) phase reached at the end of each segment. Pass 2 reuses
      // this as its once-per-segment snap-correction target instead of
      // re-integrating the whole segment from scratch for every output sample.
      var segRawEnd = [];
      var rawPhase = peakPh;
      var lastT = tgt[0].t;
      for (var ei = 1; ei < tgt.length; ei++) {
        // Integrate raw phase from previous event to this one
        var steps = 80, segPh = rawPhase;
        for (var ss = 0; ss < steps; ss++) {
          var t1raw = lastT + (tgt[ei].t - lastT) * ss / steps;
          var t2raw = lastT + (tgt[ei].t - lastT) * (ss + 1) / steps;
          var midRaw = (t1raw + t2raw) / 2;
          var er = getEnv(midRaw);
          segPh += 2 * Math.PI * er.f * (t2raw - t1raw);
        }
        segRawEnd.push(segPh);
        // Snap forward to the next peakPh + 2*pi*k (so wave peaks at the
        // event). Must round UP, not to nearest: for a short span (e.g. two
        // events barely a few weeks apart) the raw phase gained can be under
        // half a cycle, and rounding to nearest would snap BACKWARD to the
        // same or an earlier peak than the segment's own start. Pass 2's
        // correction term then has to cancel out almost the entire natural
        // phase gain to hit that backward target, which visually freezes the
        // wave for that whole span instead of oscillating through it.
        var target = peakPh + 2 * Math.PI * Math.ceil((segPh - peakPh) / (2 * Math.PI));
        eventPhases.push(target);
        rawPhase = target;
        lastT = tgt[ei].t;
      }

      // Pass 2: fill samples with phase that smoothly lerps to land at each eventPhase.
      // Samples are visited in increasing-t order, so raw phase is accumulated
      // incrementally from the current segment's start (one midpoint step per
      // sample) instead of being re-integrated from scratch for every sample --
      // the previous version ran a 30-step re-integration per sample (~N*30
      // total steps), redoing the same segment-total integral over and over.
      // The once-per-segment snap-correction target now comes from segRawEnd,
      // computed once in pass 1 above.
      var curSegIdx = 0, accPhase = eventPhases[0], accT = t0;
      for (var i=0;i<N;i++) {
        var x=i/(N-1), t=t0+x*span, e=getEnv(t);
        // Find which segment we're in
        var segIdx = e.si;
        if (t >= tgt[tgt.length-1].t) segIdx = tgt.length - 2;
        if (segIdx < 0) segIdx = 0;

        if (segIdx !== curSegIdx) {
          curSegIdx = segIdx;
          accPhase = eventPhases[segIdx];
          accT = tgt[segIdx].t;
        }
        if (t > accT) {
          var emid = getEnv((accT + t) / 2);
          accPhase += 2 * Math.PI * emid.f * (t - accT);
          accT = t;
        }

        var segL = tgt[segIdx], segR = tgt[Math.min(segIdx + 1, tgt.length - 1)];
        var segLen = segR.t - segL.t;
        if (segLen <= 0) segLen = 1;
        var fr = (t - segL.t) / segLen;
        if (fr < 0) fr = 0; if (fr > 1) fr = 1;
        // Correction: shift so that at fr=1 we land on eventPhases[segIdx+1]
        var correction = (eventPhases[segIdx + 1] - segRawEnd[segIdx]) * fr;
        var ph = accPhase + correction;

        // Nearest event is one of the two bounding this segment.
        var bv=tgt[e.si], av=tgt[Math.min(e.si+1,tgt.length-1)];
        var near=(Math.abs(t-av.t)<Math.abs(t-bv.t))?av:bv;
        var gap=(e.sl>80)&&((bv.ev.precision+av.ev.precision)/2<=1.5);
        // Mark samples on the segment going INTO an event whose linkedToPrevious=false
        // as uncertain. The destination event is av.ev (the next event in the pair).
        var uncertain = av.ev && av.ev.linkedToPrevious === false;
        var y=gap?0:waveSample(waveType,ph)*e.a;
        // Reduce amplitude for uncertain segments so they read as quieter / less
        // confident -- eased via fr (0 at the segment start, 1 at its end) so
        // the dip bottoms out at 45% in the middle but returns to 100% at both
        // boundaries. A flat 0.45 multiplier would snap to a different
        // amplitude right at the edge, breaking the line's visual continuity
        // with whatever segment (solid or dashed) sits next to it.
        if (uncertain) y *= 1 - 0.55 * Math.sin(Math.PI * fr);
        out.push({x:x, y:y, a:e.a, gap:gap, uncertain:uncertain, ev:near.ev, ph:ph, t:t});
      }

      // Store envelope amplitude at each event time for dot placement
      // The envelope is exact at an event's own time, so evaluate it directly
      // instead of searching every sample for the closest x.
      segHint=0;
      for (var e2=0;e2<events.length;e2++) {
        events[e2]._waveEnv = getEnv(events[e2].date).a;  // envelope height (always positive, encodes precision)
      }
      return out;
    }

    // ---- RENDER WAVE (no fill, no breathing wobble) ----
    function renderWave() {
      var svg = document.getElementById("waveSvg");
      svg.innerHTML = "";
      measureWave();
      var W=WAVE.W, H=WAVE.H, padX=30, padY=34;
      var ns="http://www.w3.org/2000/svg";
      var art=getCurrent(), events=art.events;
      document.getElementById("waveTitle").textContent = art.title;
      document.getElementById("waveSubtitle").textContent = (art.artist||"")+(art.when?" \u00b7 "+art.when:"");
      if (events.length<2) return;
      var t0=events[0].date, t1=events[events.length-1].date, span=t1-t0;
      var midY=H/2, ampScale=(H/2)-padY;

      // Grid
      var tickStep=span>200?100:span>80?50:span>30?10:5;
      var startTick=Math.ceil(t0/tickStep)*tickStep;
      for (var tv=startTick;tv<=t1;tv+=tickStep) {
        var tx=padX+((tv-t0)/span)*(W-padX*2);
        var gl=document.createElementNS(ns,"line");
        gl.setAttribute("x1",tx); gl.setAttribute("x2",tx);
        gl.setAttribute("y1",padY*0.4); gl.setAttribute("y2",H-padY*0.5);
        gl.setAttribute("stroke","var(--line)"); gl.setAttribute("stroke-width","1"); gl.setAttribute("stroke-dasharray","2,4");
        svg.appendChild(gl);
      }
      var ax=document.createElementNS(ns,"line");
      ax.setAttribute("x1",padX); ax.setAttribute("x2",W-padX);
      ax.setAttribute("y1",midY); ax.setAttribute("y2",midY);
      ax.setAttribute("stroke","var(--line)"); ax.setAttribute("stroke-width","1"); ax.setAttribute("stroke-dasharray","3,4");
      svg.appendChild(ax);

      var samples=buildSamples(events);
      var segments=[], cur=null;
      for (var i=0;i<samples.length;i++) {
        var s=samples[i];
        // Start a new segment when gap status OR uncertain status changes
        if (!cur || cur.gap!==s.gap || cur.uncertain!==s.uncertain) {
          cur={gap:s.gap, uncertain:s.uncertain, points:[]};
          segments.push(cur);
        }
        cur.points.push(s);
      }

      // Wave lines only (no fill)
      for (var k=0;k<segments.length;k++) {
        var seg=segments[k], d="";
        for (var m=0;m<seg.points.length;m++) {
          var sp=seg.points[m];
          d += (m===0?"M":"L") + (padX+sp.x*(W-padX*2)).toFixed(1) + "," + (midY-sp.y*ampScale).toFixed(1) + " ";
        }
        var path=document.createElementNS(ns,"path");
        path.setAttribute("d",d); path.setAttribute("fill","none");
        // Three visual states:
        //   gap (sparse + low precision): faded, dashed flat segment
        //   uncertain (period-separator in provenance): dashed, faded, still oscillating
        //   normal: solid accent line
        if (seg.gap) {
          path.setAttribute("stroke","var(--text-faint)");
          path.setAttribute("stroke-width","1");
          path.setAttribute("stroke-dasharray","4,4");
        } else if (seg.uncertain) {
          path.setAttribute("stroke","var(--accent)");
          path.setAttribute("stroke-width","1.4");
          path.setAttribute("stroke-dasharray","5,4");
          path.setAttribute("stroke-opacity","0.55");
        } else {
          path.setAttribute("stroke","var(--accent)");
          path.setAttribute("stroke-width","1.8");
        }
        path.setAttribute("stroke-linejoin","round");
        svg.appendChild(path);
      }

      // Year labels
      for (var tv2=startTick;tv2<=t1;tv2+=tickStep) {
        var tx2=padX+((tv2-t0)/span)*(W-padX*2);
        var pr=document.createElementNS(ns,"rect");
        pr.setAttribute("x",tx2-15); pr.setAttribute("y",H-18); pr.setAttribute("width","30"); pr.setAttribute("height","14"); pr.setAttribute("rx","3");
        pr.setAttribute("fill","var(--panel)"); pr.setAttribute("opacity","0.92"); svg.appendChild(pr);
        var lb=document.createElementNS(ns,"text");
        lb.setAttribute("x",tx2); lb.setAttribute("y",H-7); lb.setAttribute("text-anchor","middle");
        lb.setAttribute("font-size","10"); lb.setAttribute("font-weight","500"); lb.setAttribute("fill","var(--text-faint)");
        lb.textContent = String(Math.round(tv2)); svg.appendChild(lb);
      }

      // Dots on wave line + radiating rings
      state.dotPositions = [];  // [{ev, cx, cy}] for the play sequence

      // Compute each event's natural (unclustered) position first.
      var dotSpecs = [];
      for (var e0=0;e0<events.length;e0++) {
        var ev0=events[e0];
        var ex0=padX+((ev0.date-t0)/span)*(W-padX*2);
        // Place dot at envelope amplitude -- always positive, encodes precision as height
        var ey0=midY-(ev0._waveEnv!==undefined?ev0._waveEnv:precisionToAmp(ev0.precision))*ampScale;
        dotSpecs.push({ ev: ev0, ex: ex0, ey: ey0 });
      }

      // Events within about a day of each other land at (near-)identical x no
      // matter the zoom level -- x is a deterministic function of date, so
      // zooming in can never separate true same-day events. Stack such a
      // cluster vertically instead (events arrive here already date-sorted)
      // so every member still gets its own clickable dot rather than
      // silently overlapping with only the topmost one reachable.
      var ONE_DAY = 1 / 365;
      var CLUSTER_SPACING = 15;  // > hit-circle radius (13) so neighbors don't overlap
      for (var ci = 0; ci < dotSpecs.length; ) {
        var cj = ci + 1;
        while (cj < dotSpecs.length && dotSpecs[cj].ev.date - dotSpecs[cj - 1].ev.date < ONE_DAY) cj++;
        var clusterSize = cj - ci;
        if (clusterSize > 1) {
          var baseEy = dotSpecs[ci].ey;
          for (var cm = 0; cm < clusterSize; cm++) {
            var offset = (cm - (clusterSize - 1) / 2) * CLUSTER_SPACING;
            dotSpecs[ci + cm].ey = Math.max(padY * 0.6, Math.min(H - padY * 0.6, baseEy + offset));
          }
        }
        ci = cj;
      }

      for (var e=0;e<dotSpecs.length;e++) {
        var ev=dotSpecs[e].ev, ex=dotSpecs[e].ex, ey=dotSpecs[e].ey;
        state.dotPositions.push({ ev: ev, cx: ex, cy: ey });
        var hit=document.createElementNS(ns,"circle");
        hit.setAttribute("cx",ex); hit.setAttribute("cy",ey); hit.setAttribute("r","13"); hit.setAttribute("fill","transparent"); hit.style.cursor="pointer";
        var dot=document.createElementNS(ns,"circle");
        dot.setAttribute("cx",ex); dot.setAttribute("cy",ey); dot.setAttribute("r","4.5"); dot.setAttribute("fill","var(--accent)"); dot.setAttribute("stroke","none"); dot.style.cursor="pointer";
        // Tagged so the reveal animation can keep dots outside the clip.
        hit.setAttribute("class","ev-hit"); dot.setAttribute("class","ev-dot");
        // Keyboard: each event is a focusable button; arrows step through them.
        hit.setAttribute("tabindex","0"); hit.setAttribute("role","button");
        hit.setAttribute("aria-label", ev.owner + ", " + ev.place + ", " + fmtDate(ev.date, ev.precision));

        (function(ev2,cx,cy,evIdx) {
          function showDetail() {
            document.getElementById("detail").innerHTML = eventDetailHTML(ev2);
            if (state.waveCursor) state.waveCursor.detailByCursor = false;
          }
          function onHover() { showDetail(); }
          function onClick() {
            // Route through triggerEventPing so the map marker also pulses
            triggerEventPing(evIdx);
          }
          hit.onmouseenter=onHover; hit.onclick=onClick; hit.onfocus=showDetail;
          dot.onmouseenter=onHover; dot.onclick=onClick;
          hit.onkeydown=function(k) {
            if (k.key === "Enter" || k.key === " ") { k.preventDefault(); onClick(); return; }
            if (k.key === "ArrowRight" || k.key === "ArrowLeft") {
              k.preventDefault();
              var hits = svg.querySelectorAll(".ev-hit");
              var n = evIdx + (k.key === "ArrowRight" ? 1 : -1);
              if (hits[n]) hits[n].focus();
            }
          };
        })(ev,ex,ey,e);

        svg.appendChild(dot); svg.appendChild(hit);
      }

      // Hover time cursor: hairline + year chip, kept below the dots so they
      // stay clickable. Driven by the pointer handler installed further down.
      var cur=document.createElementNS(ns,"g"); cur.setAttribute("class","wave-cursor"); cur.style.display="none";
      var cl=document.createElementNS(ns,"line"); cl.setAttribute("y1","18"); cl.setAttribute("y2",H-padY*0.5);
      var cb=document.createElementNS(ns,"rect"); cb.setAttribute("y","2"); cb.setAttribute("height","15"); cb.setAttribute("rx","3"); cb.setAttribute("width","36");
      var ct=document.createElementNS(ns,"text"); ct.setAttribute("y","13"); ct.setAttribute("text-anchor","middle");
      cur.appendChild(cl); cur.appendChild(cb); cur.appendChild(ct);
      var firstDotEl=svg.querySelector(".ev-dot");
      if (firstDotEl) svg.insertBefore(cur, firstDotEl); else svg.appendChild(cur);
      state.waveCursor={ g:cur, line:cl, box:cb, text:ct, t0:t0, span:span, padX:padX, W:W, events:events, detailByCursor:false };

      // Sync the viewBox with the measured size (and any active zoom/pan).
      applyWaveZoom();
    }

    // ---- ANIMATION ----
    function stopAllAnim() {
      if (state.revealRaf) { cancelAnimationFrame(state.revealRaf); state.revealRaf=null; }
      // Drop any half-way reveal curtain so an interrupted reveal never
      // leaves part of the wave covered.
      var svg=document.getElementById("waveSvg");
      if (svg) { var cs=svg.querySelectorAll(".reveal-curtain"); for (var i=0;i<cs.length;i++) cs[i].parentNode.removeChild(cs[i]); }
    }

    function startRevealThenAnim() {
      stopAllAnim();
      var W=WAVE.W, H=WAVE.H;
      var svg=document.getElementById("waveSvg"), ns="http://www.w3.org/2000/svg";
      // Left-to-right reveal: an opaque panel-coloured "curtain" rect sits
      // above the wave/grid/labels and below the dots, and slides off to the
      // right. A plain rect is used instead of a <clipPath> because Chrome
      // intermittently painted a stale (empty) clip on first render, hiding
      // the wave until something else forced a repaint.
      var curtain=document.createElementNS(ns,"rect");
      curtain.setAttribute("class","reveal-curtain");
      curtain.setAttribute("x","0"); curtain.setAttribute("y","0");
      curtain.setAttribute("width",W); curtain.setAttribute("height",H);
      curtain.setAttribute("fill","var(--panel)");
      curtain.style.pointerEvents="none";
      var firstDot=svg.querySelector(".ev-dot, .ev-hit");
      if (firstDot) svg.insertBefore(curtain, firstDot); else svg.appendChild(curtain);

      var rd=3700, rs=null;
      function finish() {
        state.revealRaf=null;
        clearTimeout(failsafe);
        if (curtain.parentNode) curtain.parentNode.removeChild(curtain);
      }
      function revStep(ts) {
        if(!rs) rs=ts;
        var t=Math.min(1,(ts-rs)/rd);
        var x=t*W;
        curtain.setAttribute("x",x.toFixed(1));
        curtain.setAttribute("width",Math.max(0,W-x).toFixed(1));
        if (t<1) { state.revealRaf=requestAnimationFrame(revStep); }
        else finish();
      }
      // Animation frames are throttled or paused in background tabs; make
      // sure the curtain is gone by the time the reveal should have ended
      // regardless, so the wave is never left covered.
      var failsafe=setTimeout(finish, rd+600);
      state.revealRaf=requestAnimationFrame(revStep);
    }

    // ---- TABS ----
    function renderSamplePicker() {
      var sel = document.getElementById("sampleSelect");
      if (!sel) return;
      var prev = sel.value;
      sel.innerHTML = "";
      var builtinIds = { monet_normandy: 1, david_napoleon: 1, rembrandt_1660: 1 };
      var placeholder = document.createElement("option");
      placeholder.value = ""; placeholder.textContent = "Choose a sample...";
      placeholder.disabled = true;
      sel.appendChild(placeholder);
      for (var i = 0; i < ARTWORKS.length; i++) {
        var a = ARTWORKS[i];
        if (!builtinIds[a.id]) continue;
        var opt = document.createElement("option");
        opt.value = a.id; opt.textContent = a.title;
        if (a.id === state.currentId) opt.selected = true;
        sel.appendChild(opt);
      }
      // If current is not a built-in (imported), select placeholder
      if (!builtinIds[state.currentId]) placeholder.selected = true;
      sel.onchange = function() {
        if (sel.value && sel.value !== state.currentId) {
          state.currentId = sel.value;
          renderAll();
        }
      };
    }

    // Update the small context label in the tab bar with the current artwork
    function renderTabContext() {
      var el = document.getElementById("tabContext");
      if (!el) return;
      var art = getCurrent();
      var parts = [];
      if (art.title) parts.push(art.title);
      if (art.artist) parts.push(art.artist);
      if (art.when) parts.push(art.when);
      el.textContent = parts.join(" \u00b7 ");
    }

    // Show map state hint in waveform tab so user knows status without switching
    function renderMapMiniStatus() {
      var el = document.getElementById("mapMiniStatus");
      if (!el) return;
      var art = getCurrent();
      var total = 0;
      for (var i = 0; i < art.events.length; i++) {
        if (placeCoords(art.events[i].place)) total++;
      }
      var revealed = state.mapMarkers ? state.mapMarkers.length : 0;
      if (total === 0) {
        el.textContent = "";
      } else {
        el.textContent = revealed + " of " + total + " location" + (total === 1 ? "" : "s") + " on map";
      }
    }

    // ---- WAVE PICKER ----
    function waveIcon(type) {
      var p={sine:"M0,8 C3.5,1 7,1 10.5,8 C14,15 17.5,15 21,8 C24.5,1 28,1 28,8",triangle:"M0,8 L7,1 L14,15 L21,1 L28,8",sawtooth:"M0,15 L7,1 L7,15 L14,1 L14,15 L21,1 L21,15 L28,1",revsaw:"M0,1 L7,15 L7,1 L14,15 L14,1 L21,15 L21,1 L28,15",square:"M0,12 L0,4 L7,4 L7,12 L14,12 L14,4 L21,4 L21,12 L28,12 L28,4",pulse:"M0,12 L0,4 L4,4 L4,12 L11,12 L11,4 L15,4 L15,12 L22,12 L22,4 L26,4 L26,12 L28,12"};
      return '<svg style="width:20px;height:12px;vertical-align:middle;" viewBox="0 0 28 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="'+p[type]+'"/></svg>';
    }
    function renderWavePicker() {
      var el=document.getElementById("wavePicker"); el.innerHTML="";
      var types=[["sine","Sine"],["triangle","Tri"],["sawtooth","Saw"],["revsaw","Rev"],["square","Sq"],["pulse","Pulse"]];
      for (var i=0;i<types.length;i++) {
        var t=types[i], s=document.createElement("button");
        s.type="button";
        s.className="pill"+(state.waveType===t[0]?" active":"");
        s.setAttribute("aria-pressed", state.waveType===t[0] ? "true" : "false");
        s.innerHTML=waveIcon(t[0])+" "+t[1];
        s.onclick=(function(typ){return function(){state.waveType=typ;savePref("waveType",typ);renderWavePicker();renderAll();};})(t[0]);
        el.appendChild(s);
      }
    }

    // ---- STATS ----
    function renderStats() {
      var row=document.getElementById("statsRow"); row.innerHTML="";
      var art=getCurrent(), ev=art.events, span=ev.length>0?ev[ev.length-1].date-ev[0].date:0, avgP=0, lg=0;
      for (var i=0;i<ev.length;i++) avgP+=ev[i].precision; avgP=ev.length?avgP/ev.length:0;
      for (var j=1;j<ev.length;j++) { var g=ev[j].date-ev[j-1].date; if(g>lg)lg=g; }
      var stats=[["Span",Math.round(span)+" yrs"],["Events",String(ev.length)],["Avg precision",avgP.toFixed(2)+" ("+precisionLabel(Math.round(avgP))+")"],["Largest gap",Math.round(lg)+" yrs"]];
      for (var s=0;s<stats.length;s++) {
        var div=document.createElement("div"); div.className="stat";
        div.innerHTML="<div class='stat-label'>"+stats[s][0]+"</div><div class='stat-val'>"+stats[s][1]+"</div>";
        row.appendChild(div);
      }
    }

    // ---- MAP ----
    // CARTO basemap API key. Keyless Carto tiles are watermarked "API KEY
    // REQUIRED"; with the key the raster styles are served from
    // basemaps.cartocdn.com/rastertiles/<style>/... unwatermarked.
    var CARTO_KEY = "cb1_5n0e_1_d5041d15a403875a1f3f6a8c";
    var CARTO_ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>';
    function cartoUrl(style) {
      return "https://basemaps.cartocdn.com/rastertiles/" + style + "/{z}/{x}/{y}{r}.png" + (CARTO_KEY ? "?key=" + CARTO_KEY : "");
    }
    var BASEMAPS = {
      osm: {
        url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 18,
        nativeDark: false, noInvert: false
      },
      voyager: {
        url: cartoUrl("voyager"),
        attribution: CARTO_ATTR,
        maxZoom: 19,
        nativeDark: false, noInvert: false
      },
      positron: {
        url: cartoUrl("light_all"),
        attribution: CARTO_ATTR,
        maxZoom: 19,
        nativeDark: false, noInvert: false
      },
      darkmatter: {
        url: cartoUrl("dark_all"),
        attribution: CARTO_ATTR,
        maxZoom: 19,
        nativeDark: true, noInvert: false
      },
      toner: {
        url: "https://tiles.stadiamaps.com/tiles/stamen_toner/{z}/{x}/{y}{r}.png",
        attribution: '&copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://www.stamen.com/" target="_blank">Stamen Design</a> &copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
        maxZoom: 18,
        nativeDark: false, noInvert: false
      },
      watercolor: {
        url: "https://tiles.stadiamaps.com/tiles/stamen_watercolor/{z}/{x}/{y}.jpg",
        attribution: '&copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://www.stamen.com/" target="_blank">Stamen Design</a> &copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
        maxZoom: 16,
        nativeDark: false, noInvert: true  // watercolor's aesthetic shouldn't be inverted
      }
    };

    function applyBasemapClasses(name) {
      var el = document.getElementById("provenanceMap");
      if (!el) return;
      var bm = BASEMAPS[name];
      el.classList.toggle("basemap-native-dark", !!(bm && bm.nativeDark));
      el.classList.toggle("basemap-no-invert", !!(bm && bm.noInvert));
    }

    function switchBasemap(name) {
      if (!state.map) return;
      var bm = BASEMAPS[name] || BASEMAPS.osm;
      if (state.mapTileLayer) state.map.removeLayer(state.mapTileLayer);
      var opts = { attribution: bm.attribution, maxZoom: bm.maxZoom };
      if (bm.subdomains) opts.subdomains = bm.subdomains;
      state.mapTileLayer = L.tileLayer(bm.url, opts).addTo(state.map);
      state.basemap = name;
      applyBasemapClasses(name);
    }

    // Leaflet is only fetched when the map is about to be shown. The CSS is
    // inserted BEFORE styles.css so the app's popup/marker overrides keep
    // precedence, exactly as when both were static <link>s.
    var LEAFLET_JS  = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    var LEAFLET_CSS = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    var LEAFLET_JS_SRI  = "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=";
    var LEAFLET_CSS_SRI = "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=";
    var _leafletPromise = null;
    function ensureLeaflet() {
      if (typeof L !== "undefined") return Promise.resolve();
      if (_leafletPromise) return _leafletPromise;
      _leafletPromise = new Promise(function(resolve, reject) {
        var link = document.createElement("link");
        link.rel = "stylesheet"; link.href = LEAFLET_CSS;
        link.integrity = LEAFLET_CSS_SRI; link.crossOrigin = "";
        var appStyles = document.getElementById("appStyles");
        if (appStyles && appStyles.parentNode) appStyles.parentNode.insertBefore(link, appStyles);
        else document.head.appendChild(link);
        var s = document.createElement("script");
        s.src = LEAFLET_JS; s.integrity = LEAFLET_JS_SRI; s.crossOrigin = ""; s.async = true;
        s.onload = function() { resolve(); };
        s.onerror = function() { _leafletPromise = null; reject(new Error("Leaflet failed to load")); };
        document.head.appendChild(s);
      }).then(function() {
        // First-time setup: build the map and catch up on anything the user
        // already pinged while only the waveform was showing.
        if (!state.map) {
          resetMap();
          for (var k in state.pingedIdx) {
            if (state.pingedIdx.hasOwnProperty(k)) revealMarker(+k);
          }
          if (state.showRoute) drawAllRouteSegments(false);
        }
      });
      return _leafletPromise;
    }
    // Fetch on intent, before the click lands, so the switch feels instant.
    (function() {
      var btns = document.querySelectorAll('.view-btn[data-view="map"], .view-btn[data-view="both"]');
      function warm() { ensureLeaflet().then(null, function() {}); }
      for (var i = 0; i < btns.length; i++) {
        btns[i].addEventListener("pointerenter", warm);
        btns[i].addEventListener("focus", warm);
        btns[i].addEventListener("touchstart", warm, { passive: true });
      }
    })();

    function initMap() {
      if (state.map || typeof L === "undefined") return;
      var el = document.getElementById("provenanceMap");
      if (!el) return;
      state.map = L.map(el, {
        zoomControl: true,
        attributionControl: true,
        scrollWheelZoom: false
      }).setView([45, 10], 3);
      switchBasemap(state.basemap || "osm");

      // Custom SVG overlay for route paths, rendered via Leaflet's own pane
      // system rather than appended as a raw sibling of the map container.
      // A plain sibling's z-index is compared against Leaflet's *entire*
      // .leaflet-map-pane wrapper (which has no z-index of its own), not
      // against the individual markerPane (600) inside it -- so it was
      // winning that comparison and drawing over every marker regardless of
      // the number chosen here. A real Leaflet pane is a true sibling of
      // markerPane inside that same wrapper, where z-index actually applies.
      // We reproject route lat/lngs to container-pixel coordinates on every view change.
      var routePane = state.map.createPane("pwRouteLines");
      routePane.style.zIndex = 450;  // above tiles/overlayPane (400), below markers (600)
      routePane.style.pointerEvents = "none";
      var ns = "http://www.w3.org/2000/svg";
      var routeSvg = document.createElementNS(ns, "svg");
      routeSvg.setAttribute("class", "pw-route-overlay");
      routeSvg.style.position = "absolute";
      routeSvg.style.top = "0";
      routeSvg.style.left = "0";
      routeSvg.style.width = "100%";
      routeSvg.style.height = "100%";
      routeSvg.style.pointerEvents = "none";
      routeSvg.style.overflow = "visible";
      routePane.appendChild(routeSvg);
      state.routeSvg = routeSvg;

      // Pan and move events: instant projection updates (no transition, no lag).
      // The path tracks the cursor in real-time.
      state.map.on("move viewreset resize", reprojectAllRoutes);

      // Zoom is animated by Leaflet over 250ms with cubic-bezier(0,0,0.25,1).
      // We mirror that animation on the path d attribute. The flow:
      //   1. zoomstart: add .zooming class so CSS transition kicks in
      //   2. zoomanim: reproject to the TARGET zoom level immediately --
      //      the CSS transition then animates from current d to target d
      //      in sync with Leaflet's tile transform.
      //   3. zoomend: remove .zooming class (so pan stays transition-free),
      //      and reproject once more to ensure we land exactly on the final
      //      projection (no drift).
      state.map.on("zoomstart", function() {
        if (state.routeSvg) state.routeSvg.classList.add("zooming");
      });
      // zoomanim fires once at the start of zoom with target view info.
      // Reproject using the target center/zoom so the CSS transition has a
      // destination to animate toward.
      state.map.on("zoomanim", function(e) {
        if (!state.routeSvg) return;
        var targetCenter = e.center;
        var targetZoom = e.zoom;
        // Must produce LAYER points (relative to .leaflet-map-pane's
        // untransformed origin), matching reprojectRoute and how the pane
        // system positions everything else -- this used to manually compute
        // a container-relative point (project() offset by where the target
        // center falls, centered on the viewport), which was correct back
        // when routeSvg was appended directly to the map container. Now that
        // it lives in a real Leaflet pane, container points here fight the
        // pane's own transform during the animation: the line tracks a
        // slightly wrong path for the whole 250ms, then jumps to the correct
        // spot at zoomend once reprojectAllRoutes runs -- that jump is the
        // "lift and settle". _getNewPixelOrigin gives the pixel origin the
        // map WOULD have at the target center/zoom, the same building block
        // Leaflet's own layers use to implement zoom-animated repositioning.
        var newPixelOrigin = state.map._getNewPixelOrigin(targetCenter, targetZoom);
        for (var i = 0; i < state.routeSegments.length; i++) {
          var rec = state.routeSegments[i];
          if (!rec.pathEl || !rec.fromLatLng || !rec.toLatLng) continue;
          var p1 = state.map.project(L.latLng(rec.fromLatLng[0], rec.fromLatLng[1]), targetZoom)._subtract(newPixelOrigin);
          var p2 = state.map.project(L.latLng(rec.toLatLng[0], rec.toLatLng[1]), targetZoom)._subtract(newPixelOrigin);
          rec.pathEl.setAttribute("d", bowPathD([p1.x, p1.y], [p2.x, p2.y], rec.ampFrac));
        }
      });
      state.map.on("zoomend", function() {
        // Reproject once more using the now-current projection (handles any drift)
        reprojectAllRoutes();
        // After the transition finishes, remove the .zooming class so pan stays instant.
        // Match the transition duration (250ms) plus a small buffer.
        setTimeout(function() {
          if (state.routeSvg) state.routeSvg.classList.remove("zooming");
        }, 280);
      });

      reprojectAllRoutes();
    }

    // Map status line lives in the sidebar AND the map pane header.
    function setMapStatus(msg) {
      var a = document.getElementById("mapStatus"); if (a) a.textContent = msg;
      var b = document.getElementById("mapPaneStatus"); if (b) b.textContent = msg;
    }

    function clearMapMarkers() {
      if (!state.map) return;
      for (var i = 0; i < state.mapMarkers.length; i++) {
        state.map.removeLayer(state.mapMarkers[i].marker);
      }
      state.mapMarkers = [];
      clearContextMarkers();
      clearRouteSegments();
    }

    function clearContextMarkers() {
      if (!state.map) return;
      for (var i = 0; i < state.contextMarkers.length; i++) {
        state.map.removeLayer(state.contextMarkers[i].marker);
      }
      state.contextMarkers = [];
    }

    // Walk every event of the current artwork and collect ALL place names
    // mentioned -- primary `place` plus any `places` array entries from the
    // prov parser, plus any `additionalPlaces` scanned from the raw input text.
    // Place each unique location as a small "context" marker on the map so the
    // geographic footprint is visible regardless of whether a place is tied
    // to a transfer event.
    function revealAllContextPlaces() {
      if (!state.map) return;
      clearContextMarkers();
      if (!state.showContext) return;
      var art = getCurrent();
      // Collect every unique normalized place from events
      var seen = {};
      var allPlaces = [];
      function tryAdd(p) {
        if (!p) return;
        var key = normalizePlace(p);
        if (!key || seen[key]) return;
        seen[key] = true;
        allPlaces.push(p);
      }
      for (var i = 0; i < art.events.length; i++) {
        var ev = art.events[i];
        tryAdd(ev.place);
        if (ev.places && ev.places.length) {
          for (var pp = 0; pp < ev.places.length; pp++) tryAdd(ev.places[pp]);
        }
      }
      // Add places scanned from the raw provenance text (no event date attached)
      if (art.additionalPlaces && art.additionalPlaces.length) {
        for (var ap = 0; ap < art.additionalPlaces.length; ap++) {
          tryAdd(art.additionalPlaces[ap]);
        }
      }
      // For each, resolve coords. Sync via PLACE_COORDS first; async via Nominatim.
      for (var k = 0; k < allPlaces.length; k++) {
        addContextMarkerFor(allPlaces[k]);
      }
    }

    function addContextMarkerFor(placeName) {
      if (!state.map || !placeName) return;
      var coords = placeCoords(placeName);
      if (coords) {
        spawnContextMarker(placeName, coords);
      } else {
        geocodePlace(placeName, function(c) {
          if (c) spawnContextMarker(placeName, c);
        });
      }
    }

    function spawnContextMarker(name, coords) {
      if (!state.map) return;
      // Skip if a regular event marker already exists at this place
      for (var i = 0; i < state.mapMarkers.length; i++) {
        var ep = state.mapMarkers[i].ev && state.mapMarkers[i].ev.place;
        if (ep && normalizePlace(ep) === normalizePlace(name)) return;
        // Also check by coords
        var ec = state.mapMarkers[i].coords;
        if (ec && Math.abs(ec[0] - coords[0]) < 0.01 && Math.abs(ec[1] - coords[1]) < 0.01) return;
      }
      // Skip duplicates among context markers (by name OR by coords)
      for (var j = 0; j < state.contextMarkers.length; j++) {
        if (normalizePlace(state.contextMarkers[j].name) === normalizePlace(name)) return;
        var cc = state.contextMarkers[j].coords;
        if (cc && Math.abs(cc[0] - coords[0]) < 0.01 && Math.abs(cc[1] - coords[1]) < 0.01) return;
      }
      var icon = L.divIcon({
        className: "pw-context-marker-wrap",
        html: '<div class="pw-context-marker" title="' + name.replace(/"/g, "&quot;") + '"></div>',
        iconSize: [10, 10],
        iconAnchor: [5, 5]
      });
      var marker = L.marker(coords, { icon: icon, interactive: true }).addTo(state.map);
      marker.bindTooltip(name, { direction: "top", offset: [0, -6] });
      state.contextMarkers.push({ name: name, marker: marker, coords: coords });
    }

    function clearRouteSegments() {
      for (var i = 0; i < state.routeSegments.length; i++) {
        var rec = state.routeSegments[i];
        if (rec.pathEl && rec.pathEl.parentNode) {
          rec.pathEl.parentNode.removeChild(rec.pathEl);
        }
        // Legacy: support polyline-based segments if any happen to be around
        if (rec.polyline && state.map) {
          try { state.map.removeLayer(rec.polyline); } catch (e) {}
        }
      }
      state.routeSegments = [];
    }

    // Build a gently bowed line between two points, like a flight path -- a
    // single continuous cubic Bezier, computed directly in PIXEL space from
    // the two endpoints' current projected positions. Earlier versions built
    // this as ~90 lat/lng points sampled along the bow and reprojected
    // point-by-point (first as a sine-wave ripple, then as a plain bow fit
    // with a spline) -- but the Mercator projection distorts distance
    // non-uniformly with latitude, so evenly-spaced lat/lng samples don't
    // stay evenly spaced once projected to pixels. Feeding that into ANY
    // spline (even a proper Catmull-Rom one) can still visibly waver, because
    // the distortion is already baked into the input points before the spline
    // ever runs. A single analytic bezier computed AFTER projection has
    // nothing to fit or wobble -- it's mathematically one smooth curve by
    // construction, at any zoom or projection.
    //
    // p1/p2 are pixel points; ampFrac is the bow height as a fraction of the
    // on-screen distance between them (reflects destination precision --
    // precise = flatter/more confident, consistent with the waveform's own
    // amplitude encoding). Control points sit symmetrically at 1/3 and 2/3
    // along the baseline, offset perpendicular by the same amount, giving an
    // even, professional-looking single hump.
    function bowBezierControls(p1, p2, ampFrac) {
      var dx = p2[0] - p1[0], dy = p2[1] - p1[1];
      var dist = Math.sqrt(dx * dx + dy * dy) || 1;
      var perpX = -dy / dist, perpY = dx / dist;
      var amp = dist * ampFrac;
      return {
        c1: [p1[0] + dx / 3 + perpX * amp, p1[1] + dy / 3 + perpY * amp],
        c2: [p1[0] + dx * 2 / 3 + perpX * amp, p1[1] + dy * 2 / 3 + perpY * amp]
      };
    }
    function bowPathD(p1, p2, ampFrac) {
      var ctrl = bowBezierControls(p1, p2, ampFrac);
      return "M" + p1[0].toFixed(2) + "," + p1[1].toFixed(2) +
             " C" + ctrl.c1[0].toFixed(2) + "," + ctrl.c1[1].toFixed(2) +
             " " + ctrl.c2[0].toFixed(2) + "," + ctrl.c2[1].toFixed(2) +
             " " + p2[0].toFixed(2) + "," + p2[1].toFixed(2);
    }
    // Approximate the bow's on-screen length by sampling along the curve --
    // used only to size the draw-in dash animation, not the rendered shape.
    function bowArcLength(p1, p2, ampFrac) {
      var ctrl = bowBezierControls(p1, p2, ampFrac);
      var samples = 16, len = 0, prev = p1;
      for (var i = 1; i <= samples; i++) {
        var t = i / samples, mt = 1 - t;
        var x = mt*mt*mt*p1[0] + 3*mt*mt*t*ctrl.c1[0] + 3*mt*t*t*ctrl.c2[0] + t*t*t*p2[0];
        var y = mt*mt*mt*p1[1] + 3*mt*mt*t*ctrl.c1[1] + 3*mt*t*t*ctrl.c2[1] + t*t*t*p2[1];
        len += Math.sqrt(Math.pow(x - prev[0], 2) + Math.pow(y - prev[1], 2));
        prev = [x, y];
      }
      return len;
    }

    // Reproject one route segment's stored lat/lng endpoints to pixel space
    // and rebuild its <path> d attribute as a single fresh bow bezier.
    function reprojectRoute(rec) {
      if (!rec || !rec.pathEl || !rec.fromLatLng || !rec.toLatLng || !state.map) return;
      // Custom Leaflet panes have no intrinsic size (they're meant to hold
      // individually-positioned point content, not act like a sized canvas),
      // so routeSvg's CSS width/height:100% resolves against nothing and
      // collapses to 0x0 -- invisible, even though the path data below is
      // perfectly valid. Give it explicit pixel dimensions matching the map's
      // current size every time we reproject, since that size changes on pan/
      // zoom/resize.
      if (state.routeSvg) {
        var mapSize = state.map.getSize();
        state.routeSvg.style.width = mapSize.x + "px";
        state.routeSvg.style.height = mapSize.y + "px";
      }
      // Use layer points, not container points. Container points are
      // pan-compensated (relative to the outer, untransformed map container)
      // -- correct back when routeSvg was appended directly to that
      // container. Now it lives inside a real Leaflet pane, which is itself
      // a child of .leaflet-map-pane and gets shifted by that wrapper's own
      // pan transform, same as markerPane's children. Layer points are
      // relative to that wrapper's untransformed origin, matching how actual
      // markers are positioned -- container points here would double-apply
      // the pan offset and draw the line somewhere unrelated to the markers.
      var p1 = state.map.latLngToLayerPoint(L.latLng(rec.fromLatLng[0], rec.fromLatLng[1]));
      var p2 = state.map.latLngToLayerPoint(L.latLng(rec.toLatLng[0], rec.toLatLng[1]));
      rec.pathEl.setAttribute("d", bowPathD([p1.x, p1.y], [p2.x, p2.y], rec.ampFrac));
    }

    function reprojectAllRoutes() {
      for (var i = 0; i < state.routeSegments.length; i++) {
        reprojectRoute(state.routeSegments[i]);
      }
    }

    function addRouteSegment(idx, animated) {
      if (!state.showRoute || !state.map || !state.routeSvg) return;
      if (idx <= 0) return;
      // Find the previous chronologically-revealed marker
      var fromIdx = -1;
      for (var p = idx - 1; p >= 0; p--) {
        if (findMarkerRec(p)) { fromIdx = p; break; }
      }
      if (fromIdx < 0) return;
      var fromRec = findMarkerRec(fromIdx);
      var toRec = findMarkerRec(idx);
      if (!fromRec || !toRec) return;
      for (var s = 0; s < state.routeSegments.length; s++) {
        if (state.routeSegments[s].from === fromIdx && state.routeSegments[s].to === idx) return;
      }
      var fromLatLng = fromRec.marker.getLatLng();
      var toLatLng   = toRec.marker.getLatLng();
      // Markers now always sit at their true coordinates (never geographically
      // jittered), so two events at the same place produce identical lat/lng.
      // There's no real path to draw between the same point -- the bow's
      // amplitude is derived from the on-screen distance between the two
      // ends, so a zero-distance pair would just degenerate into a dot.
      if (Math.abs(fromLatLng.lat - toLatLng.lat) < 1e-9 && Math.abs(fromLatLng.lng - toLatLng.lng) < 1e-9) return;
      var destPrec = (toRec.ev && typeof toRec.ev.precision === "number") ? toRec.ev.precision : 4;
      var ampFrac = 0.03 + (destPrec - 1) * 0.006;

      var totalEvents = getCurrent().events.length;
      var t = totalEvents > 1 ? idx / (totalEvents - 1) : 0;
      var color = seqColor(t);
      // Is this segment marked as an "uncertain transfer" (period separator in
      // Philadelphia notation)? Then render dashed + faded.
      var isUncertain = toRec.ev && toRec.ev.linkedToPrevious === false;

      var ns = "http://www.w3.org/2000/svg";
      var pathEl = document.createElementNS(ns, "path");
      pathEl.setAttribute("class", "pw-route" + (animated ? " drawing" : "") + (isUncertain ? " uncertain" : ""));
      pathEl.setAttribute("fill", "none");
      pathEl.setAttribute("stroke", color);
      pathEl.setAttribute("stroke-width", isUncertain ? "1.4" : "1.8");
      pathEl.setAttribute("stroke-linecap", "round");
      pathEl.setAttribute("stroke-linejoin", "round");
      pathEl.setAttribute("stroke-opacity", isUncertain ? "0.5" : "0.85");
      state.routeSvg.appendChild(pathEl);

      var rec = {
        from: fromIdx, to: idx, pathEl: pathEl, ampFrac: ampFrac,
        fromLatLng: [fromLatLng.lat, fromLatLng.lng],
        toLatLng: [toLatLng.lat, toLatLng.lng]
      };
      state.routeSegments.push(rec);
      reprojectRoute(rec);

      if (animated) {
        // Path length in pixels for the dash animation, approximated by
        // sampling along the bow curve (see bowArcLength).
        var p1px = state.map.latLngToLayerPoint(fromLatLng);
        var p2px = state.map.latLngToLayerPoint(toLatLng);
        var pxLen = bowArcLength([p1px.x, p1px.y], [p2px.x, p2px.y], ampFrac);
        var spd = state.routeSpeed > 0 ? state.routeSpeed : 1;
        var durMs = Math.round(1100 / spd);
        pathEl.style.setProperty("--len", pxLen);
        pathEl.setAttribute("stroke-dasharray", pxLen);
        pathEl.setAttribute("stroke-dashoffset", pxLen);
        pathEl.style.animationDuration = durMs + "ms";
        // Once the draw-in animation completes, remove the dash attributes so the
        // path renders as a continuous solid line. Otherwise, zooming in would make
        // the now-longer pixel path show the dash pattern repeating (visible gaps).
        var cleanupDash = function() {
          pathEl.removeAttribute("stroke-dasharray");
          pathEl.removeAttribute("stroke-dashoffset");
          pathEl.classList.remove("drawing");
          pathEl.removeEventListener("animationend", cleanupDash);
        };
        pathEl.addEventListener("animationend", cleanupDash);
        // Safety: also clean up after a generous timeout in case the animationend
        // event doesn't fire (e.g. element removed mid-animation).
        setTimeout(cleanupDash, durMs + 200);
      }
    }

    // Find marker record for an event index. Null if not yet revealed.
    function findMarkerRec(idx) {
      for (var i = 0; i < state.mapMarkers.length; i++) {
        if (state.mapMarkers[i].idx === idx) return state.mapMarkers[i];
      }
      return null;
    }

    // Add (or refresh) a route segment connecting idx-1 -> idx.
    // Animates the line drawing in. If route is off, does nothing.
    // Draw all route segments for events whose markers are already revealed.
    // Used when toggling route ON or after geocoding finishes for imports.
    function drawAllRouteSegments(animated) {
      if (!state.map) return;
      clearRouteSegments();
      if (!state.showRoute) return;
      var revealedIdxs = [];
      for (var i = 0; i < state.mapMarkers.length; i++) revealedIdxs.push(state.mapMarkers[i].idx);
      revealedIdxs.sort(function(a, b) { return a - b; });
      // Stagger so segments draw one after another in chronological order rather than all at once
      var spd = state.routeSpeed > 0 ? state.routeSpeed : 1;
      var perSegMs = 280 / spd;
      for (var k = 1; k < revealedIdxs.length; k++) {
        (function(seg, delay) {
          setTimeout(function() {
            addRouteSegment(seg, !!animated);
          }, delay);
        })(revealedIdxs[k], (k - 1) * perSegMs);
      }
    }

    function resetMap() {
      if (!state.map) initMap();
      if (!state.map) return;
      clearMapMarkers();
      // Compute initial bounds from all coordinates so the map is framed sensibly
      // even before any markers are revealed. Falls back to global view if nothing geocodes.
      var art = getCurrent();
      var allBounds = [];
      var unmappedCount = 0;
      for (var i = 0; i < art.events.length; i++) {
        var coords = placeCoords(art.events[i].place);
        if (coords) allBounds.push(coords);
        else unmappedCount++;
      }
      // The map container is very likely hidden right now (import/reset
      // normally happens while the Text/Prov data tab is showing, not the Map
      // tab) -- Leaflet can't measure a hidden container, so fitBounds run now
      // computes a meaningless zoom (it ends up clamped to the maxZoom cap
      // below, centered vaguely near the bounds but with no real relationship
      // to the actual spread). Do it anyway as a harmless best-effort, but if
      // the container isn't actually visible, flag that this needs redoing
      // once it is -- handled by the view-toggle switching to "map"/"both".
      var canvasBodyEl = document.getElementById("canvasBody");
      var mapViewVisible = canvasBodyEl && (canvasBodyEl.getAttribute("data-view") === "map" || canvasBodyEl.getAttribute("data-view") === "both");
      if (mapViewVisible) state.map.invalidateSize();
      if (allBounds.length > 0) {
        state.map.fitBounds(allBounds, { padding: [40, 40], maxZoom: 6 });
      } else {
        state.map.setView([20, 0], 2);
      }
      state.mapNeedsInitialFit = !mapViewVisible;
      var statusEl = document.getElementById("mapStatus");
      if (statusEl) {
        var total = art.events.length - unmappedCount;
        var msg = "0 of " + total + " location" + (total === 1 ? "" : "s") + " revealed";
        if (unmappedCount > 0) msg += " (" + unmappedCount + " uncoded)";
        setMapStatus(msg + " \u00b7 click a dot or press Play");
      }
      // Reveal context markers for every place mentioned in the provenance text,
      // even those not yet tied to a triggered event. These show the full
      // geographic footprint of the artwork's history at a glance.
      revealAllContextPlaces();
    }

    // Color scales: each is a list of [t, [r, g, b]] anchor stops.
    // Bright ranges chosen so even the t=0 end stays visible against dark basemaps.
    var COLOR_SCALES = {
      viridis: [
        [0.00, [120,  90, 200]],   // bright lavender-purple
        [0.25, [ 90, 130, 220]],   // mid blue
        [0.50, [ 60, 180, 200]],   // bright teal
        [0.75, [150, 210,  90]],   // green-yellow
        [1.00, [250, 210,  70]]    // warm yellow
      ],
      plasma: [
        [0.00, [140,  60, 200]],
        [0.25, [200,  60, 180]],
        [0.50, [240, 100, 120]],
        [0.75, [250, 160,  70]],
        [1.00, [255, 220,  90]]
      ],
      magma: [
        [0.00, [ 60,  40,  90]],
        [0.25, [130,  60, 130]],
        [0.50, [200,  80, 110]],
        [0.75, [250, 140,  90]],
        [1.00, [255, 230, 200]]
      ],
      cool: [
        [0.00, [ 70, 200, 240]],
        [0.50, [120, 130, 240]],
        [1.00, [240,  90, 200]]
      ],
      warm: [
        [0.00, [240,  80,  60]],
        [0.50, [250, 150,  70]],
        [1.00, [255, 220,  90]]
      ],
      rainbow: [
        [0.00, [220,  60,  60]],
        [0.20, [240, 150,  60]],
        [0.40, [240, 230,  70]],
        [0.60, [ 90, 200,  80]],
        [0.80, [ 70, 140, 230]],
        [1.00, [180,  90, 220]]
      ]
    };

    function seqColor(t) {
      var stops = COLOR_SCALES[state.colorScale] || COLOR_SCALES.viridis;
      if (t <= 0) t = 0; if (t >= 1) t = 1;
      for (var i = 0; i < stops.length - 1; i++) {
        var a = stops[i], b = stops[i+1];
        if (t >= a[0] && t <= b[0]) {
          var f = (t - a[0]) / (b[0] - a[0]);
          var r = Math.round(a[1][0] + (b[1][0] - a[1][0]) * f);
          var g = Math.round(a[1][1] + (b[1][1] - a[1][1]) * f);
          var bl = Math.round(a[1][2] + (b[1][2] - a[1][2]) * f);
          return "rgb(" + r + "," + g + "," + bl + ")";
        }
      }
      var first = stops[0][1];
      return "rgb(" + first[0] + "," + first[1] + "," + first[2] + ")";
    }

    // Build the small CSS gradient string used for the color scale preview band
    function colorScaleCss(name) {
      var stops = COLOR_SCALES[name] || COLOR_SCALES.viridis;
      var parts = [];
      for (var i = 0; i < stops.length; i++) {
        var c = stops[i][1];
        parts.push("rgb(" + c[0] + "," + c[1] + "," + c[2] + ") " + (stops[i][0] * 100) + "%");
      }
      return "linear-gradient(to right, " + parts.join(", ") + ")";
    }

    // Lazily add a single marker for event idx if not already revealed.
    // Returns the marker record (existing or new).
    function revealMarker(idx) {
      if (!state.map) initMap();
      if (!state.map) return null;
      // Already revealed?
      for (var k = 0; k < state.mapMarkers.length; k++) {
        if (state.mapMarkers[k].idx === idx) return state.mapMarkers[k];
      }
      var art = getCurrent();
      var ev = art.events[idx];
      if (!ev) return null;
      var coords = placeCoords(ev.place);
      if (!coords) return null;
      // If a context marker is already showing this location, remove it --
      // the event marker takes precedence (it has color, pulse, click sync).
      for (var cm = state.contextMarkers.length - 1; cm >= 0; cm--) {
        var ctx = state.contextMarkers[cm];
        if (normalizePlace(ctx.name) === normalizePlace(ev.place)) {
          state.map.removeLayer(ctx.marker);
          state.contextMarkers.splice(cm, 1);
        }
      }
      // Count duplicates already on the map at this same place. Earlier this
      // nudged the marker's actual lat/lng apart so overlapping pins would
      // still be individually visible -- but a fixed real-world offset can
      // land squarely in water for any coastal/lakeside place (e.g. Chicago).
      // Instead keep every marker's true geographic position exact (so it can
      // never end up somewhere geographically wrong) and only offset the icon
      // visually in screen pixels via iconAnchor, spread around the anchor in
      // a small spiral so duplicates stay distinguishable and clickable.
      var dupAt = 0;
      for (var d = 0; d < state.mapMarkers.length; d++) {
        var c = state.mapMarkers[d].coords;
        if (Math.abs(c[0]-coords[0]) < 0.01 && Math.abs(c[1]-coords[1]) < 0.01) dupAt++;
      }
      var iconAnchor = [8, 8];
      if (dupAt > 0) {
        var spiralAngle = dupAt * 2.0, spiralR = 7;
        iconAnchor = [8 - Math.cos(spiralAngle) * spiralR, 8 - Math.sin(spiralAngle) * spiralR];
      }

      // Sequence color based on position in events array
      var totalEvents = art.events.length;
      var seqT = totalEvents > 1 ? idx / (totalEvents - 1) : 0;
      var color = seqColor(seqT);

      var html = '<div class="pw-marker pw-marker-fresh" data-idx="' + idx + '" style="background:' + color + ';"></div>';
      var icon = L.divIcon({
        className: "pw-marker-wrap",
        html: html,
        iconSize: [16, 16],
        iconAnchor: iconAnchor
      });
      var marker = L.marker([coords[0], coords[1]], { icon: icon }).addTo(state.map);
      marker.bindPopup(eventPopupHTML(ev));
      var rec = { ev: ev, idx: idx, coords: coords, marker: marker };
      state.mapMarkers.push(rec);
      marker.on("click", (function(i) { return function() { triggerEventPing(i); }; })(idx));

      // Update status
      var statusEl = document.getElementById("mapStatus");
      if (statusEl) {
        var total = 0;
        for (var t = 0; t < art.events.length; t++) if (placeCoords(art.events[t].place)) total++;
        setMapStatus(state.mapMarkers.length + " of " + total + " location" + (total === 1 ? "" : "s") + " revealed");
      }
      renderMapMiniStatus();
      return rec;
    }

    // Triggered when wave dot is clicked OR map marker is clicked OR play-sequence steps.
    // Index is into the current artwork's events array.
    // What an event sounds like: date precision picks the note, a move to a
    // different place than the previous event steps one note up the scale,
    // an undocumented transfer plays "uncertain", and the event's position
    // on the timeline sets its place in the stereo field (Play sweeps from
    // left to right).
    function noteSpecFor(idx, gate) {
      var d = state.dotPositions[idx];
      if (!d) return null;
      var ev = d.ev, prevD = idx > 0 ? state.dotPositions[idx - 1] : null;
      var moved = !!(prevD && ev.place && prevD.ev.place && normalizePlace(ev.place) !== normalizePlace(prevD.ev.place));
      var x = WAVE.W > 0 ? d.cx / WAVE.W : 0.5;
      return {
        precision: ev.precision,
        uncertain: ev.linkedToPrevious === false,
        step: moved ? 1 : 0,
        pan: Math.max(-0.75, Math.min(0.75, x * 1.5 - 0.75)),
        gate: gate
      };
    }

    // opts.audioScheduled: Play has already scheduled this note's audio on the
    // audio clock, so only the visuals run here. opts.gate: hold time (s).
    function triggerEventPing(idx, opts) {
      opts = opts || {};
      var d = state.dotPositions[idx];
      if (!d) return;
      state.pingedIdx[idx] = true;   // replayed onto the map if it loads later
      // Update detail
      document.getElementById("detail").innerHTML = eventDetailHTML(d.ev);
      // Visual ping or pulse based on audio state
      if (state.audioOn) {
        var gate = opts.gate || 0.3;
        triggerPing(d.ev, d.cx, d.cy, gate * 1000);
        if (!opts.audioScheduled) playNote(noteSpecFor(idx, gate));
      } else {
        spawnRingAt(d.cx, d.cy);
      }
      // Sync map: reveal the marker if not yet shown, then pulse it
      var wasNew = true;
      for (var mi = 0; mi < state.mapMarkers.length; mi++) {
        if (state.mapMarkers[mi].idx === idx) { wasNew = false; break; }
      }
      revealMarker(idx);
      pulseMapMarker(idx, wasNew);
      // If the route is on, draw the segment from previous marker to this one
      // (animated when this is a fresh reveal, so during Play the line traces in)
      if (state.showRoute) {
        // Defer slightly so the marker's pop-in starts first
        var animDelay = wasNew ? 250 : 0;
        setTimeout(function() {
          addRouteSegment(idx, true);
          // Pulse the route segment ending at this idx for visual sync with marker.
          // If the segment is freshly drawn (animated), wait until its draw-in is
          // complete before pulsing so the two animations don't fight.
          pulseRouteSegmentTo(idx, wasNew);
        }, animDelay);
      }
    }

    // Pulse the route segment whose destination is idx. Mirrors the marker pulse
    // visually so a click on a dot or marker pulses both the marker AND the line
    // leading to it.
    function pulseRouteSegmentTo(idx, deferUntilDrawn) {
      var rec = null;
      for (var i = 0; i < state.routeSegments.length; i++) {
        if (state.routeSegments[i].to === idx) { rec = state.routeSegments[i]; break; }
      }
      if (!rec || !rec.pathEl) return;
      var pathEl = rec.pathEl;
      function doPulse() {
        // Skip if a draw animation is still in progress (drawing class present)
        if (pathEl.classList.contains("drawing")) {
          setTimeout(doPulse, 100);
          return;
        }
        // Remove and re-add the class to restart the animation if already pulsing
        pathEl.classList.remove("pulsing");
        // Force reflow so the browser restarts the animation
        void pathEl.getBoundingClientRect();
        pathEl.classList.add("pulsing");
        var cleanup = function() {
          pathEl.classList.remove("pulsing");
          pathEl.removeEventListener("animationend", cleanup);
        };
        pathEl.addEventListener("animationend", cleanup);
      }
      // If this is a fresh reveal, the draw-in animation just started; defer the
      // pulse until after it finishes (1100ms / routeSpeed + small buffer).
      if (deferUntilDrawn) {
        var spd = state.routeSpeed > 0 ? state.routeSpeed : 1;
        var drawDur = 1100 / spd;
        setTimeout(doPulse, drawDur + 80);
      } else {
        doPulse();
      }
    }

    function spawnRingAt(cx, cy) {
      var svg = document.getElementById("waveSvg");
      var ns = "http://www.w3.org/2000/svg";
      function one(delay) {
        var ring = document.createElementNS(ns, "circle");
        ring.setAttribute("cx", cx); ring.setAttribute("cy", cy); ring.setAttribute("r", "4.5");
        ring.setAttribute("fill", "none"); ring.setAttribute("stroke", "var(--accent)");
        ring.setAttribute("stroke-width", "1.5"); ring.setAttribute("opacity", "0.8");
        svg.appendChild(ring);
        var t0r = null;
        function step(ts) {
          if (!t0r) t0r = ts + delay;
          var el = ts - t0r; if (el < 0) { requestAnimationFrame(step); return; }
          var t = Math.min(1, el / 900);
          ring.setAttribute("r", (4.5 + t * 24).toFixed(1));
          ring.setAttribute("opacity", (0.75 * (1 - t)).toFixed(3));
          if (t < 1) requestAnimationFrame(step);
          else if (ring.parentNode) ring.parentNode.removeChild(ring);
        }
        requestAnimationFrame(step);
      }
      one(0); one(200); one(400);
    }

    function pulseMapMarker(idx, freshlyRevealed) {
      // Find marker by event index
      for (var i = 0; i < state.mapMarkers.length; i++) {
        if (state.mapMarkers[i].idx === idx) {
          var rec = state.mapMarkers[i];
          // Defer slightly so Leaflet has rendered the marker element. If this is
          // a fresh marker, wait for the pop-in (450ms) to mostly finish before pulsing.
          var delay = freshlyRevealed ? 350 : 30;
          setTimeout(function() {
            var el = rec.marker.getElement();
            if (!el) return;
            var inner = el.querySelector(".pw-marker");
            if (!inner) return;
            // Remove pop-in class so the pulse can take over the animation slot
            inner.classList.remove("pw-marker-fresh");
            inner.classList.remove("pinging");
            void inner.getBoundingClientRect();
            inner.classList.add("pinging");
            // Auto-clean pinging after the animation so it can re-fire
            setTimeout(function() { inner.classList.remove("pinging"); }, 950);
          }, delay);
          break;
        }
      }
    }

    function initTheme() {
      var btn=document.getElementById("themeBtn");
      var top=document.getElementById("themeBtnTop");
      function label() {
        var next = state.theme==="dark" ? "Light mode" : "Dark mode";
        if (btn) btn.textContent = next;
        if (top) { top.setAttribute("aria-label", "Switch to " + next.toLowerCase()); top.title = next; }
      }
      function toggle() {
        state.theme=state.theme==="dark"?"light":"dark";
        document.documentElement.setAttribute("data-theme",state.theme);
        label();
        try { localStorage.setItem("pw.theme", state.theme); } catch (e) {}
      }
      if (btn) btn.onclick = toggle;
      if (top) top.onclick = toggle;
      label();
    }

    // ---- IMPORT ----
    function updateStripPlaceholder() {
      var inp = document.getElementById("stripInput");
      if (!inp) return;
      if (state.importMode === "text") inp.placeholder = "One event per line:  1810; London | private collection";
      else if (state.importMode === "csv") inp.placeholder = "CSV with a provenanceText column";
      else if (state.importMode === "prov") inp.placeholder = "Paste museum-style provenance. Use ';' for direct transfers, '.' for gaps in chain.";
      else inp.placeholder = '[{"date":1820,"precision":4,"owner":"...","place":"..."}]';
    }
    var modeBtns = document.querySelectorAll(".mode-mini button");
    for (var mb = 0; mb < modeBtns.length; mb++) {
      modeBtns[mb].onclick = (function(btn) { return function() {
        var bs = document.querySelectorAll(".mode-mini button");
        for (var i = 0; i < bs.length; i++) bs[i].classList.remove("active");
        btn.classList.add("active");
        state.importMode = btn.getAttribute("data-mode");
        updateStripPlaceholder();
      }; })(modeBtns[mb]);
    }
    document.getElementById("fileInput").onchange = function(e) {
      var f = e.target.files[0]; if (!f) return;
      var reader = new FileReader();
      reader.onload = function(ev) {
        document.getElementById("stripInput").value = ev.target.result;
        var name = f.name.toLowerCase();
        if (name.indexOf(".csv") >= 0) setMode("csv");
        else if (name.indexOf(".json") >= 0) setMode("json");
        else setMode("text");
        var st = document.getElementById("importStatus");
        if (st) st.textContent = "Loaded " + f.name + " into the box. Press Parse and load.";
      };
      reader.readAsText(f);
    };
    function setMode(m) {
      state.importMode = m;
      var bs = document.querySelectorAll(".mode-mini button");
      for (var i = 0; i < bs.length; i++) {
        bs[i].classList[bs[i].getAttribute("data-mode") === m ? "add" : "remove"]("active");
      }
      updateStripPlaceholder();
    }
    document.getElementById("parseBtn").onclick = function() {
      var inp = document.getElementById("stripInput");
      if (!inp || !inp.value.trim()) { document.getElementById("importStatus").textContent = "No input."; return; }
      var events = [];
      try {
        if (state.importMode === "json") events = parseJSON(inp.value);
        else if (state.importMode === "csv") events = parseCSV(inp.value);
        else if (state.importMode === "prov") events = parseProv(inp.value);
        else events = parseText(inp.value);
      } catch (err) {
        document.getElementById("importStatus").textContent = "Parse error: " + err.message; return;
      }
      if (events.length < 2) { document.getElementById("importStatus").textContent = "Need at least 2 events."; return; }
      var truncNote = events.truncated ? " First 25 rows used; " + events.truncated + " more row" + (events.truncated === 1 ? "" : "s") + " ignored." : "";
      events.sort(function(x, y) { return x.date - y.date; });
      // For provenance/text imports, scan the FULL raw input for any known
      // place name -- including those in sentences that didn't produce events
      // (e.g. "Probably commissioned for the church of Santa Croce, Florence."
      // has no date and won't become an event, but Florence should still appear
      // on the map).
      var additionalPlaces = [];
      if (state.importMode === "prov" || state.importMode === "text") {
        additionalPlaces = scanKnownPlaces(inp.value);
      }
      var newId = "imported_" + Date.now();
      ARTWORKS.push({
        id: newId,
        title: "Imported (" + events.length + " events)",
        artist: "Imported",
        when: "",
        events: events,
        additionalPlaces: additionalPlaces
      });
      state.currentId = newId;
      document.getElementById("importStatus").textContent = "Loaded " + events.length + " events. Looking up locations..." + truncNote;
      renderAll();

      // Geocode any places that aren't already in PLACE_COORDS.
      // Collect unique unknown places
      var unknownSet = {};
      for (var ie = 0; ie < events.length; ie++) {
        var pl = (events[ie].place || "").trim();
        if (!pl) continue;
        var k = pl.toLowerCase();
        if (PLACE_COORDS[k]) continue;
        unknownSet[pl] = true;
      }
      var unknown = [];
      for (var u in unknownSet) if (unknownSet.hasOwnProperty(u)) unknown.push(u);

      if (unknown.length === 0) {
        document.getElementById("importStatus").textContent = "Loaded " + events.length + " events." + truncNote;
        return;
      }

      var resolved = 0, failed = 0;
      var statusEl = document.getElementById("importStatus");
      function updateStatus() {
        if (resolved + failed === unknown.length) {
          var msg = "Loaded " + events.length + " events. " + resolved + " location" + (resolved === 1 ? "" : "s") + " geocoded";
          if (failed > 0) msg += ", " + failed + " not found";
          statusEl.textContent = msg + "." + truncNote;
        } else {
          statusEl.textContent = "Geocoding " + (resolved + failed) + "/" + unknown.length + "...";
        }
      }
      updateStatus();

      for (var ui = 0; ui < unknown.length; ui++) {
        (function(p) {
          geocodePlace(p, function(coords) {
            if (coords) resolved++; else failed++;
            updateStatus();
            // Skip rest if user switched artwork
            if (state.currentId !== newId || !state.map) return;
            // Re-fit bounds with all currently-resolvable places
            var allBounds = [];
            for (var b = 0; b < events.length; b++) {
              var c = placeCoords(events[b].place);
              if (c) allBounds.push(c);
            }
            if (allBounds.length > 0) state.map.fitBounds(allBounds, { padding: [40, 40], maxZoom: 6 });
            // Auto-reveal markers for events whose place just got resolved.
            // (For imports we want to show locations immediately rather than
            // waiting for the user to trigger each event.)
            if (coords) {
              for (var ei = 0; ei < events.length; ei++) {
                var pl = (events[ei].place || "").toLowerCase().trim();
                if (!pl) continue;
                if (placeCoords(events[ei].place)) {
                  revealMarker(ei);
                }
              }
            }
          });
        })(unknown[ui]);
      }
    };
    function parseJSON(text){var arr=JSON.parse(text),out=[];for(var i=0;i<arr.length;i++){var r=arr[i];if(typeof r.date!=="number")continue;out.push({date:r.date,precision:r.precision||4,owner:r.owner||"Unknown",place:r.place||"",note:r.note||"",linkedToPrevious:r.linkedToPrevious!==false});}return out;}

    // Parse Philadelphia Museum-style provenance text:
    //   "Owner A, Place, 1900; Owner B, Place, 1910. Owner C, Place, 1925; Owner D, 1930."
    // Rules:
    //   - ';' between events = direct transfer (linkedToPrevious: true)
    //   - '.' between events = transfer NOT directly known (linkedToPrevious: false)
    //   - Footnote markers like [1], [2] are stripped
    //   - Periods inside parentheses, abbreviations, and number ranges are NOT separators
    function parseProv(text) {
      // 1. Remove footnote markers and any stray whitespace
      var raw = text.replace(/\[\s*\d+\s*\]/g, " ").replace(/\s+/g, " ").trim();
      if (!raw) return [];

      // 2. Tokenize into events. Walk the string; split on ';' always, and on '.'
      //    only when it's a sentence-ending period (not part of a date range,
      //    decimal, abbreviation like "Co.", or inside parens/brackets).
      var events = [];
      var current = "";
      var linkedFlags = [true];  // first event has no predecessor; default true
      var parenDepth = 0;
      var i = 0;
      while (i < raw.length) {
        var ch = raw.charAt(i);
        if (ch === "(" || ch === "[") parenDepth++;
        else if (ch === ")" || ch === "]") parenDepth = Math.max(0, parenDepth - 1);

        if (parenDepth === 0 && ch === ";") {
          if (current.trim()) { events.push(current.trim()); linkedFlags.push(true); }
          current = "";
          i++; continue;
        }
        if (parenDepth === 0 && ch === ".") {
          // Is this period a separator? Look at context.
          // NOT a separator if:
          //   - preceded by a digit and followed by a digit (decimal, e.g. "$1.50")
          //   - preceded by a letter and followed by a letter without space (like "U.S.")
          //   - preceded by a short capitalized abbreviation (Co., Inc., Ltd., Mr., Mrs., Dr., St.)
          //   - followed by no more content (end of input)
          var before = raw.charAt(i - 1);
          var afterIdx = i + 1;
          while (afterIdx < raw.length && raw.charAt(afterIdx) === " ") afterIdx++;
          var after = afterIdx < raw.length ? raw.charAt(afterIdx) : "";
          var prevWord = (current.match(/(\S+)$/) || [""])[0];
          // Abbreviated months ("Aug.", "Feb.", "Sept.") are extremely common in
          // provenance dates and must not be treated as sentence enders -- doing
          // so tears "Aug. 4, 1891" into two chunks and drops the transfer date.
          var abbrevs = { "Co": 1, "Inc": 1, "Ltd": 1, "Mr": 1, "Mrs": 1, "Ms": 1, "Dr": 1, "St": 1, "Jr": 1, "Sr": 1, "vs": 1, "etc": 1,
            "Jan": 1, "Feb": 1, "Mar": 1, "Apr": 1, "Jun": 1, "Jul": 1, "Aug": 1, "Sep": 1, "Sept": 1, "Oct": 1, "Nov": 1, "Dec": 1 };
          var isAbbrev = abbrevs[prevWord] || /^[A-Z]$/.test(prevWord);  // single-letter initial
          var isDecimal = /\d/.test(before) && /\d/.test(after);
          var isEndOfInput = afterIdx >= raw.length;

          if (isDecimal || isAbbrev) {
            // Keep the period as part of the current chunk
            current += ch;
            i++; continue;
          }
          if (isEndOfInput) {
            // Final period, just terminates the last event
            if (current.trim()) { events.push(current.trim()); }
            current = "";
            i++; continue;
          }
          // Otherwise treat as a "gap" separator
          if (current.trim()) { events.push(current.trim()); linkedFlags.push(false); }
          current = "";
          i++; continue;
        }
        current += ch;
        i++;
      }
      if (current.trim()) events.push(current.trim());

      // 3. For each event chunk, extract date + owner + place
      var out = [];
      for (var k = 0; k < events.length; k++) {
        var parsed = parseProvSegment(events[k]);
        if (parsed) {
          parsed.linkedToPrevious = (k === 0) ? true : linkedFlags[k];
          out.push(parsed);
        }
      }
      return out;
    }

    // Parse a single provenance event chunk. Looser than parseSegment -- it
    // tolerates rich descriptive text and tries to find dates anywhere in the text.
    function parseProvSegment(seg) {
      if (!seg) return null;
      // Strip footnote markers like [1], [2]
      seg = seg.replace(/\[\s*\d+\s*\]/g, " ");
      // Strip life-date patterns: [1828-1894] or (1872-1947) -- these are NEVER
      // transfer events. Must do this BEFORE date scanning so the years inside
      // don't get picked up. Also handles short "[1828]" with no range.
      seg = seg.replace(/\[\s*\d{3,4}\s*[-\u2013]\s*\d{3,4}\s*\]/g, " ");
      seg = seg.replace(/\(\s*\d{3,4}\s*[-\u2013]\s*\d{3,4}\s*\)/g, " ");
      // Strip single-year-in-brackets that might be a birth/death stub
      seg = seg.replace(/\[\s*\d{3,4}\s*\]/g, " ");
      // Strip explicit birth/death annotations like "(d. 1926)", "(b. 1840)",
      // "(born 1840)", "(died 1926)" -- in either bracket style. Unlike a bare
      // "(1926)", these are unambiguous life dates, never a transfer date, so
      // they must go before date scanning too (otherwise e.g. "The artist
      // (d. 1926)" gets misread as a transfer event dated 1926).
      seg = seg.replace(/[\(\[]\s*(?:b\.|born|d\.|died)\s*\d{3,4}\s*[\)\]]/gi, " ");
      // Also strip embedded year refs like "Victorine de Bellio,1863-1958"
      // where the range is inside brackets but the brackets sometimes are wider.
      seg = seg.replace(/,\s*\d{3,4}\s*[-\u2013]\s*\d{3,4}\b/g, " ");
      // Strip any remaining bracketed editorial notes like [she nee ...] -- these
      // are descriptive asides, not transfer events. Museum footnotes routinely
      // nest a bracket inside the outer one (e.g. "[... Ch. Fairchilds [sic],
      // ... on 4 August 1891 ...]"); a single non-nesting pass would match only
      // up to that inner "]" and leave the rest of the footnote (with its own
      // dates/places) sitting in the segment, so strip innermost-first in a
      // loop until no bracketed span remains, however deep the nesting goes.
      while (/\[[^\[\]]*\]/.test(seg)) seg = seg.replace(/\[[^\[\]]*\]/g, " ");
      seg = seg.replace(/\s+/g, " ").trim();
      if (!seg) return null;

      var months = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12, january: 1, february: 2, march: 3, april: 4, june: 6, july: 7, august: 8, september: 9, october: 10, november: 11, december: 12 };

      var found = null;

      // Try date patterns from most-specific to least. Month tokens allow an
      // optional trailing period ("Aug. 4, 1891") since abbreviated months are
      // routinely written that way; without it these fall through to the
      // last-resort bare-year scan below and can pick up an unrelated year
      // mentioned later in the same segment instead of the real transfer date.
      // Day-month-year: "12 February 1907" or "15 June 1965"
      var rx1 = /(\d{1,2})\s+([A-Za-z]+)\.?\s+(\d{3,4})/g, mm;
      while ((mm = rx1.exec(seg))) {
        if (months[mm[2].toLowerCase()]) {
          var y = +mm[3], mo = months[mm[2].toLowerCase()], dy = +mm[1];
          var dt = new Date(y, mo - 1, dy);
          found = { date: y + Math.round((dt - new Date(y, 0, 1)) / 86400000) / 365, precision: 6 };
        }
      }
      // Month-day, year: "February 12, 1907" or "Aug. 4, 1891"
      if (!found) {
        var rx2 = /([A-Za-z]+)\.?\s+(\d{1,2}),?\s+(\d{3,4})/g;
        while ((mm = rx2.exec(seg))) {
          if (months[mm[1].toLowerCase()]) {
            var y2 = +mm[3], mo2 = months[mm[1].toLowerCase()], d2 = +mm[2];
            var dt2 = new Date(y2, mo2 - 1, d2);
            found = { date: y2 + Math.round((dt2 - new Date(y2, 0, 1)) / 86400000) / 365, precision: 6 };
          }
        }
      }
      // Month-year: "February 1907" or "Feb. 1907"
      if (!found) {
        var rx3 = /([A-Za-z]+)\.?\s+(\d{3,4})\b/g;
        while ((mm = rx3.exec(seg))) {
          if (months[mm[1].toLowerCase()]) {
            found = { date: +mm[2] + (months[mm[1].toLowerCase()] - 1) / 12, precision: 5 };
          }
        }
      }
      // Year range "1929-1936" (now only catches transfer ranges, since life
      // dates were stripped above) -- use the END year
      if (!found) {
        var rx4 = /\b(\d{3,4})\s*[-\u2013]\s*(\d{3,4})\b/g;
        while ((mm = rx4.exec(seg))) found = { date: +mm[2], precision: 4 };
      }
      // Bare year. Look for years near transfer-context phrases first
      // (by/in/from/until/to YYYY), then fall back to last year mentioned.
      if (!found) {
        var contextRx = /\b(?:by|in|from|until|to|on|during)\s+(?:at\s+least\s+)?(\d{4})\b/gi;
        var contextYears = [];
        while ((mm = contextRx.exec(seg))) contextYears.push(+mm[1]);
        if (contextYears.length > 0) {
          // Use the LAST context-year (most relevant to transfer event)
          found = { date: contextYears[contextYears.length - 1], precision: 4 };
        }
      }
      // Last-resort: any bare 4-digit year
      if (!found) {
        var rx5 = /\b(\d{4})\b/g, lastYear = null;
        while ((mm = rx5.exec(seg))) lastYear = +mm[1];
        if (lastYear !== null) found = { date: lastYear, precision: 4 };
      }
      // Century reference
      if (!found) {
        var mc = seg.match(/(early|mid|late)?\s*(\d{1,2})(?:st|nd|rd|th)\s*century/i);
        if (mc) {
          var base = (+mc[2] - 1) * 100, qual = (mc[1] || "").toLowerCase();
          found = { date: base + (qual === "early" ? 15 : qual === "mid" ? 50 : qual === "late" ? 85 : 50), precision: qual ? 2 : 1 };
        }
      }
      if (!found) return null;

      // Handle parenthesized content in the segment:
      //   - If the WHOLE segment is wrapped in parens (e.g. "(Menier sale, ...)"
      //     -- the whole event is a parenthetical), just strip the outer parens.
      //   - If parens contain a sub-event with its own owner+place (e.g. "...
      //     (Hector Brame, Paris) for Paul Mellon..."), strip the parens AND
      //     their content -- the parens are a dealer/agent aside, the main owner
      //     is outside.
      var segForExtraction = seg.trim();
      var fullyWrapped = /^\(.*\)$/.test(segForExtraction) && segForExtraction.indexOf("(") === segForExtraction.lastIndexOf("(");
      if (fullyWrapped) {
        segForExtraction = segForExtraction.replace(/^\(\s*|\s*\)$/g, "");
      } else {
        // Strip parenthesized asides (and any stray paren chars left behind)
        segForExtraction = segForExtraction.replace(/\([^)]*\)/g, " ");
      }

      // Extract owner and place from the surrounding text.
      var rest = segForExtraction
        .replace(/\b\d{1,2}\s+[A-Za-z]+\s+\d{3,4}\b/g, " ")
        .replace(/\b[A-Za-z]+\s+\d{1,2},?\s+\d{3,4}\b/g, " ")
        .replace(/\b[A-Za-z]+\s+\d{3,4}\b/g, function(s) {
          var w = s.split(/\s+/)[0].toLowerCase();
          return months[w] ? " " : s;
        })
        .replace(/\b\d{3,4}\s*[-\u2013]\s*\d{3,4}\b/g, " ")
        .replace(/\b\d{4}\b/g, " ")
        .replace(/(early|mid|late)?\s*\d{1,2}(st|nd|rd|th)\s*century/gi, " ")
        // Strip multi-word lead-in phrases FIRST (before single-word "by"/"to" stripping
        // breaks the multi-word patterns).
        .replace(/\b(sold\s+by|sold\s+to|purchased\s+by|bought\s+by|returned\s+to|given\s+to\s+the|given\s+to|by\s+descent\s+to|by\s+descent|by\s+inheritance\s+to|by\s+inheritance|acting\s+as\s+agent\s+for|on\s+behalf\s+of|estate\s+of|possibly|from\s+the\s+artist|gift\s+to\s+the|gift\s+to|gift\s+of|donated\s+to|donated\s+by|bequeathed\s+to|bequest\s+to|loan\s+to)\b/gi, " ")
        // Then strip single-word context tokens
        .replace(/\b(by\s+at\s+least|at\s+least|by|in|from|until|to|on|during)\b/gi, " ")
        .replace(/\bfor\b/gi, " ")
        .replace(/\bwith\b/gi, " ")
        .replace(/\bno\.\s*\d+/gi, " ")
        // Strip any stray parens, brackets, and orphan punctuation that survived
        .replace(/[()\[\]]/g, " ")
        .replace(/\s+/g, " ")
        .replace(/^[\s,;:.\-]+|[\s,;:.\-]+$/g, "")
        .trim();

      // Split remaining on commas. Filter out single-char tokens that are
      // punctuation residue (like a lone ")" or "."), and tokens that are
      // just a US state abbreviation following a city (we want the city not VA).
      var fields = rest.split(/\s*,\s*/).map(function(s) { return s.trim(); }).filter(function(s) {
        if (!s) return false;
        if (s.length < 2) return false;
        if (/^[.,;:)(\]\[]+$/.test(s)) return false;
        return true;
      });

      // Place extraction: PRIMARY strategy is to scan the ORIGINAL segment for
      // known city/country names. This catches places that aren't at canonical
      // comma positions ("Galerie Durand-Ruel, Paris" finds "Paris"; "with
      // Wildenstein & Co., London, New York, and Paris" finds all three).
      var knownPlaces = scanKnownPlaces(seg);
      var owner = "Unknown", place = "";
      if (fields.length === 1) {
        // A single comma-less field is almost always just the owner ("the
        // artist", "private collection", "Unknown") with no location at all --
        // it must NOT also be used as the place, or non-place text ends up
        // geocoded (the known-places scan below is the only legitimate source
        // of a place when there's no comma to separate owner from location).
        owner = fields[0];
      } else if (fields.length >= 2) {
        owner = fields[0];
        var lastField = fields[fields.length - 1];
        if (/^[A-Z]{2}$/.test(lastField) && fields.length >= 3) {
          place = fields[fields.length - 2];
        } else {
          place = lastField;
        }
      }
      // Override with the FIRST known place from the scan if available. This
      // is more reliable than the last-comma-field heuristic because real
      // place names (London, Paris, etc.) are in our dictionary while parsed
      // commas often include sale catalog numbers, lot codes, footnote refs, etc.
      if (knownPlaces.length > 0) {
        place = knownPlaces[0];
      }

      owner = owner.replace(/^(the\s+|his\s+son\s+|her\s+daughter\s+|m\s+and\s+mme\s+|mme\s+|mr\s+and\s+mrs\s+)/i, "").trim() || "Unknown";

      return {
        date: found.date,
        precision: found.precision,
        owner: owner,
        place: place,
        // Store ALL known places found so future enhancements can use them
        // (e.g. emit multi-leg routes for owners with multiple cities)
        places: knownPlaces.length > 0 ? knownPlaces : (place ? [place] : []),
        note: "",
        linkedToPrevious: true
      };
    }

    function parseCSV(text){
      var CSV_ROW_CAP = 25;
      var lines=text.split(/\r?\n/);
      if(lines.length<2)throw new Error("needs header+rows");
      var headers=splitCsv(lines[0]),col=-1;
      for(var i=0;i<headers.length;i++)if(headers[i].toLowerCase().indexOf("provenance")>=0){col=i;break;}
      if(col<0)throw new Error("no provenanceText column");
      var out=[],max=Math.min(lines.length,CSV_ROW_CAP+1);
      for(var L=1;L<max;L++){var cells=splitCsv(lines[L]),sub=parseProv(cells[col]||"");for(var k=0;k<sub.length;k++)out.push(sub[k]);}
      // Flag truncation (instead of silently dropping rows) so the caller can warn the user.
      var droppedRows = (lines.length - 1) - CSV_ROW_CAP;
      if (droppedRows > 0) out.truncated = droppedRows;
      return out;
    }
    function splitCsv(line){var out=[],cur="",inQ=false;for(var i=0;i<line.length;i++){var ch=line.charAt(i);if(ch==='"'){if(inQ&&line.charAt(i+1)==='"'){cur+='"';i++;}else inQ=!inQ;}else if(ch===","&&!inQ){out.push(cur);cur="";}else cur+=ch;}out.push(cur);return out;}
    function parseText(text){
      // Split on NEWLINES only. Within a single line, ; and , are field separators
      // handled inside parseSegment after the date is extracted.
      var segs=text.split(/\r?\n/),out=[];
      for(var i=0;i<segs.length;i++){var p=parseSegment(segs[i].trim());if(p)out.push(p);}
      return out;
    }
    function parseSegment(seg){
      if(!seg)return null;
      // Extract optional user-supplied note from "... | note text" suffix.
      // Pipe is uncommon in names/addresses so it's a safe delimiter.
      var userNote = "";
      var pipeIdx = seg.indexOf("|");
      if (pipeIdx >= 0) {
        userNote = seg.substring(pipeIdx + 1).trim();
        seg = seg.substring(0, pipeIdx).trim();
      }
      var date=null,precision=null;
      var months={jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12,january:1,february:2,march:3,april:4,june:6,july:7,august:8,september:9,october:10,november:11,december:12};
      var m;
      m=seg.match(/(\d{1,2})\s+([A-Za-z]+)\s+(\d{3,4})/);if(m&&months[m[2].toLowerCase()]){var y=+m[3],mo=months[m[2].toLowerCase()],dy=+m[1],dt=new Date(y,mo-1,dy);date=y+Math.round((dt-new Date(y,0,1))/86400000)/365;precision=6;}
      if(!date){m=seg.match(/([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{3,4})/);if(m&&months[m[1].toLowerCase()]){var y2=+m[3],mo2=months[m[1].toLowerCase()],d2=+m[2],dt2=new Date(y2,mo2-1,d2);date=y2+Math.round((dt2-new Date(y2,0,1))/86400000)/365;precision=6;}}
      if(!date){m=seg.match(/([A-Za-z]+)\s+(\d{3,4})/);if(m&&months[m[1].toLowerCase()]){date=+m[2]+(months[m[1].toLowerCase()]-1)/12;precision=5;}}
      if(!date){m=seg.match(/(\d{3,4})s\b/);if(m){var dec=+m[1];if(dec%10===0){date=dec+5;precision=3;}}}
      if(!date){m=seg.match(/(early|mid|late)?\s*(\d{1,2})(?:st|nd|rd|th)\s*century/i);if(m){var base=(+m[2]-1)*100,qual=(m[1]||"").toLowerCase();date=base+(qual==="early"?15:qual==="mid"?50:qual==="late"?85:50);precision=qual?2:1;}}
      if(!date){m=seg.match(/\b(\d{3,4})\b/);if(m){date=+m[1];precision=4;}}
      if(!date)return null;
      // Strip the date tokens from the segment to find the remaining text.
      var rest = seg
        .replace(/(\d{1,2}\s+[A-Za-z]+\s+\d{3,4})/,"")
        .replace(/([A-Za-z]+\s+\d{1,2},?\s+\d{3,4})/,"")
        .replace(/([A-Za-z]+\s+\d{3,4})/,"")
        .replace(/(\d{3,4}s)/,"")
        .replace(/((early|mid|late)?\s*\d{1,2}(st|nd|rd|th)\s*century)/i,"")
        .replace(/\b\d{3,4}\b/,"")
        .replace(/^[\s,;:.\-]+|[\s,;:.\-]+$/g,"");

      // Split rest into fields by either ; or , (both treated as separators
      // between owner and place). Whichever comes first determines the split.
      var owner = rest, place = "";
      if (rest.length > 0) {
        var fields = rest.split(/\s*[;,]\s*/).filter(function(s){return s && s.length > 0;});
        if (fields.length === 0) {
          owner = rest; place = rest;
        } else if (fields.length === 1) {
          // No separator -- single token. Treat as both so geocoding can try.
          owner = fields[0]; place = fields[0];
        } else if (fields.length === 2) {
          owner = fields[0]; place = fields[1];
        } else {
          // Three or more parts: first = owner, last = place, middle joined into owner
          owner = fields.slice(0, fields.length - 1).join(", ");
          place = fields[fields.length - 1];
        }
      }
      return { date: date, precision: precision, owner: owner || "Unknown", place: place, note: userNote, linkedToPrevious: true };
    }

    function renderAll() {
      stopAllAnim();
      state.pingedIdx = {};
      // Cancel any in-flight or paused playback when switching artwork/wave
      if (state.playSequence && (state.playSequence.running || state.playSequence.paused)) {
        stopPlaySequence();
      }
      renderSamplePicker(); renderWavePicker(); renderStats(); renderTabContext();
      document.getElementById("detail").innerHTML="Hover for details. Click any dot, or press Play.";
      renderWave();
      startRevealThenAnim();
      resetMap();
      renderMapMiniStatus();
    }

    document.getElementById("downloadBtn").onclick = function() {
      var art = getCurrent();
      var isDark = state.theme === "dark";
      var colors = {
        "var(--accent)":      isDark ? "#4d97e8" : "#1a6bc4",
        "var(--accent-warm)": isDark ? "#e8a04d" : "#d98a2b",
        "var(--text-faint)":  isDark ? "#5f6164" : "#9b9994",
        "var(--text-dim)":    isDark ? "#8a8c8f" : "#6b6a66",
        "var(--text)":        isDark ? "#e8e8e6" : "#1a1a18",
        "var(--line)":        isDark ? "#2e3033" : "#d0cec8",
        "var(--panel)":       isDark ? "#1a1c1e" : "#ffffff",
        "var(--bg)":          isDark ? "#0e0f10" : "#f4f3ef"
      };
      var svg = document.getElementById("waveSvg");
      var clone = svg.cloneNode(true);
      // Add background rect
      var bg = document.createElementNS("http://www.w3.org/2000/svg","rect");
      var vb = (clone.getAttribute("viewBox") || ("0 0 " + WAVE.W + " " + WAVE.H)).split(/\s+/);
      bg.setAttribute("x", vb[0]); bg.setAttribute("y", vb[1]);
      bg.setAttribute("width", vb[2]); bg.setAttribute("height", vb[3]);
      clone.setAttribute("width", vb[2]); clone.setAttribute("height", vb[3]);
      bg.setAttribute("fill", colors["var(--bg)"] || "#0e0f10");
      clone.insertBefore(bg, clone.firstChild);
      // Walk all elements and resolve CSS vars in attributes
      var all = clone.querySelectorAll("*");
      var attrs = ["stroke","fill","color"];
      for (var i=0; i<all.length; i++) {
        for (var j=0; j<attrs.length; j++) {
          var val = all[i].getAttribute(attrs[j]);
          if (val && colors[val]) all[i].setAttribute(attrs[j], colors[val]);
        }
      }
      var blob = new Blob([new XMLSerializer().serializeToString(clone)], {type:"image/svg+xml"});
      var url = URL.createObjectURL(blob), a = document.createElement("a");
      a.href = url; a.download = (art.title||"waveform").replace(/[^a-z0-9]/gi,"-").toLowerCase()+".svg";
      document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
    };

    // ---- AUDIO + ADSR CONTROLS ----
    // The standalone Audio toggle was removed -- audio is controlled by Play.
    // When Play starts, audio turns on; when it stops, audio turns off.

    // ---- PLAY SEQUENCE ----
    var playBtn = document.getElementById("playBtn");
    var ICON_PLAY = '<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M3 2 L13 8 L3 14 Z"/></svg>';
    var ICON_STOP = '<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><rect x="3" y="3" width="10" height="10" rx="1"/></svg>';

    // Play is scheduled on the audio clock. A short lookahead loop hands each
    // note to Web Audio a little before it is due, so timing never depends on
    // when a JavaScript timer happens to fire. While the tab is hidden, where
    // browsers throttle timers to once a second or less, the rest of the
    // sequence is handed over in one go so playback carries on. Visuals still
    // run on ordinary timers, offset by the output latency so a dot lights up
    // when its note is actually heard.
    var LOOKAHEAD_S = 0.25, PUMP_MS = 25;

    function playClockNow() {
      var ps = state.playSequence;
      return ps.now ? ps.now() : (state.audioCtx ? state.audioCtx.currentTime : performance.now() / 1000);
    }

    // How long each note is held: most of the gap to the next note, so long
    // silences in the record ring out longer.
    function gateFor(idx) {
      var sch = state.playSequence.schedule;
      if (!sch || idx >= sch.length - 1) return 0.7;
      var gap = (sch[idx + 1] - sch[idx]) / 1000;
      return Math.max(0.08, Math.min(1.6, gap * 0.85));
    }

    // Cancel notes that have not started; optionally let sounding ones go.
    function silencePending(releaseSounding) {
      var ps = state.playSequence, hs = ps.handles || [];
      var now = state.audioCtx ? state.audioCtx.currentTime : 0;
      for (var i = 0; i < hs.length; i++) {
        if (hs[i].start > now) hs[i].cancel();
        else if (releaseSounding) hs[i].release();
      }
      ps.handles = [];
    }

    function clearPlayTimers() {
      var ps = state.playSequence;
      for (var i = 0; i < ps.timers.length; i++) clearTimeout(ps.timers[i]);
      ps.timers = [];
      if (ps.pump) { clearInterval(ps.pump); ps.pump = null; }
    }

    function stopPlaySequence() {
      var ps = state.playSequence;
      clearPlayTimers();
      silencePending(true);
      stopDrone();
      ps.running = false;
      ps.paused = false;
      ps.nextIdx = 0;
      setPlayBtnState("stop");
      setPauseBtnEnabled(false);
    }

    function buildPlaySchedule() {
      var dots = state.dotPositions;
      if (!dots || dots.length < 2) return null;
      var dates = [];
      for (var i = 0; i < dots.length; i++) dates.push(dots[i].ev.date);
      var span = dates[dates.length-1] - dates[0];
      if (span <= 0) span = 1;
      var minGap = 250, maxGap = 1500;
      var avgGap = 700;
      var schedule = [0];
      for (var k = 1; k < dates.length; k++) {
        var rawFrac = (dates[k] - dates[k-1]) / span;
        var gapMs = minGap + (maxGap - minGap) * Math.sqrt(rawFrac);
        schedule.push(schedule[k-1] + gapMs);
      }
      var targetTotal = avgGap * (dates.length - 1);
      var actualTotal = schedule[schedule.length-1];
      var spd = state.playSpeed > 0 ? state.playSpeed : 1;
      if (actualTotal > 0) {
        var scale = (targetTotal / actualTotal) / spd;
        for (var s = 0; s < schedule.length; s++) schedule[s] *= scale;
      }
      return schedule;
    }

    function setPlayBtnState(mode) {
      // mode: "play" | "pause" | "stop"
      if (!playBtn) return;
      if (mode === "play") {
        playBtn.classList.add("active");
        playBtn.innerHTML = ICON_STOP;
        playBtn.title = "Stop sequence";
      } else if (mode === "pause") {
        playBtn.classList.remove("active");
        playBtn.innerHTML = ICON_PLAY;
        playBtn.title = "Resume sequence";
      } else {
        playBtn.classList.remove("active");
        playBtn.innerHTML = ICON_PLAY;
        playBtn.title = "Play sequence";
      }
    }

    function setPauseBtnEnabled(enabled) {
      var pauseBtn = document.getElementById("pauseBtn");
      if (!pauseBtn) return;
      if (enabled) pauseBtn.removeAttribute("disabled");
      else pauseBtn.setAttribute("disabled", "");
    }

    function startPlaySequence(fromIdx) {
      var dots = state.dotPositions;
      if (!dots || dots.length < 2) return;
      if (typeof fromIdx !== "number") fromIdx = 0;

      var schedule = buildPlaySchedule();
      if (!schedule) return;

      var ps = state.playSequence;
      clearPlayTimers();
      ps.running = true;
      ps.paused = false;
      ps.schedule = schedule;
      ps.fromIdx = fromIdx;
      ps.nextIdx = fromIdx;
      ps.audioIdx = fromIdx;
      ps.handles = ps.handles || [];

      if (state.audioOn) { ensureAudio(); startDrone(); }
      // One clock for the whole run: the audio clock when there is one,
      // otherwise wall time (mapped onto the audio clock if sound is
      // switched on part-way through).
      var useAudio = !!state.audioCtx;
      ps.now = function() { return useAudio ? state.audioCtx.currentTime : performance.now() / 1000; };
      function toAudioTime(t) {
        if (useAudio || !state.audioCtx) return t;
        return state.audioCtx.currentTime + (t - ps.now());
      }
      var t0 = ps.now() + 0.08;  // small lead-in so the first note is never clipped
      ps.timeOf = function(i) { return t0 + (schedule[i] - schedule[fromIdx]) / 1000; };
      var ctx = state.audioCtx;
      var heardDelay = ctx ? (ctx.outputLatency || 0) + (ctx.baseLatency || 0) : 0;

      setPlayBtnState("play");
      setPauseBtnEnabled(true);

      // Visuals: dot ping, detail text, map marker.
      for (var n = fromIdx; n < dots.length; n++) {
        (function(idx) {
          var delayMs = (ps.timeOf(idx) + heardDelay - ps.now()) * 1000;
          ps.timers.push(setTimeout(function() {
            if (!state.dotPositions[idx]) return;
            ps.nextIdx = idx + 1;
            triggerEventPing(idx, { audioScheduled: true, gate: gateFor(idx) });
          }, Math.max(0, delayMs)));
        })(n);
      }

      // Audio: lookahead pump.
      function pump() {
        if (!ps.running || ps.paused) return;
        var horizon = ps.now() + (document.hidden ? 1e9 : LOOKAHEAD_S);
        while (ps.audioIdx < dots.length && ps.timeOf(ps.audioIdx) < horizon) {
          var i = ps.audioIdx++;
          var h = playNote(noteSpecFor(i, gateFor(i)), toAudioTime(ps.timeOf(i)));
          if (h) ps.handles.push(h);
        }
        var audioNow = state.audioCtx ? state.audioCtx.currentTime : 0;
        ps.handles = ps.handles.filter(function(hd) { return hd.end > audioNow; });
        if (ps.audioIdx >= dots.length && ps.pump) { clearInterval(ps.pump); ps.pump = null; }
      }
      ps.pumpNow = pump;
      ps.pump = setInterval(pump, PUMP_MS);
      pump();

      // After the last note has rung out, stop -- or start again on Repeat.
      var last = dots.length - 1;
      var endAt = ps.timeOf(last) + gateFor(last) + state.adsr.r / 1000 * 0.5 + 0.25;
      ps.timers.push(setTimeout(function() {
        if (state.repeat && ps.running && !ps.paused) startPlaySequence(0);
        else stopPlaySequence();
      }, Math.max(0, (endAt - ps.now()) * 1000)));
    }

    // Hiding the tab throttles the pump's timer, so hand over the rest now.
    document.addEventListener("visibilitychange", function() {
      var ps = state.playSequence;
      if (document.hidden && ps.running && !ps.paused && ps.pumpNow) ps.pumpNow();
    });

    function pausePlaySequence() {
      var ps = state.playSequence;
      if (!ps.running || ps.paused) return;
      var now = playClockNow();
      // Resume from the first note that has not been heard yet.
      var next = ps.schedule.length;
      for (var i = ps.fromIdx || 0; i < ps.schedule.length; i++) {
        if (ps.timeOf(i) > now + 0.005) { next = i; break; }
      }
      clearPlayTimers();
      silencePending(true);
      stopDrone();
      ps.paused = true;
      ps.nextIdx = next;
      setPlayBtnState("pause");
    }

    function resumePlaySequence() {
      var ps = state.playSequence;
      if (!ps.paused) return;
      var resumeFrom = ps.nextIdx;
      if (resumeFrom >= state.dotPositions.length) resumeFrom = 0;
      startPlaySequence(resumeFrom);
    }

    if (playBtn) {
      playBtn.onclick = function() {
        var ps = state.playSequence;
        if (ps.running && !ps.paused) {
          // Currently playing -> Stop (full reset). Audio turns off.
          stopPlaySequence();
          state.audioOn = false;
          if (muteBtn) refreshMuteBtn();
        } else if (ps.paused) {
          // Paused -> Resume
          state.audioOn = true;
          if (muteBtn) refreshMuteBtn();
          resumePlaySequence();
        } else {
          // Stopped -> Start. Audio turns on for the duration.
          state.audioOn = true;
          if (muteBtn) refreshMuteBtn();
          startPlaySequence(0);
        }
      };
    }

    var pauseBtn = document.getElementById("pauseBtn");
    if (pauseBtn) {
      pauseBtn.onclick = function() {
        var ps = state.playSequence;
        if (ps.running && !ps.paused) pausePlaySequence();
        else if (ps.paused) resumePlaySequence();
      };
    }

    var repeatBtn = document.getElementById("repeatBtn");
    if (repeatBtn) {
      repeatBtn.onclick = function() {
        state.repeat = !state.repeat;
        repeatBtn.classList.toggle("active-repeat", state.repeat);
        repeatBtn.title = state.repeat ? "Repeat: on" : "Repeat: off";
      };
    }

    // Manual audio mute toggle. Independent of Play, so user can silence audio
    // mid-sequence without stopping playback, or pre-enable audio before pressing Play.
    var muteBtn = document.getElementById("muteBtn");
    var ICON_AUDIO_ON =
      '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M3 6 L3 10 L5.5 10 L9 13 L9 3 L5.5 6 Z" fill="currentColor" stroke="none"/>' +
      '<path d="M11.5 5.5 Q13 8 11.5 10.5"/>' +
      '<path d="M13 4 Q15 8 13 12"/>' +
      '</svg>';
    var ICON_AUDIO_OFF =
      '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M3 6 L3 10 L5.5 10 L9 13 L9 3 L5.5 6 Z" fill="currentColor" stroke="none"/>' +
      '<line x1="11.5" y1="5.5" x2="14.5" y2="10.5"/>' +
      '<line x1="14.5" y1="5.5" x2="11.5" y2="10.5"/>' +
      '</svg>';
    function refreshMuteBtn() {
      if (!muteBtn) return;
      muteBtn.innerHTML = state.audioOn ? ICON_AUDIO_ON : ICON_AUDIO_OFF;
      muteBtn.title = state.audioOn ? "Audio on -- click to mute" : "Audio off -- click to unmute";
      muteBtn.classList.toggle("active", state.audioOn);
    }
    if (muteBtn) {
      refreshMuteBtn();
      muteBtn.onclick = function() {
        state.audioOn = !state.audioOn;
        refreshMuteBtn();
        var ps = state.playSequence;
        if (!state.audioOn) {
          var hs = ps.handles || [];
          for (var i = 0; i < hs.length; i++) hs[i].cancel();
          ps.handles = [];
          stopDrone();
          setMasterMuted(true);
        } else if (ps.running && !ps.paused) {
          ensureAudio();
          startDrone();
        }
      };
    }

    // Speed slider
    var speedSlider = document.getElementById("speedSlider");
    var speedVal = document.getElementById("speedVal");
    if (speedSlider) {
      speedSlider.oninput = function() {
        state.playSpeed = parseFloat(this.value) || 1;
        if (speedVal) speedVal.textContent = state.playSpeed.toFixed(2).replace(/\.?0+$/, "") + "x";
      };
    }

    // Basemap selector
    var basemapSelect = document.getElementById("basemapSelect");
    if (basemapSelect) {
      basemapSelect.value = state.basemap;
      basemapSelect.onchange = function() {
        savePref("basemap", this.value);
        switchBasemap(this.value);
        // Routes are drawn into the same overlay pane so they persist across basemap swaps,
        // but redrawing keeps colors fresh in case of theme inversion etc.
        if (state.showRoute) drawAllRouteSegments(false);
      };
    }

    // Show-route toggle
    var routeToggle = document.getElementById("showRouteToggle");
    var routeSpeedWrap = document.getElementById("routeSpeedWrap");
    if (routeToggle) {
      routeToggle.checked = state.showRoute;
      if (routeSpeedWrap) routeSpeedWrap.style.display = state.showRoute ? "block" : "none";
      routeToggle.onchange = function() {
        state.showRoute = this.checked;
        if (routeSpeedWrap) routeSpeedWrap.style.display = state.showRoute ? "block" : "none";
        if (state.showRoute) {
          drawAllRouteSegments(true);
        } else {
          clearRouteSegments();
        }
      };
    }

    // Show mentioned-locations toggle (places without dates)
    var contextToggle = document.getElementById("showContextToggle");
    if (contextToggle) {
      contextToggle.checked = state.showContext;
      contextToggle.onchange = function() {
        state.showContext = this.checked;
        revealAllContextPlaces();
      };
    }

    // Route draw speed slider
    var routeSpeedSlider = document.getElementById("routeSpeedSlider");
    var routeSpeedVal = document.getElementById("routeSpeedVal");
    if (routeSpeedSlider) {
      routeSpeedSlider.oninput = function() {
        state.routeSpeed = parseFloat(this.value) || 1;
        if (routeSpeedVal) routeSpeedVal.textContent = state.routeSpeed.toFixed(2).replace(/\.?0+$/, "") + "x";
      };
    }

    // Color scale picker
    var colorScaleSelect = document.getElementById("colorScaleSelect");
    var colorScalePreview = document.getElementById("colorScalePreview");
    function refreshColorScalePreview() {
      if (colorScalePreview) colorScalePreview.style.background = colorScaleCss(state.colorScale);
    }
    if (colorScaleSelect) {
      colorScaleSelect.value = state.colorScale;
      refreshColorScalePreview();
      colorScaleSelect.onchange = function() {
        state.colorScale = this.value;
        refreshColorScalePreview();
        // Recolor existing markers and route segments without losing reveal state
        recolorMapElements();
      };
    }

    // Recolor markers + route segments to reflect a new color scale.
    // Uses event index / total events to re-derive each color.
    function recolorMapElements() {
      var totalEvents = getCurrent().events.length;
      // Markers: update inline background-color on the .pw-marker element
      for (var i = 0; i < state.mapMarkers.length; i++) {
        var rec = state.mapMarkers[i];
        var t = totalEvents > 1 ? rec.idx / (totalEvents - 1) : 0;
        var color = seqColor(t);
        var el = rec.marker.getElement();
        if (el) {
          var inner = el.querySelector(".pw-marker");
          if (inner) inner.style.background = color;
        }
      }
      // Route segments: redraw them so the new colors take effect
      if (state.showRoute) drawAllRouteSegments(false);
    }

    // ADSR preset pills (data-p attribute) -- distinct from voice picker pills
    // (data-voice attribute) which use the same .preset-pill style class.
    var presetPills = document.querySelectorAll(".preset-pill[data-p]");
    function applyPreset(name) {
      var p = ADSR_PRESETS[name];
      if (!p) return;
      state.adsr.a = p.a; state.adsr.d = p.d; state.adsr.s = p.s; state.adsr.r = p.r;
      document.getElementById("sA").value = p.a;
      document.getElementById("sD").value = p.d;
      document.getElementById("sS").value = Math.round(p.s * 100);
      document.getElementById("sR").value = p.r;
    }
    for (var pp = 0; pp < presetPills.length; pp++) {
      presetPills[pp].onclick = (function(btn) {
        return function() {
          for (var i = 0; i < presetPills.length; i++) presetPills[i].classList.remove("active");
          btn.classList.add("active");
          // Bell is more than an envelope: it also switches to an FM bell
          // tone, which stays on until another preset or voice is chosen.
          state.bellTimbre = btn.getAttribute("data-p") === "bell";
          applyPreset(btn.getAttribute("data-p"));
        };
      })(presetPills[pp]);
    }

    // Voice picker (Lead vs Bass). Each voice has its own default ADSR which
    // gets applied on switch so the envelope matches the voice's character.
    var voicePills = document.querySelectorAll(".preset-pill[data-voice]");
    function applyVoice(name) {
      var vc = VOICE_CONFIGS[name];
      if (!vc) return;
      state.voice = name;
      // Apply voice's default ADSR to give a sensible starting envelope
      var p = vc.defaultAdsr;
      state.adsr.a = p.a; state.adsr.d = p.d; state.adsr.s = p.s; state.adsr.r = p.r;
      document.getElementById("sA").value = p.a;
      document.getElementById("sD").value = p.d;
      document.getElementById("sS").value = Math.round(p.s * 100);
      document.getElementById("sR").value = p.r;
      // Deactivate ADSR preset pills since the voice's defaults don't match
      // any specific preset (they're voice-specific tunings)
      for (var i = 0; i < presetPills.length; i++) presetPills[i].classList.remove("active");
      state.bellTimbre = false;
    }
    for (var vp = 0; vp < voicePills.length; vp++) {
      voicePills[vp].onclick = (function(btn) {
        return function() {
          for (var i = 0; i < voicePills.length; i++) voicePills[i].classList.remove("active");
          btn.classList.add("active");
          applyVoice(btn.getAttribute("data-voice"));
        };
      })(voicePills[vp]);
    }

    // Filter type picker (Low-pass vs Band-pass). Takes effect on the next
    // note played -- playNote reads state.filterType directly.
    var filterPills = document.querySelectorAll(".preset-pill[data-filter]");
    for (var fp = 0; fp < filterPills.length; fp++) {
      filterPills[fp].onclick = (function(btn) {
        return function() {
          for (var i = 0; i < filterPills.length; i++) filterPills[i].classList.remove("active");
          btn.classList.add("active");
          state.filterType = btn.getAttribute("data-filter");
        };
      })(filterPills[fp]);
    }

    // Key + scale pickers. Changes take effect immediately for the next note
    // played (no need to re-render anything visual; pitchFor reads state).
    var scaleRootSelect = document.getElementById("scaleRootSelect");
    var scaleTypeSelect = document.getElementById("scaleTypeSelect");
    if (scaleRootSelect) {
      scaleRootSelect.value = state.scaleRoot;
      scaleRootSelect.onchange = function() { state.scaleRoot = this.value; retuneDrone(); };
    }
    if (scaleTypeSelect) {
      scaleTypeSelect.value = state.scaleType;
      scaleTypeSelect.onchange = function() { state.scaleType = this.value; };
    }

    var droneToggle = document.getElementById("droneToggle");
    if (droneToggle) {
      droneToggle.checked = state.droneOn;
      droneToggle.onchange = function() {
        state.droneOn = this.checked;
        savePref("droneOn", state.droneOn);
        var ps = state.playSequence;
        if (!state.droneOn) stopDrone();
        else if (ps.running && !ps.paused) startDrone();
      };
    }

    function readSliders() {
      state.adsr.a = +document.getElementById("sA").value;
      state.adsr.d = +document.getElementById("sD").value;
      state.adsr.s = +document.getElementById("sS").value / 100;
      state.adsr.r = +document.getElementById("sR").value;
      // Deactivate preset pills since user is customizing -- except Bell,
      // whose pill also shows that the bell tone is still on.
      for (var i = 0; i < presetPills.length; i++) {
        if (state.bellTimbre && presetPills[i].getAttribute("data-p") === "bell") continue;
        presetPills[i].classList.remove("active");
      }
    }
    var sliderIds = ["sA","sD","sS","sR"];
    for (var sl = 0; sl < sliderIds.length; sl++) {
      var slEl = document.getElementById(sliderIds[sl]);
      if (slEl) slEl.oninput = readSliders;
    }

    // ---- HERO BACKGROUND WAVE ANIMATION ----
    function initHeroBgWave() {
      var w1 = document.getElementById("bgWave1");
      var w2 = document.getElementById("bgWave2");
      var w3 = document.getElementById("bgWave3");
      var w4 = document.getElementById("bgWave4");
      if (!w1) return;  // hero may not be present
      var W = 280, H = 80, MY = H / 2;
      var startMs = null;

      // Build a path that mimics the precision-encoding shape of the real waveform:
      // amplitude grows non-linearly left to right, frequency rises sharply on the right.
      // ampMod oscillates the overall amplitude over time so the wave breathes a little.
      function buildPath(t, phaseOffset, freqMul, ampMul) {
        var d = "", pts = 220;
        // Slow breathing modulation, different rate per layer
        var breathe = 0.85 + 0.15 * Math.sin(t * 0.35 + phaseOffset);
        for (var i = 0; i <= pts; i++) {
          var x = i / pts;
          var baseAmp = 0.12 + 0.45 * Math.pow(x, 1.7);
          var amp = baseAmp * breathe * ampMul;
          // Two-component frequency: a slowly-rising base + a finer-detail term on the right
          var freq = (2 + 22 * Math.pow(x, 1.6)) * freqMul;
          var ph = x * freq + t * 0.45 + phaseOffset;
          // Sum sine + small second harmonic for richer shape
          var y = Math.sin(ph) * amp + Math.sin(ph * 2.1 + 0.7) * amp * 0.18;
          var px = x * W;
          var py = MY - y * (MY - 6);
          d += (i === 0 ? "M" : "L") + px.toFixed(1) + "," + py.toFixed(1) + " ";
        }
        return d;
      }

      function frame(t) {
        // Four layers at different phases / frequencies / amplitudes
        if (w1) w1.setAttribute("d", buildPath(t, 0,    1.00, 1.00));
        if (w2) w2.setAttribute("d", buildPath(t, 1.7,  0.78, 0.85));
        if (w3) w3.setAttribute("d", buildPath(t, 3.1,  1.22, 0.65));
        // Glow layer: slower, broader, used as a soft background sheen
        if (w4) w4.setAttribute("d", buildPath(t * 0.45, 2.4, 0.6, 1.15));
      }

      // The loop only runs while the hero is actually on screen: it stops
      // when the tab is hidden, the sidebar is collapsed, or the hero is
      // scrolled/clipped out of view, and restarts when it comes back.
      // Previously it rebuilt four 220-point paths every frame, forever.
      var running = false, visible = true;
      var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      function shouldRun() {
        if (!visible || document.hidden) return false;
        var shell = document.getElementById("appShell");
        return !(shell && shell.classList.contains("sidebar-collapsed"));
      }
      function loop(ts) {
        if (!shouldRun()) { running = false; startMs = null; return; }
        if (!startMs) startMs = ts;
        frame((ts - startMs) / 1000);
        requestAnimationFrame(loop);
      }
      function start() {
        if (running || reduceMotion || !shouldRun()) return;
        running = true;
        requestAnimationFrame(loop);
      }
      state.heroResume = start;
      if (reduceMotion) { frame(0); return; }   // one static frame, no loop
      if (window.IntersectionObserver) {
        new IntersectionObserver(function(entries) {
          visible = entries[0].isIntersecting && entries[0].intersectionRect.width > 0;
          if (visible) start();
        }).observe(w1.ownerSVGElement || w1);
      }
      document.addEventListener("visibilitychange", function() { if (!document.hidden) start(); });
      start();
    }

    // ---- VIEW TOGGLE (Waveform / Map / Both) ----
    var viewBtns = document.querySelectorAll(".view-btn");
    var canvasBody = document.getElementById("canvasBody");
    for (var vb = 0; vb < viewBtns.length; vb++) {
      viewBtns[vb].onclick = (function(btn) { return function() {
        var target = btn.getAttribute("data-view");
        for (var i = 0; i < viewBtns.length; i++) viewBtns[i].classList.remove("active");
        btn.classList.add("active");
        canvasBody.setAttribute("data-view", target);
        savePref("view", target);
        // Leaflet needs invalidateSize() whenever its container size changes
        if (target === "map" || target === "both") {
          ensureLeaflet().then(function() { setTimeout(function() {
            if (!state.map) return;
            state.map.invalidateSize();
            // The initial fit-to-bounds after import/reset may have run while
            // this container was hidden (Leaflet can't measure a hidden
            // element), producing a meaningless zoom -- correct it now that
            // the container is actually visible and measurable. Only do this
            // once per reset so it never overrides a manual pan/zoom the user
            // makes afterward.
            if (state.mapNeedsInitialFit) {
              fitMapToMarkers();
              state.mapNeedsInitialFit = false;
            }
          }, 60); }, function() {
            setMapStatus("The map library could not be loaded. Check your connection and try again.");
          });
        }
      }; })(viewBtns[vb]);
    }
    // Restore the last view before the first render so the map is fitted
    // while its container is actually visible.
    if (prefs.view === "map" || prefs.view === "both") {
      var savedViewBtn = document.querySelector('.view-btn[data-view="' + prefs.view + '"]');
      if (savedViewBtn) savedViewBtn.onclick();
    }

    // ---- SIDEBAR COLLAPSE ----
    var sidebarToggle = document.getElementById("sidebarToggle");
    var appShell = document.getElementById("appShell");
    var sidebar = document.getElementById("sidebar");
    var savedSidebarWidth = (prefs.sidebarWidth >= 240 && prefs.sidebarWidth <= 520) ? prefs.sidebarWidth : 300;
    // Apply the default max width on initial load
    if (sidebar) {
      sidebar.style.width = savedSidebarWidth + "px";
      if (sidebarToggle) sidebarToggle.style.left = (savedSidebarWidth - 12) + "px";
    }
    // Narrow screens: the sidebar is a slide-over drawer (see styles.css)
    // and starts closed so the visualization is what the user sees first.
    var MOBILE_MQ = window.matchMedia ? window.matchMedia("(max-width: 900px)") : null;
    if (MOBILE_MQ && MOBILE_MQ.matches && appShell) appShell.classList.add("sidebar-collapsed");
    else if (prefs.sidebarCollapsed && appShell) appShell.classList.add("sidebar-collapsed");
    var sidebarScrim = document.getElementById("sidebarScrim");
    if (sidebarScrim && sidebarToggle) {
      sidebarScrim.onclick = function() {
        if (appShell && !appShell.classList.contains("sidebar-collapsed")) sidebarToggle.onclick();
      };
    }
    if (sidebarToggle && appShell && sidebar) {
      sidebarToggle.onclick = function() {
        var isCollapsed = appShell.classList.contains("sidebar-collapsed");
        if (isCollapsed) {
          // Expanding: restore previous width and toggle position
          appShell.classList.remove("sidebar-collapsed");
          if (MOBILE_MQ && MOBILE_MQ.matches && Math.abs(appShell.getBoundingClientRect().top) > 2) {
            appShell.scrollIntoView({ block: "start" });
          }
          sidebar.style.width = savedSidebarWidth + "px";
          sidebarToggle.style.left = (savedSidebarWidth - 12) + "px";
          if (state.heroResume) state.heroResume();
        } else {
          // Collapsing: remember current width, then clear inline so CSS rule (width:0) takes over
          if (sidebar.offsetWidth > 0) savedSidebarWidth = sidebar.offsetWidth;
          appShell.classList.add("sidebar-collapsed");
          sidebar.style.width = "";
          sidebarToggle.style.left = "";  // CSS rule will pin it to 8px
        }
        sidebarToggle.setAttribute("aria-expanded", appShell.classList.contains("sidebar-collapsed") ? "false" : "true");
        // Only remember the collapsed state on wide screens; the drawer on
        // narrow screens always starts closed.
        if (!(MOBILE_MQ && MOBILE_MQ.matches)) savePref("sidebarCollapsed", appShell.classList.contains("sidebar-collapsed"));
        if (state.map) setTimeout(function() { state.map.invalidateSize(); }, 260);
      };
      sidebarToggle.setAttribute("aria-expanded", appShell.classList.contains("sidebar-collapsed") ? "false" : "true");
    }

    // ---- SIDEBAR RESIZE (drag right edge) ----
    var resizeHandle = document.getElementById("sidebarResize");
    if (resizeHandle && sidebar && appShell) {
      var dragging = false;
      var startX = 0, startW = 280;
      var MIN_W = 240, MAX_W = 520;

      function onDown(e) {
        dragging = true;
        startX = e.clientX;
        startW = sidebar.offsetWidth;
        appShell.classList.add("sidebar-resizing");
        resizeHandle.classList.add("dragging");
        document.addEventListener("mousemove", onMove);
        document.addEventListener("mouseup", onUp);
        e.preventDefault();
      }
      function onMove(e) {
        if (!dragging) return;
        var w = startW + (e.clientX - startX);
        if (w < MIN_W) w = MIN_W;
        if (w > MAX_W) w = MAX_W;
        sidebar.style.width = w + "px";
        if (sidebarToggle) sidebarToggle.style.left = (w - 12) + "px";
        savedSidebarWidth = w;  // remember the new width for collapse-then-expand
      }
      function onUp() {
        if (!dragging) return;
        dragging = false;
        appShell.classList.remove("sidebar-resizing");
        resizeHandle.classList.remove("dragging");
        savePref("sidebarWidth", savedSidebarWidth);
        document.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseup", onUp);
        if (state.map) setTimeout(function() { state.map.invalidateSize(); }, 80);
      }
      resizeHandle.addEventListener("mousedown", onDown);
    }

    // ---- RAIL BUTTONS: zoom in/out, fit ----
    // These act on whichever view is currently visible. For the waveform we
    // scale the SVG via a transform on the wave group; for the map we use Leaflet.
    function getActiveView() { return canvasBody.getAttribute("data-view"); }

    var zoomInBtn = document.getElementById("zoomInBtn");
    var zoomOutBtn = document.getElementById("zoomOutBtn");
    var fitBtn = document.getElementById("fitBtn");

    if (zoomInBtn) zoomInBtn.onclick = function() {
      var v = getActiveView();
      if (v === "map" || v === "both") { if (state.map) state.map.zoomIn(); }
      if (v === "waveform" || v === "both") zoomWave(1.25);
    };
    if (zoomOutBtn) zoomOutBtn.onclick = function() {
      var v = getActiveView();
      if (v === "map" || v === "both") { if (state.map) state.map.zoomOut(); }
      if (v === "waveform" || v === "both") zoomWave(0.8);
    };
    if (fitBtn) fitBtn.onclick = function() {
      var v = getActiveView();
      if (v === "map" || v === "both") fitMapToMarkers();
      if (v === "waveform" || v === "both") resetWaveZoom();
    };

    // Wave zoom state -- applied as a transform on the SVG content via viewBox.
    // waveViewCenter is the x-coordinate (in the original 0..900 space) that
    // stays centered in the current view; zooming re-scales around it instead
    // of always recentering on the timeline's midpoint, so a user can pan over
    // to a cluster of close-together events and then zoom in on it.
    state.waveZoom = 1;
    state.waveViewCenter = WAVE.W / 2;
    function zoomWave(factor) {
      state.waveZoom = Math.max(0.5, Math.min(40, state.waveZoom * factor));
      applyWaveZoom();
    }
    function resetWaveZoom() {
      state.waveZoom = 1;
      state.waveViewCenter = WAVE.W / 2;
      applyWaveZoom();
    }
    function applyWaveZoom() {
      var svg = document.getElementById("waveSvg");
      if (!svg) return;
      // Adjust viewBox: original is "0 0 900 200"; zooming in narrows the box.
      var W = WAVE.W, H = WAVE.H;
      var vw = W / state.waveZoom, vh = H;
      var half = vw / 2;
      // Clamp the center so the viewBox never runs past the timeline's edges.
      // When zoomed out to (or below) 1x there's no room to pan at all.
      var center = half >= W / 2 ? W / 2 : Math.max(half, Math.min(W - half, state.waveViewCenter));
      state.waveViewCenter = center;
      var x = center - half;
      svg.setAttribute("viewBox", x.toFixed(2) + " 0 " + vw.toFixed(2) + " " + vh);
      // Only offer the "grab to pan" cursor once there's actually room to pan --
      // at 1x the whole timeline is already visible, so a drag would be a no-op.
      svg.classList.toggle("wave-pannable", half < W / 2);
    }

    // ---- WAVE PAN (drag to scroll the zoomed-in view) ----
    (function() {
      var svg = document.getElementById("waveSvg");
      if (!svg) return;
      // Movement below this doesn't count as a drag yet -- without a
      // threshold, any mousedown immediately starts nudging the viewBox, so
      // ordinary mouse jitter during a plain click on a dot can shift the
      // dot out from under the cursor before mouseup fires, and the click on
      // it silently never registers (this broke click-to-pulse).
      var DRAG_THRESHOLD = 4;
      var tracking = false, panning = false, startClientX = 0, startCenter = 450;
      function onDown(e) {
        // Nothing to pan at 1x -- don't even attach the drag listeners.
        if (state.waveZoom <= 1) return;
        tracking = true;
        panning = false;
        startClientX = e.clientX;
        startCenter = state.waveViewCenter;
        document.addEventListener("mousemove", onMove);
        document.addEventListener("mouseup", onUp);
      }
      function onMove(e) {
        if (!tracking) return;
        var dx = e.clientX - startClientX;
        if (!panning) {
          if (Math.abs(dx) < DRAG_THRESHOLD) return;  // still just a click so far
          panning = true;
          svg.classList.add("wave-panning");
        }
        e.preventDefault();  // avoid native text selection once it's a real drag
        var vw = WAVE.W / state.waveZoom;
        var rect = svg.getBoundingClientRect();
        if (rect.width <= 0) return;
        // Dragging right should reveal earlier (smaller-x) content, like
        // panning a map: the view center moves opposite the cursor delta.
        var deltaViewboxUnits = dx * (vw / rect.width);
        state.waveViewCenter = startCenter - deltaViewboxUnits;
        applyWaveZoom();
      }
      function onUp() {
        tracking = false;
        panning = false;
        svg.classList.remove("wave-panning");
        document.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseup", onUp);
      }
      svg.addEventListener("mousedown", onDown);
    })();

    // ---- HOVER TIME CURSOR ----
    // Moving over the waveform shows a hairline with the year under the
    // pointer and, in the detail box, who held the work at that moment.
    (function() {
      var svg = document.getElementById("waveSvg");
      if (!svg) return;
      var DEFAULT_DETAIL = "Hover for details. Click any dot, or press Play.";
      function hide() {
        var c = state.waveCursor;
        if (!c || !c.g) return;
        c.g.style.display = "none";
        if (c.detailByCursor) {
          document.getElementById("detail").innerHTML = DEFAULT_DETAIL;
          c.detailByCursor = false;
        }
      }
      svg.addEventListener("pointermove", function(e) {
        var c = state.waveCursor;
        if (!c || !c.g || !c.g.parentNode) return;
        var r = svg.getBoundingClientRect();
        if (r.width <= 0) return;
        var vb = (svg.getAttribute("viewBox") || ("0 0 " + WAVE.W + " " + WAVE.H)).split(/\s+/).map(Number);
        var x = vb[0] + (e.clientX - r.left) / r.width * vb[2];
        var frac = (x - c.padX) / (c.W - c.padX * 2);
        if (frac < 0 || frac > 1) { hide(); return; }
        var year = c.t0 + frac * c.span;
        c.g.style.display = "";
        c.line.setAttribute("x1", x.toFixed(1)); c.line.setAttribute("x2", x.toFixed(1));
        var bw = 36, bx = Math.max(vb[0] + 2, Math.min(vb[0] + vb[2] - bw - 2, x - bw / 2));
        c.box.setAttribute("x", bx.toFixed(1)); c.text.setAttribute("x", (bx + bw / 2).toFixed(1));
        c.text.textContent = String(Math.round(year));
        // Over a dot, the dot's own hover text wins.
        var t = e.target, cls = t && t.getAttribute && (t.getAttribute("class") || "");
        if (cls === "ev-hit" || cls === "ev-dot") return;
        var held = c.events[0], next = null;
        for (var i = 0; i < c.events.length; i++) {
          if (c.events[i].date <= year) held = c.events[i];
          else { next = c.events[i]; break; }
        }
        var html = "<b>" + Math.round(year) + "</b> &middot; held by " + esc(held.owner) +
          " <span style='font-size:11px;color:var(--text-dim);'>(" + esc(held.place) + ", since " + esc(fmtDate(held.date, held.precision)) + ")</span>";
        if (next && next.linkedToPrevious === false) {
          html += "<br><span style='font-size:11px;color:var(--text-dim);'>Transfer to the next owner is not documented.</span>";
        }
        document.getElementById("detail").innerHTML = html;
        c.detailByCursor = true;
      });
      svg.addEventListener("pointerleave", hide);
    })();

    // The app is the last section of a longer page. "In view" means it
    // covers the middle of the viewport.
    function appInView() {
      if (!appShell) return true;
      var r = appShell.getBoundingClientRect(), mid = window.innerHeight / 2;
      return r.top < mid && r.bottom > mid;
    }

    // ---- GLOBAL KEYS ----
    // Space toggles Play when focus is not in a control; Escape closes the
    // narrow-screen drawer.
    document.addEventListener("keydown", function(e) {
      var t = e.target, tag = (t && t.tagName) || "";
      var inControl = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON" ||
        tag === "SUMMARY" || tag === "A" || (t && t.isContentEditable) ||
        (t && t.getAttribute && t.getAttribute("class") === "ev-hit");
      if (e.key === " " && !inControl && appInView()) {
        e.preventDefault();
        if (playBtn) playBtn.click();
      } else if (e.key === "Escape" && appShell && MOBILE_MQ && MOBILE_MQ.matches &&
                 !appShell.classList.contains("sidebar-collapsed") && sidebarToggle) {
        sidebarToggle.onclick();
      }
    });

    function fitMapToMarkers() {
      if (!state.map) return;
      var bounds = [];
      for (var i = 0; i < state.mapMarkers.length; i++) {
        bounds.push(state.mapMarkers[i].marker.getLatLng());
      }
      // If no markers revealed yet, fall back to all known coords
      if (bounds.length === 0) {
        var art = getCurrent();
        for (var j = 0; j < art.events.length; j++) {
          var c = placeCoords(art.events[j].place);
          if (c) bounds.push(c);
        }
      }
      if (bounds.length > 0) state.map.fitBounds(bounds, { padding: [40, 40], maxZoom: 6 });
      else state.map.setView([20, 0], 2);
    }

    // Re-render the waveform whenever its container changes size (window
    // resize, sidebar drag/collapse, view switch) so the viewBox stays at
    // 1 unit = 1 px. Coalesced to one render per frame.
    (function() {
      var svg = document.getElementById("waveSvg");
      if (!svg || !window.ResizeObserver) return;
      var pending = null;
      new ResizeObserver(function() {
        if (pending) return;
        pending = requestAnimationFrame(function() {
          pending = null;
          if (!measureWave()) return;
          var revealing = !!state.revealRaf;
          stopAllAnim();
          renderWave();
          if (revealing) startRevealThenAnim();
        });
      }).observe(svg);
    })();

    initHeroBgWave();
    updateStripPlaceholder();
    initTheme(); renderAll();

    // The app starts below the fold now. Hold the wave's left-to-right
    // reveal until the app scrolls into view so it is actually seen, and
    // close the narrow-screen drawer if the user scrolls back up the page.
    if (appShell && window.IntersectionObserver) {
      var revealPending = !appInView();
      if (revealPending) stopAllAnim();
      new IntersectionObserver(function(entries) {
        var en = entries[0];
        if (en.intersectionRatio >= 0.35 && revealPending) {
          revealPending = false;
          startRevealThenAnim();
        }
        if (en.intersectionRatio < 0.35 && MOBILE_MQ && MOBILE_MQ.matches &&
            !appShell.classList.contains("sidebar-collapsed") && sidebarToggle) {
          sidebarToggle.onclick();
        }
      }, { threshold: [0, 0.35] }).observe(appShell);
    }

    // Shared with landing.js (the animated example at the top of the page).
    window.PW = {
      artworks: ARTWORKS,
      buildSamples: buildSamples,
      fmtDate: fmtDate,
      esc: esc,
      loadArtwork: function(id) {
        var sel = document.getElementById("sampleSelect");
        if (!sel) return;
        sel.value = id;
        if (sel.onchange) sel.onchange();
        else sel.dispatchEvent(new Event("change"));
      }
    };

  } catch(e) {
    var box=document.getElementById("errBox");
    if(box){box.style.display="block";box.textContent="Init error: "+(e&&e.message?e.message:String(e));}
  }
})();
