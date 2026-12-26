// Neighborhood guides. One entry per slug in neighborhoods.js.
// Each place: n = name, a = street address or area (used for the directions link), d = one-line note.
// Checked against public listings in December 2026. Places change, so re-check anything you add.
// Schools are listed by name and district only. Attendance depends on the exact address.

export const GUIDE_CHECKED = 'December 2026';

const SCCS = 'Santa Cruz City Schools';
const PVUSD = 'Pajaro Valley Unified';

export const SECTION_ORDER = [
  ['coffee', 'Coffee and bakeries'],
  ['eat', 'Restaurants'],
  ['drink', 'Breweries, wine and bars'],
  ['market', 'Markets and groceries'],
  ['shop', 'Shops and strips'],
  ['outside', 'Beaches, parks and trails'],
];

export const guides = {
  westside: {
    glance: [
      'Bungalows, ranch homes and mid-century houses on a flat grid between Mission Street and the cliffs.',
      'Main strips: Mission Street for errands, and the Swift Street and Ingalls Street corridor for food, wine and beer.',
      'Cooler and foggier than the east side in summer. Quick drive or bike to UCSC and Highway 1 north.',
    ],
    coffee: [
      { n: 'Verve Coffee Roasters', a: '1010 Fair Ave', d: 'Bright Westside cafe a few blocks from the ocean.' },
      { n: 'Cat & Cloud Coffee', a: '719 Swift St', d: 'Local roaster, known for its breakfast burrito.' },
      { n: '11th Hour Coffee', a: '402 Ingalls St', d: 'House-roasted coffee and a brunch kitchen in the courtyard.' },
      { n: 'Companion Bakeshop', a: '2341 Mission St', d: 'Organic sourdough and pastries. A morning ritual for a lot of locals.' },
      { n: 'Lulu Carpenter\'s Westside', a: '930 Almar Ave', d: 'Early-opening neighborhood coffee stop.' },
      { n: 'Shrine Coffee', a: '544 W Cliff Dr', d: 'Small cafe on West Cliff. Good for a to-go cup before a walk.' },
    ],
    eat: [
      { n: 'Bantam', a: '1010 Fair Ave', d: 'Wood-fired seasonal pizza.' },
      { n: 'Avanti Restaurant', a: '1917 Mission St', d: 'Longtime Italian spot, now farm-to-table with housemade pasta.' },
      { n: 'Copal', a: '1203 Mission St', d: 'Mexican, the 2026 favorite in the Lookout List.' },
      { n: 'Mission Street BBQ', a: '1618 Mission St', d: 'Smoked meats and a casual patio.' },
      { n: 'Sabieng Thai Cuisine', a: '1218 Mission St', d: 'Longtime Westside Thai favorite.' },
      { n: 'Hokkaido Ramen House', a: '1901 Mission St', d: 'Ramen counter on Mission.' },
      { n: 'The Cruz Room and Sleight of Hand', a: '1520 Mission St', d: 'Shared-kitchen food hall that opened in 2026.' },
      { n: 'H&H West', a: 'Swift Street Courtyard, 402 Swift St', d: 'Sit-down seafood from the harbor fish market: oysters, poke, rock crab.' },
      { n: 'Vim Dining & Desserts', a: 'Mission Inn, Mission St', d: 'Global small plates and desserts inside the Mission Inn.' },
      { n: 'Steamer Lane Supply', a: 'W Cliff Dr at Lighthouse Point', d: 'Cafe on the point overlooking the surf. Dog friendly.' },
    ],
    drink: [
      { n: 'Humble Sea Brewing Co.', a: '820 Swift St', d: 'The county\'s best-known brewery, with a big outdoor area and food trucks.' },
      { n: 'Santa Cruz Mountain Brewing', a: '402 Ingalls St', d: 'Organic beers in the Ingalls courtyard.' },
      { n: 'Private Press Brewing', a: 'Swift St area', d: 'Small-batch releases.' },
      { n: 'Tanuki Ciders', a: 'Swift St area', d: 'Fruit-forward ciders.' },
      { n: 'Venus Spirits Cocktails & Kitchen', a: 'Westside Santa Cruz', d: 'Local distillery with a full kitchen and cocktail bar.' },
      { n: 'Apero Club', a: '402 Ingalls St, Unit 29', d: 'Wine bar and bottle shop.' },
      { n: 'Rexford Westside Tasting Room', a: '429 Ingalls St', d: 'Tasting room inside the winery cellar.' },
      { n: 'Madson, Bottle Jack and Silver Mountain', a: 'Swift St area', d: 'Three tasting rooms within a short walk of each other.' },
    ],
    market: [
      { n: 'New Leaf Community Market', a: '1101 Fair Ave', d: 'Local natural-foods grocery. The original New Leaf started on the Westside.' },
      { n: 'Westside Farmers Market', a: 'Mission St and Western Dr', d: 'Saturday morning market next to the Fairfield Inn.' },
      { n: 'El Salchichero', a: 'Swift St area', d: 'House-made sausages and meats to take home.' },
    ],
    shop: [
      { n: 'Swift Street Courtyard', a: '402 Swift St', d: 'Tasting rooms, food and small shops around one courtyard.' },
      { n: 'Cameron Marks', a: 'Swift St area', d: 'Home goods and decor.' },
      { n: 'Swift Stitch', a: 'Swift St area', d: 'Yarn shop.' },
      { n: 'Spokesman Bicycles Outpost', a: 'Swift St area', d: 'Bike shop.' },
      { n: 'Berdel\'s Westside', a: 'Westside Santa Cruz', d: 'Surf shop.' },
      { n: 'Skatter', a: '2340 Mission St', d: 'Skate and street shop on Mission.' },
    ],
    outside: [
      { n: 'West Cliff Drive', a: 'West Cliff Dr', d: 'The coastal path from the wharf to Natural Bridges.' },
      { n: 'Natural Bridges State Beach', a: 'Natural Bridges State Beach', d: 'Rock arch, tide pools and the monarch grove in fall and winter.' },
      { n: 'Lighthouse Field State Beach', a: 'Lighthouse Field State Beach', d: 'Open bluff, the surf museum and Steamer Lane.' },
      { n: 'Seymour Marine Discovery Center', a: 'Seymour Marine Discovery Center', d: 'UCSC\'s ocean science center with the blue whale skeleton.' },
      { n: 'Derby Park', a: 'Derby Park Santa Cruz', d: 'Neighborhood park with a skate bowl.' },
      { n: 'Wilder Ranch State Park', a: 'Wilder Ranch State Park', d: 'Coastal bluff trails and mountain biking just north of town.' },
    ],
    schools: {
      district: SCCS,
      list: [
        ['Bay View Elementary', 'Elementary'],
        ['Westlake Elementary', 'Elementary'],
        ['Mission Hill Middle', 'Middle'],
        ['Santa Cruz High', 'High'],
      ],
      extra: 'UC Santa Cruz sits on the hill above the neighborhood.',
    },
  },

  'downtown-midtown': {
    glance: [
      'Condos and townhomes near Pacific Avenue, Victorians on Mission Hill, and older homes off Soquel Avenue in Midtown.',
      'Main strips: Pacific Avenue and Cedar Street downtown, Soquel Avenue from Branciforte to Morrissey in Midtown.',
      'The most walkable part of the county. Theaters, music, the Wednesday market and the river levee path are on foot.',
    ],
    coffee: [
      { n: '11th Hour Coffee', a: '1001 Center St', d: 'Voted locals\' favorite place to meet a friend for coffee in 2026.' },
      { n: 'Cat & Cloud Coffee', a: '118 Cooper St', d: 'Inside Abbott Square, with Companion Bakeshop pastries.' },
      { n: 'Verve Coffee Roasters', a: '1540 Pacific Ave', d: 'The downtown Verve, right on the main street.' },
      { n: 'Switch Bakery', a: '1016 Cedar St', d: 'New downtown bakery in 2026.' },
      { n: 'The Buttery', a: '702 Soquel Ave', d: 'Midtown bakery. Locals\' pick for birthday cakes.' },
      { n: 'Lulu Carpenter\'s Midtown', a: '925 Soquel Ave', d: 'Drive-through and walk-up window with a little patio.' },
    ],
    eat: [
      { n: 'Zoccoli\'s Deli', a: '1534 Pacific Ave', d: 'Italian deli and the 2026 favorite sandwich shop.' },
      { n: 'Pretty Good Advice', a: '1319 Pacific Ave', d: 'Vegetarian sandwiches, fries and vegan soft serve.' },
      { n: 'Laili Restaurant', a: '101 Cooper St', d: 'Afghan-Mediterranean with a beautiful patio.' },
      { n: 'Hook+Line', a: '105 Walnut Ave', d: 'Seafood. The 2026 Lookout List seafood winner.' },
      { n: 'Mane Kitchen & Cocktails', a: '1222 Pacific Ave', d: 'New 2026 dinner spot on the main drag.' },
      { n: 'Betty Noodles', a: '431 Front St', d: 'Ramen and noodle bowls.' },
      { n: 'Walnut Ave. Cafe', a: '106 Walnut Ave', d: 'Classic brunch.' },
      { n: 'Charlie Hong Kong', a: '1141 Soquel Ave', d: 'Midtown street-food bowls, lots of vegan and gluten-free choices.' },
      { n: 'Lillian\'s Italian Kitchen', a: '1148 Soquel Ave', d: 'Midtown Italian, voted best in 2026.' },
      { n: 'Akira Sushi', a: '1222 Soquel Ave', d: 'Midtown sushi, the 2026 sushi winner.' },
      { n: 'Taqueria Los Pericos', a: '139 Water St', d: 'The 2026 favorite burrito.' },
      { n: 'Jack\'s Burgers', a: '202 Lincoln St', d: 'Old-school burger counter.' },
    ],
    drink: [
      { n: 'Abbott Square', a: '725 Front St', d: 'Open-air food and drink hall next to the art museum.' },
      { n: 'The Alley-Oop', a: '320 Cedar St', d: 'Cocktail bar in the old Poet and Patriot room.' },
      { n: 'Birichino', a: '204 Church St', d: 'Downtown winery tasting room, 2026 favorite winery.' },
      { n: 'Lupulo Craft Beer House', a: '233 Cathcart St', d: 'Big rotating beer list.' },
      { n: 'Hula\'s Island Grill', a: '221 Cathcart St', d: 'Tiki bar and grill with the best-loved happy hour.' },
      { n: 'Rio Theatre', a: 'Rio Theatre Santa Cruz', d: 'Midtown venue for concerts, films and talks.' },
    ],
    market: [
      { n: 'Downtown Farmers Market', a: 'Cedar St and Church St', d: 'Wednesday afternoons, year-round.' },
      { n: 'Shopper\'s Corner', a: '622 Soquel Ave', d: 'Family grocery since 1938, with a real butcher counter and wine.' },
      { n: 'Staff of Life Natural Foods', a: '1266 Soquel Ave', d: 'Independent organic and natural foods market.' },
      { n: 'Trader Joe\'s', a: '700 Front St', d: 'Downtown Trader Joe\'s.' },
      { n: 'New Leaf Community Market', a: '650 River St', d: 'New Leaf on River Street, at the north end of downtown.' },
    ],
    shop: [
      { n: 'Pacific Avenue', a: 'Pacific Ave Santa Cruz', d: 'The main shopping street: bookstores, boutiques and surf shops.' },
      { n: 'Midtown on Soquel Avenue', a: 'Soquel Ave and Seabright Ave', d: 'Toy, home and vintage shops, plus summer Midtown Fridays block parties.' },
      { n: 'Santa Cruz Roller Palladium', a: 'Santa Cruz Roller Palladium', d: 'Roller rink open since 1950.' },
    ],
    outside: [
      { n: 'San Lorenzo River levee path', a: 'San Lorenzo Riverwalk', d: 'Flat walking and bike path along the river to the beach.' },
      { n: 'Santa Cruz Main Beach and Boardwalk', a: 'Santa Cruz Beach Boardwalk', d: 'A ten-minute walk from Pacific Avenue.' },
      { n: 'Santa Cruz Museum of Art & History', a: '705 Front St', d: 'Next to Abbott Square.' },
      { n: 'Pogonip', a: 'Pogonip Open Space Preserve', d: 'Trails and redwoods minutes from downtown.' },
      { n: 'Harvey West Park', a: 'Harvey West Park', d: 'Playgrounds, ball fields and a public pool.' },
    ],
    schools: {
      district: SCCS,
      list: [
        ['Gault Elementary', 'Elementary'],
        ['De Laveaga Elementary', 'Elementary'],
        ['Mission Hill Middle', 'Middle'],
        ['Branciforte Middle', 'Middle'],
        ['Santa Cruz High', 'High'],
        ['Harbor High', 'High'],
      ],
    },
  },

  seabright: {
    glance: [
      'Beach cottages and small lots on the flat blocks between the Boardwalk and the harbor.',
      'Main strip: Seabright Avenue near Murray Street, with cafes, pizza, bars and a corner market.',
      'You can walk to Seabright Beach, the harbor and the Boardwalk. Murray Street Bridge work has affected traffic; check current status.',
    ],
    coffee: [
      { n: 'Java Junction', a: '519 Seabright Ave', d: 'Small-batch organic roaster with sandwiches and pastries.' },
      { n: 'Verve Coffee Roasters', a: '104 Bronson St #19', d: 'Verve\'s roastery and headquarters cafe.' },
      { n: 'Linda\'s Seabreeze Cafe', a: '542 Seabright Ave', d: 'Cash-only breakfast and lunch, known for omelets and cinnamon rolls.' },
    ],
    eat: [
      { n: 'La Posta', a: '538 Seabright Ave', d: 'Neighborhood Italian with Central Coast ingredients.' },
      { n: 'Engfer Pizza Works', a: '537 Seabright Ave', d: 'Wood-fired pizza in an old metal shop, open since 2000.' },
      { n: 'Tramonti', a: '528 Seabright Ave', d: 'Relaxed Italian with house-made desserts.' },
      { n: 'Betty Burgers', a: '505 Seabright Ave', d: 'Retro burgers and milkshakes.' },
      { n: 'Seabright Deli', a: '415 Seabright Ave', d: 'Sandwiches, known for house-smoked brisket.' },
      { n: 'Real Thai', a: '1632 Seabright Ave', d: 'Upper Seabright Thai kitchen.' },
      { n: 'Johnny\'s Harborside', a: '493 Lake Ave', d: 'Seafood on the harbor.' },
      { n: 'The Crow\'s Nest', a: '2218 E Cliff Dr', d: 'Harbor-mouth restaurant, the 2026 favorite for a meal with a view.' },
    ],
    drink: [
      { n: 'Seabright Social', a: '519 Seabright Ave, Unit 107', d: 'Brewpub and restaurant with a full bar and big patio.' },
      { n: 'Brady\'s Yacht Club', a: '413 Seabright Ave', d: 'Prohibition-era dive bar with a patio. Cash only.' },
      { n: 'Hold Fast Lounge', a: '529 Seabright Ave', d: 'Pool, darts and arcade games.' },
    ],
    market: [
      { n: 'Day\'s Market & Deli', a: '526 Seabright Ave', d: 'Corner store for groceries, wine and beach snacks.' },
      { n: 'H&H Fresh Fish', a: '493 Lake Ave, Suite A', d: 'Fish market at the harbor.' },
      { n: 'Shopper\'s Corner and Staff of Life', a: 'Soquel Ave Santa Cruz', d: 'Full grocery runs are a few minutes up the hill in Midtown.' },
    ],
    shop: [
      { n: 'Seabright Avenue shops', a: 'Seabright Ave and Murray St', d: 'Salons, a pet shop and studios along the strip.' },
      { n: 'Pacific Edge Climbing Gym', a: '104 Bronson St', d: 'Climbing, yoga and fitness classes.' },
    ],
    outside: [
      { n: 'Seabright State Beach', a: 'Seabright State Beach', d: 'Long sandy beach between the San Lorenzo River and the harbor.' },
      { n: 'Santa Cruz Harbor', a: 'Santa Cruz Harbor', d: 'Walk the docks, launch a kayak, watch the sea lions.' },
      { n: 'Santa Cruz Museum of Natural History', a: 'Santa Cruz Museum of Natural History', d: 'Small museum on East Cliff with the whale statue out front.' },
      { n: 'Arana Gulch', a: 'Arana Gulch Open Space', d: 'Meadow trails above the harbor.' },
    ],
    schools: {
      district: SCCS,
      list: [
        ['Gault Elementary', 'Elementary'],
        ['Branciforte Middle', 'Middle'],
        ['Harbor High', 'High'],
      ],
    },
  },

  'live-oak': {
    glance: [
      'Unincorporated county between the harbor and 41st Avenue. Ranch homes on bigger lots inland, pricier cottages near the water.',
      'No single downtown: life runs along 17th Avenue, Portola Drive, Capitola Road and 41st Avenue.',
      'Twin Lakes near the harbor and the East Cliff beaches are the big draw. Usually sunnier than the Westside.',
    ],
    coffee: [
      { n: 'Cat & Cloud Coffee', a: '3600 Portola Dr', d: 'Eastside cafe of the roaster voted 2026 favorite coffee shop.' },
      { n: 'Firefly Coffee House', a: '3500 Portola Dr', d: 'Handmade bagels and local coffee.' },
    ],
    eat: [
      { n: 'Harbor Cafe', a: '535 Seventh Ave', d: 'The 2026 favorite breakfast and brunch spot. Dog friendly.' },
      { n: 'Silver Spur', a: '2650 Soquel Dr', d: 'Saloon-style diner that has been around for decades.' },
      { n: 'Garden Liquor and Deli', a: '1815 Soquel Dr', d: 'Locals\' favorite grab-and-go sandwich.' },
      { n: 'Pono Hawaiian Grill', a: '3744 Capitola Rd', d: 'Poke and Hawaiian plates, 2026 winner.' },
      { n: 'Zameen', a: '851 41st Ave', d: 'Mediterranean, runner-up in 2026.' },
      { n: 'Canton', a: '900 41st Ave', d: 'Longtime Chinese restaurant.' },
    ],
    drink: [
      { n: 'Süda', a: '3910 Portola Dr', d: 'Cocktails, brunch and a strong mocktail menu.' },
      { n: 'Discretion Brewing', a: '2703 41st Ave, Suite A, Soquel', d: 'Brewery with a big outdoor area just past Live Oak.' },
    ],
    market: [
      { n: 'New Leaf Community Market', a: '1210 41st Ave, Capitola', d: 'Closest New Leaf, on 41st Avenue.' },
      { n: 'Trader Joe\'s', a: '3555 Clares St, Capitola', d: 'Near the Capitola Mall area.' },
    ],
    shop: [
      { n: '41st Avenue', a: '41st Ave Santa Cruz', d: 'Surf shops near the coast, big stores and the mall area up by the freeway.' },
      { n: 'Portola Drive', a: 'Portola Dr Santa Cruz', d: 'Coffee, cocktails and everyday shops.' },
    ],
    outside: [
      { n: 'Twin Lakes State Beach', a: 'Twin Lakes State Beach', d: 'About a mile of sand along East Cliff Drive by the harbor.' },
      { n: 'Schwan Lake and Pony Park', a: '979 17th Ave', d: 'Oak grove trails, reached from the Simpkins Swim Center lot.' },
      { n: 'Simpkins Family Swim Center', a: '979 17th Ave', d: 'County indoor pool and lessons.' },
      { n: 'Moran Lake County Park', a: 'Moran Lake County Park', d: 'Lagoon, beach and a monarch butterfly grove.' },
      { n: 'Corcoran Lagoon Beach', a: 'Corcoran Lagoon Beach', d: 'Quiet beach off East Cliff.' },
      { n: 'Chanticleer Avenue County Park', a: 'Chanticleer Park Santa Cruz', d: 'Playground, gardens and open lawn.' },
    ],
    schools: {
      district: 'Live Oak School District (K to 8)',
      list: [
        ['Del Mar Elementary', 'Elementary'],
        ['Live Oak Elementary', 'Elementary'],
        ['Shoreline Middle', 'Middle'],
      ],
      extra: 'High school is in Santa Cruz City Schools (Harbor High or Soquel High, by address).',
    },
  },

  'pleasure-point': {
    glance: [
      'Beach cottages, rebuilt modern homes and some of the most sought-after streets in the county.',
      'Main strips: 41st Avenue near the water and Portola Drive.',
      'The East Cliff path along the bluffs is the heart of it. World-famous surf at The Hook and The Point.',
    ],
    coffee: [
      { n: 'Verve Coffee Roasters (flagship)', a: '41st Ave, Santa Cruz', d: 'Verve\'s first cafe, on 41st Avenue.' },
      { n: 'Cat & Cloud Coffee', a: '3600 Portola Dr', d: 'Community coffee shop on Portola.' },
      { n: 'Firefly Coffee House', a: '3500 Portola Dr', d: 'Bagels made by hand.' },
      { n: 'The Penny Ice Creamery', a: '41st Ave, Santa Cruz', d: 'Seasonal organic ice cream, next to Verve.' },
    ],
    eat: [
      { n: 'Pleasure Pizza', a: '800 41st Ave', d: 'Pizza landmark. Take a slice to the cliffs.' },
      { n: 'The Point Market', a: '23040 East Cliff Dr', d: 'Tiny market at the point, famous for breakfast burritos.' },
      { n: 'Off The Hook Deli', a: '41st Ave, Santa Cruz', d: 'Sandwiches, acai bowls and picnic food.' },
      { n: 'Zameen at the Point', a: 'Pleasure Point, Santa Cruz', d: 'Mediterranean plates.' },
      { n: 'Amazon Juices', a: '41st Ave, Santa Cruz', d: 'Brazilian-style smoothies and acai.' },
    ],
    drink: [
      { n: 'Süda', a: '3910 Portola Dr', d: 'Cocktail bar with happy hour and brunch.' },
      { n: 'Sante Adairius Rustic Ales', a: '103 Kennedy Dr, Capitola', d: 'Celebrated small brewery a short drive up 41st.' },
    ],
    market: [
      { n: 'New Leaf Community Market', a: '1210 41st Ave, Capitola', d: 'Natural foods grocery up 41st Avenue.' },
      { n: 'Trader Joe\'s', a: '3555 Clares St, Capitola', d: 'A few minutes inland.' },
    ],
    shop: [
      { n: 'O\'Neill Surf Shop', a: '1115 41st Ave', d: 'The hometown wetsuit brand.' },
      { n: 'Freeline Surf Shop', a: 'Freeline Surf Shop Santa Cruz', d: 'Longtime Eastside surf shop.' },
      { n: 'Rootstock Collective', a: 'Pleasure Point, Santa Cruz', d: 'Work from more than 70 local artists.' },
      { n: 'Zen Island', a: 'Pleasure Point, Santa Cruz', d: 'Ocean-inspired clothing, jewelry and gifts.' },
      { n: 'Patine', a: 'Pleasure Point, Santa Cruz', d: 'Antiques and handmade vintage-fabric goods.' },
    ],
    outside: [
      { n: 'East Cliff Drive path', a: 'East Cliff Dr and 41st Ave', d: 'Bluff-top walkway from 41st Avenue to Pleasure Point Park.' },
      { n: 'Pleasure Point Park', a: 'Pleasure Point Park', d: 'Benches above the surf. Great for watching the lineup.' },
      { n: 'The Hook', a: 'The Hook Santa Cruz', d: 'Surf break at the foot of 41st Avenue.' },
      { n: 'Moran Lake County Park', a: 'Moran Lake County Park', d: 'Beach, lagoon and monarch grove.' },
    ],
    schools: {
      district: 'Live Oak School District (K to 8)',
      list: [
        ['Del Mar Elementary', 'Elementary'],
        ['Live Oak Elementary', 'Elementary'],
        ['Shoreline Middle', 'Middle'],
      ],
      extra: 'High school is in Santa Cruz City Schools. Some homes near 41st Avenue fall in other districts.',
    },
  },

  capitola: {
    glance: [
      'A small city: colorful village cottages, Depot Hill homes above the beach, and family neighborhoods inland.',
      'Main strips: the Esplanade on the sand, Capitola Avenue behind it, and 41st Avenue for everyday shopping.',
      'Walkable village, but summer parking is tight. Plan on walking or biking down.',
    ],
    coffee: [
      { n: 'Gayle\'s Bakery & Rosticceria', a: '504 Bay Ave', d: 'The county\'s favorite bakery in 2026, plus takeout dinners.' },
      { n: 'Mr. Toots Coffee House', a: 'Capitola Village', d: 'Upstairs coffeehouse with beach views.' },
      { n: 'La Marea Cafe & Pizzeria', a: 'Capitola Village', d: 'Sourdough bagels and pizza with Syllable coffee.' },
      { n: 'Polar Bear Ice Cream', a: 'Capitola Village', d: 'Small-batch ice cream, about 50 flavors.' },
    ],
    eat: [
      { n: 'Shadowbrook', a: '1750 Wharf Rd', d: 'The cable-car restaurant on Soquel Creek. Locals\' pick for anniversaries.' },
      { n: 'Trestles', a: '316 Capitola Ave', d: 'Chef-driven spot under the train trestle with a firepit patio.' },
      { n: 'Pete\'s Capitola', a: '231 Esplanade #102', d: 'Waterfront patio facing the Venetian.' },
      { n: 'Zelda\'s on the Beach', a: '203 Esplanade', d: 'Seafood with a patio on the sand.' },
      { n: 'Paradise Beach Grille', a: '215 Esplanade', d: 'Upscale dining on the Esplanade.' },
      { n: 'Avenue Cafe', a: 'Capitola Ave', d: 'Brunch and lunch.' },
      { n: 'Geisha Japanese Restaurant', a: 'Capitola Village', d: 'Sushi and Japanese.' },
      { n: 'Busy Bee\'s Cafe and Catering', a: '1200 41st Ave, Suite B', d: 'Cafe and the county\'s favorite caterer.' },
    ],
    drink: [
      { n: 'Sante Adairius Rustic Ales', a: '103 Kennedy Dr', d: 'Small brewery with a cult following.' },
      { n: 'Rexford Capitola Tasting Room', a: '309 Capitola Ave', d: 'Wine tasting in the village.' },
      { n: 'Overshine Wine', a: 'Capitola Village', d: 'Tasting room with trestle views.' },
      { n: 'Capitola Tap House', a: '401 Capitola Ave', d: 'Beer bar.' },
      { n: 'Britannia Arms', a: 'Capitola', d: 'British pub, sports and fish and chips.' },
      { n: 'The Sand Bar', a: '211 Esplanade', d: 'Beachside bar with live music.' },
    ],
    market: [
      { n: 'New Leaf Community Market', a: '1210 41st Ave', d: 'Natural foods grocery on 41st.' },
      { n: 'Trader Joe\'s', a: '3555 Clares St', d: 'Near the mall.' },
    ],
    shop: [
      { n: 'Capitola Village', a: 'Capitola Village', d: 'Around 90 shops, galleries and restaurants by the beach.' },
      { n: 'Midtown Surf Shop', a: 'Capitola Village', d: 'Surf gear and local goods.' },
      { n: 'Ethos', a: 'Capitola Village', d: 'Low-waste household goods.' },
      { n: 'Lumen Gallery', a: 'Capitola Village', d: 'Art gallery.' },
      { n: '41st Avenue and Capitola Mall area', a: '41st Ave Capitola', d: 'Big-box and everyday shopping.' },
    ],
    outside: [
      { n: 'Capitola Beach', a: 'Capitola Beach', d: 'Village beach with paddleboarding and surf lessons.' },
      { n: 'Capitola Wharf', a: 'Capitola Wharf', d: 'Walk out for views back at the Venetian cottages.' },
      { n: 'New Brighton State Beach', a: 'New Brighton State Beach', d: 'Bluff-top camping and a long beach.' },
      { n: 'Capitola Historical Museum', a: 'Capitola Historical Museum', d: 'Small museum on village history.' },
    ],
    schools: {
      district: 'Soquel Union Elementary (K to 8)',
      list: [
        ['New Brighton Middle', 'Middle'],
        ['Soquel High (Santa Cruz City Schools)', 'High'],
      ],
      extra: 'Elementary assignment depends on the street. Confirm with the district.',
    },
  },

  soquel: {
    glance: [
      'Older village core along Soquel Creek, with larger lots and rural roads running up into the hills.',
      'Main strips: Soquel Drive and Main Street, known for antique shops and a handful of standout restaurants.',
      'Sunny and a little warmer than the coast. Quick access to Highway 1, Capitola and the 41st Avenue shops.',
    ],
    coffee: [
      { n: 'Gayle\'s Bakery & Rosticceria', a: '504 Bay Ave, Capitola', d: 'Five minutes down the road in Capitola.' },
    ],
    eat: [
      { n: 'HOME', a: '3101 N Main St', d: 'Farm-to-table, the 2026 favorite outdoor dining spot.' },
      { n: 'Home Away', a: '4901 Soquel Dr', d: 'Casual sister restaurant to HOME.' },
      { n: 'Sawasdee Thai Cuisine', a: '5050 Soquel Dr', d: 'The 2026 favorite Thai.' },
    ],
    drink: [
      { n: 'Beer Thirty', a: '2504 S Main St', d: 'Bottle shop and beer garden, best beer selection in 2026.' },
      { n: 'Discretion Brewing', a: '2703 41st Ave, Suite A', d: 'Organic brewery with a big outdoor area.' },
      { n: 'Vinocruz', a: 'Soquel Village', d: 'Wine bar with small plates in the village.' },
      { n: 'Soquel Vineyards', a: 'Soquel Vineyards', d: 'Hillside winery above town.' },
    ],
    market: [
      { n: 'New Leaf Community Market', a: '1210 41st Ave, Capitola', d: 'A few minutes away on 41st.' },
      { n: 'Trader Joe\'s', a: '3555 Clares St, Capitola', d: 'Near the mall.' },
    ],
    shop: [
      { n: 'Soquel Village antique shops', a: 'Soquel Dr and Porter St', d: 'Antique stores along Soquel Drive and Main Street.' },
    ],
    outside: [
      { n: 'Soquel Demonstration State Forest', a: 'Soquel Demonstration State Forest', d: 'Redwood trails and mountain biking in the hills.' },
      { n: 'Anna Jean Cummings Park', a: 'Anna Jean Cummings Park', d: 'Ball fields, playground and trails.' },
      { n: 'Soquel Creek', a: 'Soquel Creek', d: 'Runs through the village down to Capitola Beach.' },
    ],
    schools: {
      district: 'Soquel Union Elementary (K to 8)',
      list: [
        ['Main Street Elementary', 'Elementary'],
        ['Soquel Elementary', 'Elementary'],
        ['Santa Cruz Gardens Elementary', 'Elementary'],
        ['New Brighton Middle', 'Middle'],
        ['Soquel High (Santa Cruz City Schools)', 'High'],
      ],
    },
  },

  aptos: {
    glance: [
      'A collection of villages: Aptos Village, Seacliff, Rio del Mar and Seascape, from redwood canyons to beach bluffs.',
      'Main strips: Aptos Village along Soquel Drive, Seacliff\'s State Park Drive, and the Rio del Mar flats.',
      'Larger lots and newer subdivisions than Santa Cruz. Two state parks and several beaches.',
    ],
    coffee: [
      { n: 'Cat & Cloud Coffee', a: 'Aptos Village', d: 'Roastery cafe known for mochas and breakfast.' },
      { n: 'Norma Jean\'s Coffee', a: 'Aptos Village', d: 'Relaxed cafe with in-house pastries.' },
      { n: 'Companion Bakeshop', a: '7486 Soquel Dr', d: 'Aptos outpost of the Westside bakery.' },
      { n: 'The Penny Ice Creamery', a: 'Aptos Village', d: 'Organic local ice cream.' },
    ],
    eat: [
      { n: 'Mentone', a: 'Aptos Village', d: 'Michelin Guide Italian-Riviera restaurant from David Kinch.' },
      { n: 'Aptos St. BBQ', a: '8059 Aptos St', d: 'Oak-smoked barbecue and live blues, 2026 favorite BBQ.' },
      { n: 'Parish Publick House', a: '8017 Soquel Dr', d: 'Pub with the county\'s favorite burger in 2026.' },
      { n: 'Manuel\'s Mexican Restaurant', a: '261 Center Ave', d: 'Seacliff institution.' },
      { n: 'Bittersweet Bistro', a: '787 Rio Del Mar Blvd', d: 'Mediterranean and American in Rio del Mar.' },
      { n: 'Pixie Deli', a: 'Rio del Mar', d: 'Beach-view deck. No shoes, no problem.' },
      { n: 'Akira Sushi', a: 'Aptos Village', d: 'Sushi, known for tempura jalapeno poppers.' },
      { n: 'Ambrosia India Bistro', a: '207 Sea Ridge Rd', d: 'Indian, the county favorite.' },
      { n: 'Sanderlings', a: 'Seascape Resort', d: 'Ocean-view dining at Seascape.' },
    ],
    drink: [
      { n: 'Other Brother Beer Co.', a: 'Aptos Village', d: 'Rotating taps with sandwiches and small plates.' },
      { n: 'Cantine WinePub', a: 'Aptos Village', d: 'Wine and beer tasting with tapas.' },
      { n: 'Sevy\'s Bar + Kitchen', a: 'Seacliff Inn', d: 'Taco Tuesdays and happy hour.' },
    ],
    market: [
      { n: 'New Leaf Community Market', a: '161 Aptos Village Way', d: 'The anchor of the new Aptos Village.' },
      { n: 'Aptos Farmers Market', a: 'Cabrillo College, 6500 Soquel Dr', d: 'Saturday mornings, year-round.' },
      { n: 'Seascape Village', a: 'Seascape Village Aptos', d: 'Small plaza with a market, cafe and a Sunday farmers market.' },
    ],
    shop: [
      { n: 'The Warmth Company', a: 'Aptos Village', d: 'Home goods and gifts.' },
      { n: 'Magnolia Fine Gifts & Gallery', a: 'Aptos Village', d: 'Gifts and art.' },
      { n: 'Calicoastal Boutique', a: 'Aptos Village', d: 'Beachy home goods and clothing.' },
      { n: 'Jet Set Bohemian', a: 'Aptos Village', d: 'Designer consignment.' },
      { n: 'Rancho del Mar Shopping Center', a: 'Rancho del Mar Aptos', d: 'One of the largest centers in the county.' },
    ],
    outside: [
      { n: 'The Forest of Nisene Marks State Park', a: 'Forest of Nisene Marks State Park', d: 'Redwoods and over 30 miles of trails.' },
      { n: 'Seacliff State Beach', a: 'Seacliff State Beach', d: 'Long beach with the old concrete ship offshore.' },
      { n: 'Rio del Mar Beach', a: 'Rio Del Mar Beach', d: 'Wide, easygoing family beach.' },
      { n: 'Aptos Village County Park', a: 'Aptos Village County Park', d: 'Meadow, playground and a path to the creek.' },
    ],
    schools: {
      district: PVUSD,
      list: [
        ['Rio del Mar Elementary', 'Elementary'],
        ['Valencia Elementary', 'Elementary'],
        ['Mar Vista Elementary', 'Elementary'],
        ['Aptos Junior High', 'Middle'],
        ['Aptos High', 'High'],
      ],
      extra: 'Cabrillo College is in Aptos.',
    },
  },

  'scotts-valley': {
    glance: [
      'Its own city over the hill: newer subdivisions, townhomes and wooded lots, with a quick shot up Highway 17.',
      'Main strips: Mount Hermon Road and Scotts Valley Drive, with the Camp Evers, Kings Village and The Hangar centers.',
      'Often sunny when the coast is foggy. Ten minutes to downtown Santa Cruz.',
    ],
    coffee: [
      { n: 'Cruise Coffee Cafe', a: '246 Kings Village Rd', d: 'Local coffee and breakfast burritos, with a drive-thru.' },
      { n: 'Adorable French Bakery & Bistro', a: 'Scotts Valley', d: 'Bakery and bistro.' },
    ],
    eat: [
      { n: 'Otoro Sushi', a: '235 Mount Hermon Rd, Suite G', d: 'Runner-up for best sushi in the county.' },
      { n: 'Rumble Fish', a: '4727 Scotts Valley Dr', d: 'Neighborhood sushi.' },
      { n: 'Ambrosia India Bistro', a: '6006 La Madrona Dr, Suite D', d: 'The 2026 favorite Indian restaurant.' },
      { n: 'Bruno\'s Bar & Grill', a: '230 Mt Hermon Rd', d: 'Barbecue and the famous loaded Bloody Mary.' },
      { n: 'Heavenly Roadside Cafe', a: '1210 Mount Hermon Rd', d: 'Classic breakfast and lunch.' },
      { n: 'Erik\'s DeliCafe', a: '222 Mt Hermon Rd', d: 'Local deli chain, here since 1973.' },
      { n: 'Jia Tellas', a: '18 Victor Square', d: 'Cambodian.' },
      { n: 'Kikuchi', a: '20 Victor Square', d: 'Yakitori and Japanese small plates.' },
      { n: 'Casa Nostra', a: '219 Mount Hermon Rd', d: 'Italian.' },
      { n: 'MacKenzie Bar & Grill', a: 'Pasatiempo Golf Club', d: 'Breakfast and lunch in the Pasatiempo clubhouse.' },
    ],
    drink: [
      { n: 'Malone\'s Grille', a: 'Scotts Valley', d: 'Gastropub open since 1980.' },
    ],
    market: [
      { n: 'Camp Evers Shopping Center', a: 'Mount Hermon Rd and Scotts Valley Dr', d: 'Everyday errands and casual food.' },
    ],
    shop: [
      { n: 'The Hangar', a: 'The Hangar Scotts Valley', d: 'Newer complex with boutiques and food.' },
      { n: 'Kings Village', a: 'Kings Village Rd Scotts Valley', d: 'Shops and services near the library.' },
    ],
    outside: [
      { n: 'Skypark', a: 'Skypark Scotts Valley', d: 'City park on the old airport, with fields and a playground.' },
      { n: 'Pasatiempo Golf Club', a: 'Pasatiempo Golf Club', d: 'Historic Alister MacKenzie course.' },
      { n: 'Henry Cowell Redwoods State Park', a: 'Henry Cowell Redwoods State Park', d: 'Old-growth redwoods just over the ridge in Felton.' },
    ],
    schools: {
      district: 'Scotts Valley Unified',
      list: [
        ['Brook Knoll Elementary', 'Elementary'],
        ['Vine Hill Elementary', 'Elementary'],
        ['Scotts Valley Middle', 'Middle'],
        ['Scotts Valley High', 'High'],
      ],
    },
  },

  'san-lorenzo-valley': {
    glance: [
      'Redwood towns along Highway 9: Felton, Ben Lomond, Brookdale and Boulder Creek. Cabins, mountain homes and acreage.',
      'Main strips: downtown Felton, Ben Lomond\'s short main street, and walkable Central Avenue in Boulder Creek.',
      'More space and more trees for the money. Ask about fire insurance, wells, septic and winter road access.',
    ],
    coffee: [
      { n: 'Coffee 9', a: 'Ben Lomond', d: 'Ben Lomond\'s coffee stop.' },
      { n: 'Tree House Cafe', a: 'Boulder Creek', d: 'Coffee and hearty breakfast.' },
      { n: 'Jenna Sue\'s Cafe', a: 'Boulder Creek', d: 'Bagels, burritos and pastries.' },
      { n: 'La Placa Family Bakery', a: 'Ben Lomond', d: 'Known for pizza and cookies.' },
    ],
    eat: [
      { n: 'Scopazzi\'s', a: '13300 Big Basin Hwy, Boulder Creek', d: 'Landmark restaurant and lounge, open since 1912.' },
      { n: 'Aroma', a: 'Ben Lomond', d: 'Upscale dinner in Ben Lomond.' },
      { n: 'The Red Pearl', a: 'Boulder Creek', d: 'Family-friendly local favorite.' },
      { n: 'Boulder Creek Pizza and Pub', a: 'Boulder Creek', d: 'Pizza night for the whole family.' },
      { n: 'Henflings', a: 'Ben Lomond', d: 'Roadhouse tavern with trivia and live bands.' },
      { n: 'The Tyrolean Inn', a: 'Ben Lomond', d: 'German food and beer, the valley\'s theme restaurant.' },
      { n: 'Rocky\'s Cafe', a: 'Felton', d: 'Local brunch favorite.' },
      { n: 'Masood\'s Liquor and Deli', a: 'Ben Lomond', d: 'Famous for its tri-tip sandwich.' },
    ],
    drink: [
      { n: 'Big Basin Vineyards', a: 'Big Basin Vineyards', d: 'Estate winery with fireside tastings and music.' },
      { n: 'Historic Brookdale Lodge', a: 'Brookdale Lodge', d: 'The lodge with a creek running through it. Drinks and live music.' },
      { n: 'Joe\'s Bar', a: 'Boulder Creek', d: 'Classic mountain-town bar.' },
    ],
    market: [
      { n: 'Felton Farmers Market', a: 'Felton', d: 'Tuesday afternoons, May through October.' },
      { n: 'Wild Roots Market', a: 'Boulder Creek', d: 'Groceries, sandwiches and ready-made food.' },
      { n: 'Johnnie\'s Super', a: 'Boulder Creek', d: 'Hometown grocery.' },
    ],
    shop: [
      { n: 'Mountain Feed & Farm Supply', a: 'Ben Lomond', d: 'Plants, home goods and weekend pop-ups.' },
      { n: 'Boulder Creek Pharmacy', a: '13081 Central Ave, Boulder Creek', d: 'Pharmacy with a surprising gift shop.' },
      { n: 'Santa Cruz Mountains Art Center', a: '9341 Mill St, Ben Lomond', d: 'Gallery and classes.' },
    ],
    outside: [
      { n: 'Henry Cowell Redwoods State Park', a: 'Henry Cowell Redwoods State Park', d: 'Old-growth grove and river trails in Felton.' },
      { n: 'Roaring Camp Railroads', a: 'Roaring Camp Railroads', d: 'Steam trains through the redwoods.' },
      { n: 'Felton Covered Bridge', a: 'Felton Covered Bridge County Park', d: 'Built in 1892, possibly the tallest covered bridge in the country.' },
      { n: 'Big Basin Redwoods State Park', a: 'Big Basin Redwoods State Park', d: 'California\'s oldest state park. Some trails remain closed after the fire.' },
      { n: 'Loch Lomond Recreation Area', a: 'Loch Lomond Recreation Area', d: 'Reservoir for boating, fishing and trails.' },
      { n: 'Quail Hollow Ranch County Park', a: 'Quail Hollow Ranch County Park', d: 'Meadows, wildlife and a historic farmhouse.' },
      { n: 'Highlands Park', a: 'Highlands Park Ben Lomond', d: 'Fields and the Jim Keeffe skate park.' },
    ],
    schools: {
      district: 'San Lorenzo Valley Unified',
      list: [
        ['San Lorenzo Valley Elementary', 'Elementary'],
        ['Boulder Creek Elementary', 'Elementary'],
        ['San Lorenzo Valley Middle', 'Middle'],
        ['San Lorenzo Valley High', 'High'],
      ],
    },
  },

  watsonville: {
    glance: [
      'The county\'s second city: Victorian downtown blocks, established neighborhoods and newer subdivisions, plus rural Corralitos and Freedom nearby.',
      'Main strips: Main Street downtown around the City Plaza, and Freedom Boulevard and Green Valley Road.',
      'Often the best value in the county. Farm country, wetlands and quick access to the south county beaches.',
    ],
    coffee: [],
    eat: [
      { n: 'La Perla del Pacifico', a: '458 Main St', d: 'Downtown Mexican seafood, famous for the seafood molcajete.' },
      { n: 'Jalisco Restaurant', a: '618 Main St', d: 'Vintage building, tableside guacamole, mariachi on weekends.' },
      { n: 'Cilantros Parrilla y Cantina', a: '1934 Main St', d: 'Mexican grill and cantina.' },
      { n: 'Circle & Square Bistro', a: '2904 Freedom Blvd, Suite A', d: 'Voted the county\'s best new restaurant in 2026.' },
      { n: 'California Grill', a: '40 Penny Lane', d: 'Farm-to-fork, with produce from nearby fields.' },
      { n: 'Ella\'s at the Airport', a: '100 Aviation Way', d: 'Watch planes take off from the glassed-in patio.' },
      { n: 'Ranch Milk Mexican Grill', a: '1 S Green Valley Rd', d: 'Taqueria tucked in a gas station, with craft beer.' },
    ],
    drink: [
      { n: 'El Vaquero Winery', a: '2901 Freedom Blvd, Corralitos', d: 'Runner-up for the county\'s favorite winery.' },
      { n: 'Windy Oaks Estate', a: '550 Hazel Dell Rd, Corralitos', d: 'The 2026 favorite wine tasting experience.' },
    ],
    market: [
      { n: 'Watsonville Farmers Market', a: 'Watsonville City Plaza, Main St and Peck St', d: 'Friday afternoons year-round, with great Latin American food stalls.' },
      { n: 'Corralitos Market & Sausage Co.', a: '569 Corralitos Rd', d: 'The 2026 favorite butcher.' },
      { n: 'Nob Hill Foods', a: '1912 Main St', d: 'Full grocery on north Main Street.' },
    ],
    shop: [
      { n: 'Downtown Watsonville', a: 'Main St Watsonville', d: 'Victorian storefronts and apple-crate-label murals around the plaza.' },
      { n: 'Pajaro Valley Arts', a: 'Pajaro Valley Arts Watsonville', d: 'Gallery with rotating exhibits.' },
      { n: 'Henry J. Mello Center', a: 'Mello Center Watsonville', d: 'Performing arts hall downtown.' },
      { n: 'East Lake Village Shopping Center', a: 'East Lake Village Watsonville', d: 'Everyday shopping, with Saturday morning cars and coffee.' },
    ],
    outside: [
      { n: 'Pinto Lake County Park', a: '737 Green Valley Rd', d: 'Lake, fishing pier, trails, disc golf and fields.' },
      { n: 'Watsonville Wetlands and Nature Center', a: 'Fitz Wetlands Educational Resource Center', d: 'Freshwater sloughs and trails that run toward the ocean.' },
      { n: 'Watsonville City Plaza', a: '358 Main St', d: 'The town square for festivals and the weekly market.' },
      { n: 'Elkhorn Slough Reserve', a: 'Elkhorn Slough National Estuarine Research Reserve', d: 'Protected wetland and birding, just south.' },
      { n: 'Sunset State Beach', a: 'Sunset State Beach', d: 'Long, quiet beach with camping.' },
    ],
    schools: {
      district: PVUSD,
      list: [
        ['Amesti Elementary', 'Elementary'],
        ['Hall District Elementary', 'Elementary'],
        ['Mintie White Elementary', 'Elementary'],
        ['Freedom Elementary', 'Elementary'],
        ['Rolling Hills Middle', 'Middle'],
        ['Lakeview Middle', 'Middle'],
        ['Watsonville High', 'High'],
        ['Pajaro Valley High', 'High'],
      ],
    },
  },
};

const LOOKUP = {
  [SCCS]: 'Santa Cruz City Schools school boundary lookup',
  [PVUSD]: 'Pajaro Valley Unified school locator',
};

export const schoolLookup = (district) => {
  const q = LOOKUP[district] || `${district.replace(/ \(.*\)$/, '')} school boundary lookup`;
  return `https://www.google.com/search?q=${encodeURIComponent(q)}`;
};
