/**
 * Seasonal "where to go" guides. Editorial only — the page shell
 * (src/components/guides/SeasonalGuide.tsx) pulls live city names/flags from the DB for the
 * `city` slugs below, so every pick links to a real SouloSpotter city page.
 *
 * Climate statements are deliberately general ("typically", "roughly"): seasons shift year
 * to year, and we'd rather be broadly right than falsely precise. Costs/prices are not
 * quoted. Review each January/September.
 */

export type SeasonalPick = {
  /** City.slug in the database. */
  city: string;
  /** Why it works for this season — one or two sentences. */
  why: string;
  /** An honest caveat, if there is one. */
  watch?: string;
};

export type SeasonalGroup = {
  heading: string;
  blurb: string;
  picks: SeasonalPick[];
};

export type SeasonalGuide = {
  /** URL slug: the guide lives at /guides/{slug}. */
  slug: string;
  /** Short label for the breadcrumb. */
  crumb: string;
  /** <title> without the brand suffix; {year} is replaced at render time. */
  metaTitle: string;
  metaDescription: string;
  h1: string;
  kicker: string;
  intro: string;
  /** Shown under the intro, e.g. "December 2026". Bump it whenever the guide is reviewed. */
  updated?: string;
  /** Links to sibling guides shown at the end of the page. */
  related: { slug: string; label: string }[];
  groups: SeasonalGroup[];
  /** Optional "think twice" list: popular places that are a poor fit right now. */
  thinkTwice?: { heading: string; items: { place: string; note: string }[] };
  tips: { heading: string; body: string }[];
  faqs: { question: string; answer: string }[];
};

export const SEASONAL_GUIDES: Record<string, SeasonalGuide> = {
  "escape-winter": {
    slug: "escape-winter",
    crumb: "Escape the Winter",
    updated: "December 2026",
    related: [
      { slug: "beach-christmas", label: "🏖️ Flying from a cold country? Beach Christmas ideas by where you're coming from" },
      { slug: "winter-wonderland", label: "❄️ Prefer to enjoy winter? Christmas markets, snow & cosy cities" },
    ],
    metaTitle: "Where to Go in November & December to Escape Winter ({year})",
    metaDescription:
      "Warm places to travel solo from November to February: dry-season Southeast Asia, India, Mexico, the Caribbean, Cape Town and Southern Hemisphere summer.",
    h1: "Where to Go in November & December to Escape Winter",
    kicker: "Seasonal Guide",
    intro:
      "If you'd rather swap grey skies for sunshine between November and February, the good news is that half the world is entering its best weather right now. Southeast Asia's dry season is starting, India is sunny and cool, the Caribbean and Central America dry out after hurricane season, and the Southern Hemisphere is heading into summer. This guide sorts the best solo-friendly places by region, says why each works right now, and flags the popular spots that are actually in their wet season so you don't book the wrong one.",
    groups: [
      {
        heading: "Southeast Asia: dry season, warm days",
        blurb:
          "The northeast monsoon has passed on most of the mainland, so from roughly November the weather turns dry, sunny and comfortable. It's peak season, so prices rise around Christmas and New Year — booking early, or going in November, helps.",
        picks: [
          { city: "chiang-mai", why: "The 'cool season' (roughly November to February) means sunny days, cooler mornings and evenings, and the best weather of the year for temples and hiking.", watch: "Smoke from seasonal burning usually builds from around February, so November to January is the sweet spot." },
          { city: "phuket", why: "The Andaman coast is in its drier, high season from about November, with calmer seas for beaches and boat trips.", watch: "Christmas–New Year is the busiest and most expensive fortnight of the year." },
          { city: "siem-reap", why: "Cambodia is typically dry and at its most comfortable from November to February — the best window for Angkor Wat's sunrise and long temple days." },
          { city: "el-nido", why: "Palawan's dry season runs roughly from November into May, making it prime time for island-hopping tours and clear water." },
          { city: "luang-prabang", why: "Laos is cool, dry and green after the rains, with misty mornings and pleasant temperatures for cycling and waterfall days." },
          { city: "ho-chi-minh-city", why: "Southern Vietnam is in its dry season from about November — hot, but with far less rain than mid-year." },
          { city: "penang", why: "Malaysia's west coast tends to dry out from around December, when the food-and-heritage island city is at its most pleasant." },
        ],
      },
      {
        heading: "India: sunny, dry and cool",
        blurb:
          "Winter is India's best travel season for much of the north and west: sunny days, comfortable temperatures and little rain. Nights can be properly cold in the north, so pack layers.",
        picks: [
          { city: "jaipur", why: "Rajasthan is at its best from about November to February, with clear skies and mild days that are ideal for forts and palaces." },
          { city: "udaipur", why: "The lake city is pleasantly cool and dry, with the best conditions for sunset boat rides and rooftop dinners." },
          { city: "varanasi", why: "Cooler weather makes the ghats and old-city lanes far more comfortable to explore on foot.", watch: "Winter mornings can be foggy, which sometimes delays trains and flights." },
          { city: "rishikesh", why: "Clear, sunny days for yoga and river rafting, with cold nights and mornings — bring warm layers.", watch: "Very cold in December and January at night." },
        ],
      },
      {
        heading: "Mexico & Central America: the dry season begins",
        blurb:
          "After the rainy season, the dry (and high) season starts from around November in Mexico and December in Central America — sunny, comfortable and ideal for beaches, ruins and hikes.",
        picks: [
          { city: "tulum", why: "Dry, sunny weather and calm Caribbean water make it a classic winter-sun choice.", watch: "Prices rise sharply over Christmas and New Year." },
          { city: "oaxaca", why: "Dry, warm days and cool evenings, and early November brings the spectacular Day of the Dead celebrations.", watch: "Book accommodation far ahead for Day of the Dead (1–2 November)." },
          { city: "puerto-escondido", why: "Dry-season sunshine, warm ocean and consistent surf on the Pacific coast." },
          { city: "mexico-city", why: "Dry, sunny winter days (with chilly nights) are the most comfortable time to explore the capital's museums, markets and food scene." },
          { city: "manuel-antonio", why: "Costa Rica's Pacific coast typically dries out from around December — beaches, wildlife and rainforest walks in peak season." },
          { city: "boquete", why: "Panama's highlands enjoy clear, cool, drier weather from about December, ideal for coffee farms and hiking." },
        ],
      },
      {
        heading: "Colombia & the Caribbean: after hurricane season",
        blurb:
          "The Atlantic hurricane season officially ends on 30 November, and the Caribbean's dry season runs from about December to April, with warm, sunny days and calmer seas.",
        picks: [
          { city: "cartagena", why: "Colombia's Caribbean coast is typically at its driest and sunniest from about December, when the walled old town is at its best." },
          { city: "santa-marta", why: "The gateway to Tayrona National Park and Caribbean beaches is drier and less humid in the winter months." },
          { city: "san-juan", why: "Warm, dry weather, beaches, history and food make Puerto Rico's capital an easy winter escape." },
          { city: "negril", why: "Jamaica's seven-mile beach is sunny and dry through the winter high season." },
          { city: "bridgetown", why: "Barbados is warm and dry in the winter months, with calm west-coast beaches." },
        ],
      },
      {
        heading: "South America: it's summer down there",
        blurb:
          "December to February is summer in the Southern Cone — long days, beach weather and the best trekking conditions in Patagonia. It's also peak season, so book early.",
        picks: [
          { city: "buenos-aires", why: "Warm to hot summer evenings suit the city's late dining and rooftop culture.", watch: "Can be very hot and humid in January." },
          { city: "bariloche", why: "Lake District summer: warm days for lakes, hiking and the Seven Lakes road." },
          { city: "puerto-natales", why: "The gateway to Torres del Paine — the December to February window offers the longest days and the most accessible trails.", watch: "Strong winds and sudden weather changes are normal; book treks well ahead." },
          { city: "punta-del-este", why: "Uruguay's beach resort peaks from December, with the coast at its liveliest." },
          { city: "florianopolis", why: "Southern Brazil's island of beaches is in full summer swing." },
        ],
      },
      {
        heading: "Africa & the Middle East: sunshine and safari",
        blurb:
          "North Africa and Egypt are mild and sunny in winter, and southern Africa is heading into summer.",
        picks: [
          { city: "marrakech", why: "Sunny, comfortable days ideal for souks and gardens, though nights are cool.", watch: "Evenings and mornings can be properly chilly — bring a warm layer." },
          { city: "luxor", why: "Upper Egypt is at its best from about November to February: mild days for the temples and tombs, without summer's extreme heat." },
          { city: "dahab", why: "Mild, sunny days on the Red Sea coast for diving, snorkelling and desert trips." },
          { city: "cape-town", why: "Long summer days for beaches, Table Mountain and the winelands.", watch: "Peak season from December, so book accommodation early." },
          { city: "zanzibar", why: "Hot and increasingly dry from around mid-December, with the best beach weather usually in January and February.", watch: "Short rains often fall in November." },
        ],
      },
      {
        heading: "Australia & New Zealand: summer starts",
        blurb: "Summer begins in December, with long, bright days.",
        picks: [
          { city: "byron-bay", why: "Beach and surf season in full swing, with a laid-back solo-traveller scene." },
          { city: "melbourne", why: "Warm summer days for the city's cafés, street art and festivals.", watch: "Melbourne's weather can change fast, so carry a layer." },
          { city: "queenstown", why: "Long, bright days for hiking, lakes and adventure sports.", watch: "December and January are peak season with high prices." },
        ],
      },
    ],
    thinkTwice: {
      heading: "Popular winter picks that are actually in their wet season",
      items: [
        { place: "Bali & Ubud", note: "The wet season typically runs from about November to March, with frequent, heavy afternoon showers. Still doable, but expect rain — consider Thailand or Mexico for reliably dry weather." },
        { place: "Koh Tao & the Gulf of Thailand islands", note: "The Gulf side usually gets its heaviest rain from around October to December. The Andaman coast (Phuket) is a safer bet in these months." },
        { place: "Hanoi & northern Vietnam", note: "Winters are cool, grey and often drizzly rather than sunny. Southern Vietnam is warmer and drier." },
        { place: "Cusco & the Peruvian Andes", note: "November to March is the rainy season in the highlands, and trekking conditions are trickier." },
      ],
    },
    tips: [
      {
        heading: "Book the Christmas–New Year window early",
        body: "Roughly 20 December to 5 January is the most expensive and busiest period almost everywhere warm. If your dates are flexible, travelling in November or after the first week of January is often noticeably cheaper and calmer — with the same weather.",
      },
      {
        heading: "Check visas before you commit",
        body: "Entry rules vary by passport and change often. Our visa table shows visa-free, e-Visa or visa-required at a glance for popular destinations, with a link to each official source.",
      },
      {
        heading: "Sort your insurance and phone data before you fly",
        body: "Winter destinations are peak season for motorbike accidents, water activities and stomach bugs, so make sure your cover fits what you'll actually be doing. An eSIM set up before you land gives you data from the airport, which is handy for getting a taxi or booking a first night.",
      },
    ],
    faqs: [
      {
        question: "Where is the best place to go in November to escape the cold?",
        answer:
          "For reliably dry, sunny weather in November, the strongest bets are mainland Southeast Asia (northern and western Thailand, Cambodia, Laos), India (Rajasthan and the north), Mexico's dry-season regions, and the Southern Hemisphere as summer begins. Check each destination's specific rainfall pattern — for example, Bali and the Gulf of Thailand islands are wetter at this time.",
      },
      {
        question: "What are the cheapest warm places to travel in winter?",
        answer:
          "Southeast Asia (Thailand, Cambodia, Laos, Vietnam), India and parts of Latin America such as Colombia and Mexico's smaller cities usually offer the lowest daily costs, especially outside the Christmas–New Year peak. Flights are usually the biggest cost, so compare prices across several dates.",
      },
      {
        question: "Is it still hurricane season in the Caribbean in December?",
        answer:
          "The Atlantic hurricane season officially runs from 1 June to 30 November, and the risk falls sharply by December, when the Caribbean's dry season begins. Storms outside the official season are uncommon but not impossible, so check forecasts and consider insurance.",
      },
      {
        question: "When should I book flights and hotels for Christmas and New Year?",
        answer:
          "As early as you comfortably can — the peak dates from around 20 December to 5 January sell out and cost the most. Shifting your trip by even a week on either side often saves a lot. Flexible cancellation terms are worth paying a little extra for.",
      },
      {
        question: "Is it safe to travel alone during the winter holidays?",
        answer:
          "Yes, and it's a great time to meet other travellers, since hostels and group tours are busy. The usual precautions apply: book your first nights in advance, arrange transport from the airport, and take extra care with belongings in crowded places.",
      },
    ],
  },

  "winter-wonderland": {
    slug: "winter-wonderland",
    crumb: "Winter Wonderland",
    updated: "December 2026",
    related: [
      { slug: "white-christmas", label: "🎄 Coming from a warm country? White Christmas ideas by where you're flying from" },
      { slug: "escape-winter", label: "☀️ Want to escape the cold? Warm places for November to February" },
    ],
    metaTitle: "Best Places to Spend Winter: Christmas Markets & Snow ({year})",
    metaDescription:
      "Where to enjoy winter, not escape it: Christmas markets, snowy Nordic and Canadian cities, northern lights and cosy solo-friendly city breaks.",
    h1: "Best Places to Spend Winter: Christmas Markets, Snow & Cosy Cities",
    kicker: "Seasonal Guide",
    intro:
      "Some cities are at their best in the cold. From late November, Central and Northern Europe fill with Christmas markets, mulled wine and lights; the Nordic capitals turn cosy and candlelit; and Canada and the Alps offer proper snow. Winter is also a very solo-friendly season: markets, museums, cafés and thermal baths are all easy to enjoy alone, and prices outside the peak dates can be gentler than summer.",
    groups: [
      {
        heading: "Christmas markets (roughly late November to 23 December)",
        blurb:
          "Most traditional markets open in the last week of November and run until around 23 or 24 December (some go on to New Year). Go on a weekday evening for the best atmosphere and the smallest crowds.",
        picks: [
          { city: "munich", why: "Bavaria's capital has a market on Marienplatz and several themed ones, with hot mulled wine, roasted almonds and classic wooden-stall crafts." },
          { city: "vienna", why: "Markets in front of the City Hall and around the old town, plus a city full of cafés and concert halls for warming up in." },
          { city: "prague", why: "The Old Town Square market under a giant tree, with the astronomical clock and cobbled lanes as a backdrop." },
          { city: "tallinn", why: "Estonia's medieval old town is a fairytale in winter, with a market in the main square and a long Christmas-tree tradition." },
          { city: "budapest", why: "Festive markets in the city centre, plus thermal baths that are at their most enjoyable in freezing weather." },
          { city: "krakow", why: "A market on the huge Main Square, warm Polish food and very approachable prices." },
          { city: "salzburg", why: "A classic Alpine-town Christmas market beneath the fortress, with a strong music and Advent tradition." },
          { city: "copenhagen", why: "Candlelit, cosy 'hygge' streets and festive decorations, including the seasonal Tivoli Gardens.", watch: "One of the pricier cities in Europe." },
          { city: "riga", why: "A festive old town with markets and a proud Christmas-tree tradition, at a lower cost than Western Europe." },
          { city: "vilnius", why: "Cathedral Square hosts one of Europe's most admired Christmas trees and a small market, in a baroque old town that's easy to explore on foot and gentle on the budget." },
          { city: "brasov", why: "A Transylvanian old town under wooded mountains, with a Christmas market in the main square and snowy Carpathian day trips nearby." },
          { city: "edinburgh", why: "A winter festival and markets, and one of the world's best-known New Year's Eve street parties (Hogmanay).", watch: "Hogmanay events need tickets — book well ahead." },
          { city: "quebec-city", why: "North America's most European-feeling old town, with a German-style Christmas market and deep snow." },
        ],
      },
      {
        heading: "Snow, hot drinks and cosy cities (December to February)",
        blurb:
          "If you want proper winter — snow, short days, saunas and hot chocolate — these are the places to base yourself. Pack warm layers and waterproof footwear.",
        picks: [
          { city: "reykjavik", why: "Geothermal pools, cosy cafés and access to northern lights viewing (typically from around September to March on dark, clear nights — never guaranteed).", watch: "Daylight is very short in midwinter, and weather can disrupt tours." },
          { city: "helsinki", why: "A city of saunas, design and candlelit cafés, with a real winter feel and good transport links to Lapland." },
          { city: "oslo", why: "Snowy forests and ski trails on the city's doorstep, plus excellent museums for the darkest days." },
          { city: "stockholm", why: "The old town is beautiful in winter, and the city's café ('fika') culture suits cold days.", watch: "Daylight is short in December." },
          { city: "bergen", why: "A colourful harbour town surrounded by fjords and mountains, atmospheric in winter.", watch: "Very rainy year-round." },
          { city: "banff", why: "Snowy Canadian Rockies with skiing, frozen lakes and hot springs.", watch: "Very cold — temperatures well below freezing are normal." },
          { city: "montreal", why: "Winter festivals, snowy streets and a lively indoor food and music scene." },
          { city: "lucerne", why: "A postcard Swiss lake town and a launch pad for day trips into the snowy Alps.", watch: "Switzerland is expensive." },
          { city: "tbilisi", why: "A character-filled capital with a mild-to-cold winter, hearty Georgian food and skiing at Gudauri a couple of hours away." },
        ],
      },
      {
        heading: "Winter in Asia: crisp, clear and quieter",
        blurb: "Winter is a comfortable, less crowded time to visit East Asia's big cities, with clear skies and festive illuminations.",
        picks: [
          { city: "tokyo", why: "Cold but usually dry and clear, with winter light displays, onsen trips and far fewer crowds than cherry-blossom season." },
          { city: "kyoto", why: "Quiet temples and gardens, with the occasional dusting of snow making the old streets beautiful.", watch: "Cold, especially indoors in old buildings." },
          { city: "seoul", why: "Crisp, dry winter days, hearty street food and easy access to ski resorts.", watch: "Seriously cold in January." },
        ],
      },
    ],
    tips: [
      {
        heading: "Plan around the holidays",
        body: "Many attractions and most restaurants close on 24–26 December and 1 January, and public transport runs a reduced timetable. Book meals and tickets in advance, and stock up on food if you're arriving on a public holiday.",
      },
      {
        heading: "Pack for the cold, and the short days",
        body: "Layers, waterproof boots and a proper hat and gloves matter more than a bulky coat. In the Nordics, daylight can be just a few hours in December, so plan outdoor activities around it.",
      },
      {
        heading: "Check your insurance if you plan to ski",
        body: "Winter sports are often excluded or need an add-on, so read your policy before you book. Icy pavements are also a real injury risk in cold cities, so cover for medical treatment abroad is worth having.",
      },
    ],
    faqs: [
      {
        question: "When do Christmas markets open and close?",
        answer:
          "Most traditional Christmas markets in Germany, Austria, Czechia, Hungary, Poland and the Baltics open in the last week of November and close around 23–24 December. Some stay open until New Year's Eve, but exact dates vary by city and year, so check the official market website before you book.",
      },
      {
        question: "Can I see the northern lights on a solo trip?",
        answer:
          "Often, yes — you can join small-group tours from places like Reykjavik. The northern lights are typically visible from around September to March on dark, clear nights, but they are never guaranteed, so allow several nights and stay flexible.",
      },
      {
        question: "Is winter cheaper than summer for solo travel?",
        answer:
          "It depends on the dates. Outside the Christmas–New Year period, hotels and flights to many European cities can be cheaper than in summer, while ski areas and the holiday weeks are the most expensive. January is often the best-value month.",
      },
      {
        question: "Is it safe to travel alone in cold weather?",
        answer:
          "Yes, with sensible planning. Dress for the temperature, watch for ice, keep your phone charged (cold drains batteries), and tell someone your plans if you're heading out for a hike or a remote tour.",
      },
    ],
  },
};

// ─── Christmas guides by where the reader is travelling FROM ─────────────────────────────
// Same shape as above, but grouped by origin region so each reader finds trips that suit their
// flight time and their idea of a "different" Christmas. Snow claims are deliberately hedged:
// snow on 25 December is never guaranteed in a city.

SEASONAL_GUIDES["white-christmas"] = {
  slug: "white-christmas",
  crumb: "White Christmas",
  updated: "December 2026",
  metaTitle: "White Christmas Trips for Travellers from Warm Countries ({year})",
  metaDescription:
    "Never had a cold Christmas? Snowy, festive holiday trips chosen by where you're flying from — Southeast Asia, India and the Gulf, Australia, Latin America and Africa — plus first-snow tips.",
  h1: "Dreaming of a White Christmas? Snowy Holiday Trips for Travellers from Warm Countries",
  kicker: "Christmas Guide 🎄",
  intro:
    "If Christmas back home means 30°C, air-conditioning and a tree that never sees frost, a cold Christmas can feel like walking into a film: frosty breath, hot drinks, lights glowing on snowy streets. This guide is for travellers from warm countries, and it's organised by where you're flying from, so you can pick a trip that doesn't spend half the holiday in transit. One honest note before you dream too hard: snow on 25 December is never guaranteed in a city, so each pick says how likely it really is, and where to go if snow is the whole point.",
  related: [
    { slug: "winter-wonderland", label: "❄️ More cosy winter cities: Christmas markets, snow & northern lights" },
    { slug: "beach-christmas", label: "🏖️ The opposite plan: beach Christmas ideas for travellers from cold countries" },
  ],
  groups: [
    {
      heading: "From Southeast Asia: Korea and Japan are the closest winter",
      blurb:
        "From Manila, Singapore, Kuala Lumpur, Bangkok or Jakarta, East Asia is the nearest proper winter, usually within five to seven hours' flight. Seoul and Tokyo are cold and beautifully lit in December but often dry; for near-certain snow, aim for Japan's Hokkaido (around Sapporo and Niseko), the Japanese Alps in Nagano, or Korea's ski resorts in Gangwon province.",
      picks: [
        { city: "seoul", why: "Properly cold in December, with Christmas lights in Myeongdong and around the palaces, and a fair chance of light snow. Gangwon's ski resorts, around Pyeongchang, are close enough for a snowy side trip.", watch: "Temperatures often drop well below freezing, especially at night — dress in layers." },
        { city: "tokyo", why: "Crisp, sunny December days and spectacular Christmas illuminations, with fast trains and short flights to snowy Hokkaido and the Japanese Alps.", watch: "Tokyo itself rarely sees snow in December. If snow is the point, plan a few nights in Hokkaido or Nagano." },
        { city: "kyoto", why: "Temples and gardens are quiet in winter, and a dusting of snow on wooden streets and golden pavilions is one of Japan's most beautiful sights.", watch: "Snow is more likely in January and February than at Christmas, and old buildings are chilly inside." },
        { city: "jeju", why: "A mild island coast with snow-capped Hallasan, South Korea's highest mountain, rising above it — a winter hike through snowy forest is a memorable first taste of snow.", watch: "Winter trails need crampons and can close in heavy snow; check trail status before you go." },
      ],
    },
    {
      heading: "From India, Sri Lanka and the Gulf: Europe's Christmas markets",
      blurb:
        "With easy connections through the Gulf hubs and direct flights to many European capitals, Central Europe's Christmas markets are within reach. City snow is possible rather than likely; the magic is the cold air, the lights, hot mulled drinks and roasted chestnuts.",
      picks: [
        { city: "vienna", why: "Some of Europe's most elegant Christmas markets, in front of the City Hall and around the old town, with grand coffee houses to warm up in." },
        { city: "prague", why: "A market under a giant tree on Old Town Square, cobbled lanes and Gothic towers that look made for winter." },
        { city: "salzburg", why: "A compact Alpine city with a classic market beneath the fortress, and snowy mountains a short bus or train ride away — your best chance of a properly white day on this list." },
        { city: "munich", why: "Bavaria's capital has markets on Marienplatz and across the city, plus easy day trips to snowy Alpine villages." },
        { city: "budapest", why: "Christmas markets in the centre and steaming outdoor thermal baths that feel magical when it's freezing." },
      ],
    },
    {
      heading: "From Australia & New Zealand: trade the beach barbecue for snow",
      blurb:
        "If Christmas at home is in summer, the Northern Hemisphere gives you the full opposite. Canada and the Nordic countries offer the best odds of a snowy Christmas; Japan (above) is the closest snow with little jet lag.",
      picks: [
        { city: "banff", why: "One of the most reliable places for a white Christmas in a mountain town: snow-covered Rockies, skiing, frozen lakes and hot springs.", watch: "Real cold — temperatures well below –10°C are normal." },
        { city: "quebec-city", why: "A walled old town that looks like a Christmas card, usually snowy by late December, with a German-style Christmas market.", watch: "Streets get icy — pack proper winter boots." },
        { city: "helsinki", why: "Saunas, candlelit cafés and a decent chance of snow, plus overnight trains and short flights to Lapland for reindeer and near-certain snow.", watch: "Only around six hours of daylight at Christmas." },
        { city: "oslo", why: "Snowy forest trails and ski slopes reachable by metro from the city centre, with excellent museums and cosy cafés for the dark afternoons." },
        { city: "reykjavik", why: "Geothermal pools, festive lights and a chance of the northern lights on dark, clear nights.", watch: "Reykjavik's coastal winter is often windy and wet rather than snowy, and daylight is only about four hours in late December." },
      ],
    },
    {
      heading: "From Latin America, the Caribbean and Africa: North America and Europe",
      blurb:
        "From São Paulo, Bogotá, Lima, Lagos or Nairobi, New York and Canada's big cities are among the easiest Christmas trips with good flight links, and Europe's markets are the classic alternative.",
      picks: [
        { city: "new-york-city", why: "The Rockefeller Center tree, ice-skating, department-store windows and holiday markets in Bryant Park and Union Square make it one of the world's great Christmas cities.", watch: "Snow at Christmas is possible but far from guaranteed, and late December is very busy and expensive." },
        { city: "montreal", why: "A real Canadian winter in a French-speaking city, with snowy walks on Mount Royal and a lively indoor food and music scene." },
        { city: "toronto", why: "A Christmas market in the Distillery District, skating at Nathan Phillips Square and a big, welcoming city that's easy to explore alone.", watch: "Snow is likely in winter but not guaranteed on Christmas Day." },
        { city: "krakow", why: "One of Europe's best-value Christmas markets, on the huge Main Square, with hearty Polish food and frosty air." },
        { city: "tallinn", why: "A medieval old town that looks like a fairytale in winter, with a Christmas market in Town Hall Square and a good chance of snow.", watch: "Short days — around six hours of daylight." },
      ],
    },
  ],
  thinkTwice: {
    heading: "Festive, but rarely snowy at Christmas",
    items: [
      { place: "London, Paris & Amsterdam", note: "Wonderful for lights, markets and shop windows, but usually grey and damp rather than snowy. Go for the atmosphere, not the snow." },
      { place: "Rome, Barcelona & Lisbon", note: "Mild, often sunny and festive — lovely for a gentle first winter, but snow is very rare." },
      { place: "Edinburgh", note: "Cold, windy and festive, with famous Hogmanay celebrations, but snow in the city in December is unusual." },
      { place: "Vancouver", note: "The city is mild and rainy in winter; the snow is up on the North Shore mountains, a bus ride away." },
    ],
  },
  tips: [
    {
      heading: "Buy your winter clothes when you land",
      body: "If you live somewhere hot, there's no need to buy a heavy coat at home. What matters most is thermal base layers, a warm hat, gloves and waterproof boots with good grip — budget clothing chains in Japan, Korea, Europe and North America sell affordable winter layers. Walk carefully on icy pavements, and keep your phone in an inside pocket: cold drains batteries fast.",
    },
    {
      heading: "Apply for visas early — December appointments fill up",
      body: "Many passports from Southeast Asia, South Asia, Africa and Latin America need a visa for the Schengen area, the UK, Canada, the US, Japan or Korea. Embassy and visa-centre appointments get busy before the holidays, so apply as early as you can and check the official rules for your passport.",
    },
    {
      heading: "Plan around 24–26 December and New Year's Day",
      body: "In Europe and North America many shops, museums and restaurants close or shorten their hours on Christmas Eve, Christmas Day and 1 January, and public transport runs a holiday timetable. Book a Christmas meal in advance — or choose a hostel or guesthouse that hosts one, which is also a lovely way to meet people.",
    },
  ],
  faqs: [
    {
      question: "Where is the closest place to Southeast Asia to see snow at Christmas?",
      answer:
        "Japan and South Korea. Seoul and Tokyo are cold in December but snow in the city is not reliable; for near-certain snow at Christmas, head to Japan's Hokkaido (around Sapporo and Niseko), the mountains of Nagano, or the ski resorts of Korea's Gangwon province.",
    },
    {
      question: "Where is a white Christmas most likely?",
      answer:
        "Mountain and far-northern places: the Canadian Rockies (Banff), Quebec, Finnish Lapland and northern Scandinavia, the Alps, and Japan's Hokkaido. Big European cities such as Vienna, Prague or Munich can be snowy, but it's never certain on the day.",
    },
    {
      question: "What should I pack for my first trip to the snow?",
      answer:
        "Layers rather than one thick coat: thermal base layers, a warm mid-layer such as fleece or wool, a windproof and waterproof outer jacket, a hat, gloves, a scarf and waterproof boots with good grip. Lip balm and moisturiser help with dry, cold air, and indoor heating means you'll want to take layers off quickly.",
    },
    {
      question: "Is Christmas a good time to travel alone?",
      answer:
        "Yes. Christmas markets, light displays, museums and cafés are easy to enjoy on your own, and hostels often host Christmas dinners or events. Book meals and transport for 24–25 December in advance, since many places close.",
    },
    {
      question: "Do I need a visa for a Christmas trip to Europe, Japan or Canada?",
      answer:
        "It depends entirely on your passport. Many travellers from Asia, Africa and Latin America need a visa or an electronic travel authorisation, and processing can take weeks in December. Check our visa guides and the official government websites before you book.",
    },
  ],
};

SEASONAL_GUIDES["beach-christmas"] = {
  slug: "beach-christmas",
  crumb: "Beach Christmas",
  updated: "December 2026",
  metaTitle: "Beach Christmas Trips for Travellers from Cold Countries ({year})",
  metaDescription:
    "Swap snow for sand this Christmas: warm beach escapes chosen by where you're flying from — the UK and Europe, the US and Canada, East Asia — plus the beaches that are actually rainy in December.",
  h1: "Swap Snow for Sand: Beach Christmas Trips for Travellers from Cold Countries",
  kicker: "Christmas Guide 🏖️",
  intro:
    "If Christmas at home means dark afternoons, slush and the heating on full, spending the holidays barefoot on a beach is a pretty good present to yourself. December is dry season or summer across much of Asia, the Caribbean, Latin America and Africa. This guide picks beaches by where you're flying from, so the journey doesn't swallow your whole break, and it flags the popular beaches that are actually in their rainy season in December.",
  related: [
    { slug: "escape-winter", label: "☀️ More warm places for November to February, region by region" },
    { slug: "white-christmas", label: "🎄 The opposite plan: white Christmas ideas for travellers from warm countries" },
  ],
  groups: [
    {
      heading: "From the UK & Europe: summer heat without a huge time difference",
      blurb:
        "Much of Africa is on or near European time, so you can swap winter for sunshine with little jet lag. For a longer trip, Thailand's Andaman coast and the Caribbean are the classic winter escapes.",
      picks: [
        { city: "dahab", why: "A laid-back Red Sea town with sunshine all winter and some of the world's best snorkelling and diving straight off the shore.", watch: "Days are warm but evenings cool and the sea fresh in December — pack a layer and consider a wetsuit." },
        { city: "cape-town", why: "Southern Hemisphere summer, long days and beaches, with only a one- or two-hour time difference from most of Europe.", watch: "Peak season from mid-December, so book early. The Atlantic-side sea is cold even in summer." },
        { city: "zanzibar", why: "Hot, increasingly dry weather from mid-December, white-sand beaches and the historic lanes of Stone Town.", watch: "The short rains can linger into early December." },
        { city: "bridgetown", why: "Barbados is in its dry season, with calm west-coast beaches and direct flights from the UK." },
        { city: "phuket", why: "Thailand's Andaman coast is in its dry season, with calm seas for beaches, islands and boat trips.", watch: "Christmas to New Year is the most expensive fortnight of the year here — book early." },
      ],
    },
    {
      heading: "From the US & Canada: Mexico and the Caribbean",
      blurb:
        "Short flights, little or no time change and the end of the Atlantic hurricane season make Mexico and the Caribbean the easy choice for a warm Christmas.",
      picks: [
        { city: "tulum", why: "Calm turquoise water, cenotes and Maya ruins above the sea, all in the dry season.", watch: "Prices jump over Christmas and New Year." },
        { city: "puerto-escondido", why: "A Pacific surf town with warm water, dry sunny days and a relaxed crowd — beginners can learn on calmer beaches nearby." },
        { city: "san-juan", why: "No passport needed for US citizens: beaches, the colourful streets of Old San Juan and a long holiday season that runs to the San Sebastián street festival in mid-January." },
        { city: "negril", why: "Seven miles of beach and famous cliff-top sunsets, dry and sunny through the winter." },
        { city: "cartagena", why: "Colombia's Caribbean coast is in its dry season, with island beaches such as the Rosario archipelago a boat ride away.", watch: "Hot and very busy over the holidays — book ahead." },
      ],
    },
    {
      heading: "From China, Korea, Japan & Mongolia: Southeast Asia is next door",
      blurb:
        "From Beijing, Seoul, Tokyo or Ulaanbaatar, Southeast Asia's beaches are a few hours' flight away, and much of the region is in its dry season. Choosing the right coast matters — some popular islands are in their rainy season (see below).",
      picks: [
        { city: "el-nido", why: "Palawan's dry season is starting, with limestone islands, hidden lagoons and some of Asia's clearest water for island-hopping." },
        { city: "cebu", why: "Plenty of direct flights from East Asia, with diving, beaches and island trips from Moalboal and Bantayan.", watch: "Late-season typhoons occasionally reach the central Philippines in December — check forecasts and get insurance." },
        { city: "penang", why: "Malaysia's west coast dries out from December; come for the island's famous street food and old town, and add the beaches of Batu Ferringhi.", watch: "The beaches are fine rather than spectacular — the food is the star." },
        { city: "ho-chi-minh-city", why: "Southern Vietnam is hot and dry in December, and the city is the gateway to the beaches of Phu Quoc and the Con Dao islands." },
      ],
    },
    {
      heading: "From anywhere up north: it's summer in South America",
      blurb:
        "December to February is beach season in Brazil, Uruguay and Argentina — and spending New Year's Eve on a Brazilian beach is an experience in itself.",
      picks: [
        { city: "rio-de-janeiro", why: "Summer on Ipanema and Copacabana, and one of the world's biggest New Year's Eve beach parties, where locals dress in white and jump seven waves for luck.", watch: "Hot, crowded and pricey around New Year; keep valuables to a minimum on the beach." },
        { city: "florianopolis", why: "An island of more than 40 beaches, from surf breaks to calm bays, in full summer swing." },
        { city: "salvador", why: "Warm sea, Afro-Brazilian music and food, and a festive summer season that builds towards Carnival." },
        { city: "punta-del-este", why: "Uruguay's beach resort comes alive from late December, with long sandy beaches on two coasts." },
      ],
    },
  ],
  thinkTwice: {
    heading: "Beaches that are rainy in December",
    items: [
      { place: "Bali", note: "The wet season usually runs from about November to March, with heavy afternoon downpours. Still doable, but not a reliable sunshine pick." },
      { place: "Koh Samui, Koh Phangan & Koh Tao", note: "The Gulf of Thailand side usually gets its heaviest rain from around October to December. Phuket and the Andaman coast are drier." },
      { place: "Siargao & the eastern Philippines", note: "The Pacific-facing coast is often wet and stormy in December; Palawan and the western islands are better bets." },
      { place: "Sri Lanka's east coast", note: "Trincomalee and Arugam Bay are in the north-east monsoon from about November to February — the south and west coasts are the ones in season." },
      { place: "Vietnam's central coast", note: "Da Nang, Hoi An and Nha Trang are often rainy in late autumn and into December; the south is drier." },
    ],
  },
  tips: [
    {
      heading: "Book the Christmas–New Year window early",
      body: "Roughly 20 December to 5 January is the busiest and most expensive period at almost every warm beach. If you can, travel in the first half of December or after the first week of January — same weather, lower prices, calmer beaches.",
    },
    {
      heading: "Ease into the heat and the sun",
      body: "Coming straight from winter, your skin burns faster than you expect. Use high-factor, reef-friendly sunscreen, avoid the midday sun for the first couple of days, and drink more water than feels necessary.",
    },
    {
      heading: "Make Christmas Day social",
      body: "Hostels and guesthouses in beach towns often put on Christmas dinners or beach gatherings, and Christmas Eve is a big night in much of Latin America. If you'd like company, choose a place with a social space, and book any special meals in advance.",
    },
  ],
  faqs: [
    {
      question: "Where is it warm and dry for a beach at Christmas?",
      answer:
        "Reliable picks include Thailand's Andaman coast (Phuket), Palawan in the Philippines, southern Vietnam, Mexico's Caribbean and Pacific coasts, the Caribbean islands, Colombia's Caribbean coast, the Red Sea, and Southern Hemisphere summer destinations such as Cape Town, Zanzibar and Brazil.",
    },
    {
      question: "Is it still hurricane or typhoon season in December?",
      answer:
        "The Atlantic hurricane season officially ends on 30 November, so the Caribbean and Mexico are usually calm in December. In the western Pacific, typhoons are less common in December but can still reach the Philippines, so check forecasts and buy travel insurance.",
    },
    {
      question: "Which beach destination has the least jet lag from Europe?",
      answer:
        "The Red Sea and much of Africa are on or close to European time — Cape Town is only one or two hours ahead. The Canary Islands are another short-haul option, though the sea there is cool in winter.",
    },
    {
      question: "Is it a good idea to spend Christmas alone on a beach?",
      answer:
        "Many solo travellers love it: no pressure, warm weather, and beach towns full of other travellers doing the same. Pick a social hostel or a small guesthouse, join a group tour or a beach dinner on the day, and you'll rarely feel alone.",
    },
  ],
};

export const SEASONAL_GUIDE_SLUGS = Object.keys(SEASONAL_GUIDES);
