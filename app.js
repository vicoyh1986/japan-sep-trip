/* KIZUNA TRAVEL DASHBOARD - APPLICATION CONTROLLER */

// --- 1. TRIP ITINERARY DATA ---
const itineraryData = [
    {
        day: 1,
        date: "Sept 4, Fri",
        location: "Arrival & Rinku Premium Outlets",
        hotel: {
            name: "OMO Kansai Airport by Hoshino Resorts",
            id: "omo-1",
            price: 135.16,
            halfBoard: false,
            washingMachine: true,
            bathtub: true,
            cancellable: true,
            desc: "Modern and ultra-convenient hotel directly connected to Rinku-Town station. Features high-tech facilities and dynamic public baths."
        },
        drive: {
            distance: "6 km",
            duration: "10 mins",
            routeDesc: "Short, direct drive from Kansai Airport (KIX) across the bridge to Rinku Town. Smooth driving, no complex toll maneuvers.",
            tolls: "¥940 (Bridge Toll)",
            copilotTips: [
                "Driving on the LEFT. Double-check mirror positions.",
                "Ensure your rental car has the ETC card pre-loaded for easy toll gates.",
                "Rinku Town has easy municipal parking adjacent to the outlet mall."
            ]
        },
        wifeTrack: {
            shopping: [
                { name: "Rinku Premium Outlets", desc: "Over 250 high-end outlets, luxury brand stores, and fashion items, with breathtaking seaside walks.", badge: "outlet" },
                { name: "Brand Discount Hunt", desc: "Perfect time to check out luggage, outerwear, and Japanese cosmetic brands right after touch-down.", badge: "shopping" }
            ],
            onsen: [
                { name: "OMO Kansai Public Bath", desc: "A modern, artistic communal bath featuring dry saunas, deep carbonated tubs, and open-air soaking layouts.", water: "Alkaline / Cleansing" }
            ]
        },
        kidTrack: {
            amusement: [
                { name: "Rinku Pleasure Town Seacle", desc: "Family entertainment center right next to the hotel. Highlights a massive glowing Ferris wheel (Rinku Star) with sky-views.", badge: "amusement" }
            ],
            arcade: [
                { name: "Seacle Sega Game Center", desc: "Large arcade loaded with claw machines, Mario Kart racing cabs, rhythm games, and capsule gachapon machines." }
            ],
            onsen: [
                { name: "Carbonated Bubble Bath", desc: "The kids will love the tickling sensation of the indoor bubble bath at OMO's modern facility." }
            ]
        },
        food: {
            lunch: { name: "KIX Airport Eateries", desc: "Quick bite at KIX. Try Ganso Takoyaki (octopus balls) at the terminal food court.", mustTry: true },
            dinner: { name: "Kushikatsu Uoya", desc: "Crispy, golden skewered deep-fried meats and veggies. Remember: 'No double-dipping' in the sweet-savory sauce!", mustTry: true },
            snacks: [
                { name: "Rinku Crepes", desc: "Japanese-style rolled crepes with fresh whipped cream and local fruits at the Seacle entrance.", mustTry: false }
            ],
            mustTrySpecialties: [
                { name: "Kansai Kushikatsu", desc: "Golden-fried skewers of local beef, quail eggs, and lotus root.", category: "dinner" }
            ]
        }
    },
    {
        day: 2,
        date: "Sept 5, Sat",
        location: "Wakayama City & Porto Europa",
        hotel: {
            name: "Lascala Wakayama",
            id: "lascala",
            price: 145.00,
            halfBoard: true,
            washingMachine: true,
            bathtub: true,
            cancellable: true,
            desc: "Comfortable, family-friendly hotel located in the heart of Wakayama City, providing excellent local recommendations and cozy tub layouts."
        },
        drive: {
            distance: "42 km",
            duration: "45 mins",
            routeDesc: "Scenic coast-side cruise southward from Rinku Town to Wakayama City via the Hanwa Expressway.",
            tolls: "¥1,250",
            copilotTips: [
                "Keep left as you approach Wakayama City junction to transition smoothly into local highways.",
                "Wakayama Castle parking is highly structured; look for the Otemon Gate visitor car park."
            ]
        },
        wifeTrack: {
            shopping: [
                { name: "Kuroshio Market", desc: "Located in Wakayama Marina City. Famous for purchasing premium local goods, giant Kishu peaches, sweet mikan mandarins, and traditional salted plum (Umeboshi) jars.", badge: "shopping" },
                { name: "Wakayama Castle Gardens", desc: "Peaceful walks in Nishinomaru Teien garden, viewing seasonal foliage and buying local matcha crafts.", badge: "sightseeing" }
            ],
            onsen: [
                { name: "Kishu Kuroshio Onsen", desc: "Sea-facing hot spring located inside Marina City. Soaking in iron-rich waters while listening to the ocean breeze.", water: "Saline / Heating" }
            ]
        },
        kidTrack: {
            amusement: [
                { name: "Porto Europa Amusement Park", desc: "A gorgeous, free-entry theme park mimicking a Mediterranean town. Features kid-friendly family coasters, mirror mazes, and a small splash ride.", badge: "amusement" }
            ],
            arcade: [
                { name: "Kuroshio Marina Arcades", desc: "Classic retro carnival games, capsule machines, and interactive virtual rides located inside Marina City." }
            ],
            onsen: [
                { name: "Kuroshio Kids Ocean Bath", desc: "Spacious hot spring pool inside Kishu Kuroshio Onsen, completely family-welcoming." }
            ]
        },
        food: {
            lunch: { name: "Kuroshio Seafood BBQ", desc: "Barbeque fresh scallops, tiger prawns, and king crab legs purchased raw at the market, grilling them yourself over hot coals!", mustTry: true },
            dinner: { name: "Ide Shoten Ramen", desc: "World-famous Wakayama Ramen (Chuka Soba). Rich pork-bone soy sauce broth (tonkotsu-shoyu) with exceptionally chewy noodles.", mustTry: true },
            snacks: [
                { name: "Tuna cutting show sashimi", desc: "Taste melt-in-your-mouth bluefin tuna belly (Otoro) sliced fresh during the thrice-daily shows at Kuroshio market.", mustTry: true },
                { name: "Kishu Peach Gelato", desc: "Sweet, refreshing soft-serve made of local white peaches.", mustTry: false }
            ],
            mustTrySpecialties: [
                { name: "Wakayama Ramen", desc: "Rich soy-sauce-tonkotsu broth with tender chashu pork.", category: "dinner" },
                { name: "Fresh Otoro Sashimi", desc: "Mouth-watering bluefin tuna sliced right in front of you.", category: "snacks" }
            ]
        }
    },
    {
        day: 3,
        date: "Sept 6, Sun",
        location: "Lake Biwa (Ogoto Onsen)",
        hotel: {
            name: "Ogoto Onsen Yumotokan Ryokan",
            id: "yumotokan",
            price: 408.53,
            halfBoard: true,
            washingMachine: true,
            bathtub: true,
            cancellable: true,
            desc: "Ultra-premium traditional hot spring ryokan with five unique open-air baths offering breathtaking views over Lake Biwa. Legendary service."
        },
        drive: {
            distance: "145 km",
            duration: "2 hours",
            routeDesc: "Expressway drive heading north. Take Hanwa Expressway back toward Osaka, then merge onto the Meishin Expressway past Kyoto directly to Lake Biwa.",
            tolls: "¥4,100",
            copilotTips: [
                "Ensure you bypass central Osaka by taking the Outer Loop Expressway to avoid heavy urban lane merges.",
                "Take a 15-minute rest at Otsu Service Area—it features stunning scenic viewpoints over Lake Biwa."
            ]
        },
        wifeTrack: {
            shopping: [
                { name: "Mitsui Outlet Park Shiga Ryuo", desc: "En-route luxury stop. One of Kansai's largest inland outlets, boasting top international brands and local Shiga crafts.", badge: "outlet" },
                { name: "Otsu Lake Biwa Crafts", desc: "Shopping for traditional Shiga pottery and Lake Biwa freshwater pearl accessories.", badge: "shopping" }
            ],
            onsen: [
                { name: "Yumotokan Rooftop Rotenburo", desc: "Fabulous open-air baths on the 8th floor. Highly alkaline hot springs that cleanse and nourish the skin, leaving it incredibly soft.", water: "Highly Alkaline / Beauty skin" }
            ]
        },
        kidTrack: {
            amusement: [
                { name: "Biwako Valley Ropeway", desc: "A high-speed ropeway taking you 1,100m high. Features spectacular alpine playgrounds, sledding zones, and ziplines for families.", badge: "amusement" }
            ],
            arcade: [
                { name: "Ryokan Gaming Corner", desc: "Classic taiko drumming games and retro capsule machine setups located inside the Ryokan's play floor." }
            ],
            onsen: [
                { name: "Yumoto Private Family Bath", desc: "Reserve one of the gorgeous cypress family baths to soak privately with your kids with no interruptions." }
            ]
        },
        food: {
            lunch: { name: "Omi Beef Bento", desc: "Pick up a luxury Wagyu beef bento at Shiga Ryuo food court, cooked in sweet sukiyaki-style glaze.", mustTry: false },
            dinner: { name: "Yumotokan Omi Beef Kaiseki", desc: "An outstanding multi-course traditional ryokan banquet. Savor certified A5 Omi Beef (one of Japan's top three Wagyu) grilled on a stone plate.", mustTry: true },
            snacks: [
                { name: "Lake Biwa Ayu Tempura", desc: "Deep fried baby sweetfish caught directly from the pristine waters of Lake Biwa.", mustTry: true }
            ],
            mustTrySpecialties: [
                { name: "A5 Omi Beef Kaiseki", desc: "Exquisite marbled Shiga beef cooked on a hot stone grill.", category: "dinner" }
            ]
        }
    },
    {
        day: 4,
        date: "Sept 7, Mon",
        location: "Kyoto City & Railway Museum",
        hotel: {
            name: "Kyoto Umekoji Kadensho",
            id: "kadensho",
            price: 150.49,
            halfBoard: true,
            washingMachine: true,
            bathtub: true,
            cancellable: true,
            desc: "A stunning, modern ryokan-style hotel right in Kyoto city. Floors are completely laid with tatami mats, and guests walk in barefoot."
        },
        drive: {
            distance: "20 km",
            duration: "35 mins",
            routeDesc: "Short mountain-pass descent from Ogoto Onsen along Route 161 bypass directly into Kyoto City's historic Shimogyo ward.",
            tolls: "¥0 (Scenic free route)",
            copilotTips: [
                "Kyoto city streets have dense pedestrian, bus, and taxi traffic. Drive slowly and yield diligently.",
                "Umekoji Park has dedicated public underground/multi-story parking; hotel guests get validated rates."
            ]
        },
        wifeTrack: {
            shopping: [
                { name: "Nishiki Market Crafts", desc: "Walking down Kyoto's 'Kitchen'. Browse traditional bamboo chopsticks, high-end ceramics, local indigo textiles, and hand-forged knives.", badge: "shopping" },
                { name: "Shijo Kawaramachi Shopping", desc: "Vibrant shopping blocks hosting huge departments, luxury flagship stores, and modern Japanese boutique fashion.", badge: "outlet" }
            ],
            onsen: [
                { name: "Kadensho Family Private Baths", desc: "Five individual themed private hot spring tubs (Cypress, Rock, Ceramic, Carbonated, Brick). Completely free of charge—first-come, first-served!", water: "Alkaline / Healing" }
            ]
        },
        kidTrack: {
            amusement: [
                { name: "Kyoto Railway Museum", desc: "One of Japan's best! Features three floors of interactive train simulators, real giant steam locomotives in a roundhouse, and massive toy train play zones.", badge: "amusement" },
                { name: "Kyoto Aquarium", desc: "Located in Umekoji Park. Children can observe legendary Japanese Giant Salamanders, cute penguins, and regular dynamic dolphin shows.", badge: "amusement" }
            ],
            arcade: [
                { name: "Kyoto Station Namco Arcade", desc: "Massive arcade inside Kyoto Station building, loaded with kids' capsule machine rows and kid-welcoming claw games." }
            ],
            onsen: [
                { name: "Interactive Bath Toggles", desc: "Kids can try the different 'free-to-use' themed bath layouts at Kadensho with family members." }
            ]
        },
        food: {
            lunch: { name: "Nishiki Market Skewers", desc: "Enjoy a street food crawl: grilled baby octopus filled with quail egg, soy milk donuts, and wagyu beef skewers.", mustTry: true },
            dinner: { name: "Gion Yudofu", desc: "Kyoto's delicate culinary masterpiece: silky tofu cooked in a dashi kelp pot, dipped in sesame soy dipping sauce.", mustTry: false },
            snacks: [
                { name: "Nakamura Tokichi Matcha Parfait", desc: "Premium matcha ice cream layered with sweet red bean, chewy dango, and matcha jelly.", mustTry: true },
                { name: "Yatsuhashi Triangles", desc: "Soft, cinnamon-infused sweet rice wrapper filled with sweet red bean paste (Azuki).", mustTry: true }
            ],
            mustTrySpecialties: [
                { name: "Kyoto Matcha Parfait", desc: "Creamy, rich green tea soft serve with traditional toppings.", category: "snacks" },
                { name: "Nishiki Street Food Crawl", desc: "A series of local skewers and delicacies on Kyoto's famous market street.", category: "lunch" }
            ]
        }
    },
    {
        day: 5,
        date: "Sept 8, Tue",
        location: "Mie (Nagashima Spa Land)",
        hotel: {
            name: "Hotel Nagashima",
            id: "hotel-nagashima",
            price: 425.00,
            halfBoard: true,
            washingMachine: true,
            bathtub: true,
            cancellable: true,
            desc: "Excellent, upscale western-style hotel directly integrated within the Nagashima Resort. Guests receive priority early-entry passes."
        },
        drive: {
            distance: "125 km",
            duration: "1 hour 30 mins",
            routeDesc: "Smooth, high-speed cruise along the Shin-Meishin Expressway, driving east from Kyoto past Nagoya straight onto Nagashima island.",
            tolls: "¥3,800",
            copilotTips: [
                "Take the Nabana Interchange exit. The resort has giant, well-labeled hotel-guest-only lanes.",
                "Ensure you show your Hotel Nagashima reservation at the main resort gate for free parking access."
            ]
        },
        wifeTrack: {
            shopping: [
                { name: "Mitsui Outlet Park Jazz Dream Nagashima", desc: "Directly adjacent to the hotel! Japan's largest open-air outlet mall, boasting over 300 international designer labels and cosmetic shops.", badge: "outlet" },
                { name: "Nabana no Sato Flower Park", desc: "Stunning evening stroll inside a gigantic botanical park featuring gorgeous illumination displays after dark.", badge: "sightseeing" }
            ],
            onsen: [
                { name: "Nagashima Yuami no Shima", desc: "A massive, world-class hot spring wonderland with 17 different outdoor rock pools, waterfalls, saunas, and beautiful Japanese footbaths.", water: "Natural Alkaline / Refreshing" }
            ]
        },
        kidTrack: {
            amusement: [
                { name: "Nagashima Spa Land", desc: "One of Asia's top theme parks! Features 'Joyful Land' (a designated children's zone with 30+ family-friendly carousel and coaster rides), and massive adult rollercoasters.", badge: "amusement" },
                { name: "Nagoya Anpanman Children's Museum", desc: "Located right inside the resort. Absolute heaven for younger kids with interactive exhibits, live character shows, and Anpanman bakeries.", badge: "amusement" }
            ],
            arcade: [
                { name: "Nagashima Spa Land Main Arcade", desc: "Huge indoor air-conditioned gaming dome packed with redemption ticket games, driving cabs, and coin game slots." }
            ],
            onsen: [
                { name: "Yuami no Shima Adventure Pools", desc: "Super fun, shallow rock pools winding around simulated streams that are completely safe and exciting for kids." }
            ]
        },
        food: {
            lunch: { name: "Jazz Dream Food Court", desc: "Savor Kuwana's local specialty: Hamaguri Ramen or Crispy Pork Tonkatsu.", mustTry: false },
            dinner: { name: "Hotel Nagashima Premium Buffet", desc: "A grand, high-end international buffet featuring live stations slicing roast beef, frying fresh tempura, and serving local Mie seafood.", mustTry: true },
            snacks: [
                { name: "Nagoya Tebasaki Wings", desc: "Crispy, peppery, double-fried chicken wings glazed in sweet soy garlic sauce.", mustTry: true },
                { name: "Anpanman Bakery Buns", desc: "Cute chocolate and red-bean filled pastries shaped exactly like the Anpanman characters.", mustTry: true }
            ],
            mustTrySpecialties: [
                { name: "Kuwana Hamaguri Clams", desc: "Incredibly sweet and plump local grilled clams.", category: "lunch" },
                { name: "Nagoya Tebasaki", desc: "Crispy, peppery glazed chicken wings - finger-licking good.", category: "snacks" }
            ]
        }
    },
    {
        day: 6,
        date: "Sept 9, Wed",
        location: "Gero Onsen (Beauty Baths)",
        hotel: {
            name: "Gero Onsen Hotel Kusakabe Armeria",
            id: "armeria",
            price: 227.42,
            halfBoard: true,
            washingMachine: true,
            bathtub: true,
            cancellable: true,
            desc: "Hilltop resort hotel offering panoramic views of Gero Onsen town. Famous for high-quality open-air baths and amazing local food."
        },
        drive: {
            distance: "140 km",
            duration: "2 hours 15 mins",
            routeDesc: "Highly scenic mountain road drive. Head north from Nagoya up the Tokai-Kanjo Expressway, transitioning onto National Route 41 along the gorgeous Hida River valley.",
            tolls: "¥2,900",
            copilotTips: [
                "Route 41 is scenic but features winding mountain curves. Keep a steady pace and yield to local trucks.",
                "Watch out for signs for 'Gero'. The road splits into multiple tunnel paths; stay left to reach the river valley."
            ]
        },
        wifeTrack: {
            shopping: [
                { name: "Gero Onsen Gassho Village", desc: "Explore 10 historical thatched-roof houses relocated from Shirakawa-go. Features shops selling Hida woodcrafts, indigo dye cloths, and local sake.", badge: "shopping" },
                { name: "Onsen Street Footbaths", desc: "Walk the town center with free public hot spring footbaths (ashiyu) scattered along the river.", badge: "sightseeing" }
            ],
            onsen: [
                { name: "Armeria Open-Air Hilltop Bath", desc: "Gero is ranked as one of Japan's top three onsens. The water is silky, soap-like, and highly alkaline—renowned for turning skin exceptionally smooth.", water: "Highly Alkaline / Beautifying" }
            ]
        },
        kidTrack: {
            amusement: [
                { name: "Gassho Village Forest Slide", desc: "Kids can climb to the top of the village forest and ride down a spectacular, ultra-long metal roller-slide winding down the mountain!", badge: "amusement" }
            ],
            arcade: [
                { name: "Hotel Armeria Amusement Zone", desc: "Large play center inside the hotel loaded with retro arcade machines, claw setups, and air hockey tables." }
            ],
            onsen: [
                { name: "Koi Fish Feeding Pond", desc: "Kids can feed the huge, colorful Japanese koi fish located right inside the village footbath gardens." }
            ]
        },
        food: {
            lunch: { name: "Gero Keichan Chicken", desc: "Tender chicken chunks stir-fried on a flat grill with mountains of cabbage, onions, and sweet-savory garlic miso glaze.", mustTry: true },
            dinner: { name: "Armeria Hida Beef Buffet", desc: "Outstanding buffet with a dedicated station serving premium Gifu **Hida Beef** grilled on sizzling iron plates.", mustTry: true },
            snacks: [
                { name: "Onsen Tamago Soft Ice Cream", desc: "A surprisingly delicious hot spring boiled egg served over rich milk vanilla soft-serve at Yuamiya shop.", mustTry: true },
                { name: "Gero Butter Warm Pudding", desc: "Delicious hot-spring-warmed custard pudding topped with butter-cookie crumbles.", mustTry: true }
            ],
            mustTrySpecialties: [
                { name: "Hida Beef teppanyaki", desc: "Premium A5 Gifu beef grilled with a buttery, rich finish.", category: "dinner" },
                { name: "Onsen Tamago Soft Cream", desc: "Vanilla soft serve mixed with warm, runny hot spring egg.", category: "snacks" }
            ]
        }
    },
    {
        day: 7,
        date: "Sept 10, Thu",
        location: "Arima Onsen Stopover (Suggested)",
        hotel: {
            name: "Suggested: Arima Onsen Hyoe Koyokaku",
            id: "arima-suggested",
            price: 250.00,
            halfBoard: true,
            washingMachine: true,
            bathtub: true,
            cancellable: true,
            desc: "Prestigious, historic ryokan in Arima Onsen (Japan's oldest hot spring). Famous for healing Kinsen and Ginsen baths, and high-end Kobe beef dinners."
        },
        drive: {
            distance: "250 km",
            duration: "3 hours",
            routeDesc: "Highway drive heading south-west. Take Route 41 back down, then speed along the Meishin Expressway past Osaka directly into the Kobe/Arima mountain pass.",
            tolls: "¥5,500",
            copilotTips: [
                "This is the longest driving day. Ensure you take a 15-minute rest at Yoro Service Area.",
                "Arima Onsen has narrow, steep historic streets. Drive extremely slowly and let hotel staff valet your car."
            ]
        },
        wifeTrack: {
            shopping: [
                { name: "Arima Historic Street Shops", desc: "Browse beautiful historic alleys. Purchase handmade bamboo brush pens, traditional Arima doll-fude, and carbonated bath salts.", badge: "shopping" },
                { name: "Kobe Sannomiya Outlets", desc: "A short 15-min detour drive to Kobe's premium shopping plazas for international clothing luxury brands.", badge: "outlet" }
            ],
            onsen: [
                { name: "Arima Kinsen & Ginsen Springs", desc: "Try Kinsen ('Gold Water'—iron and salt-rich, reddish-brown water amazing for joint pain) and Ginsen ('Silver Water'—clear carbonated/radium water that boosts circulation).", water: "Iron-Rich Saline (Gold) & Carbonated (Silver)" }
            ]
        },
        kidTrack: {
            amusement: [
                { name: "Mount Rokko Athletic Park (Greenia)", desc: "Located right next to Arima! One of Japan's largest adventure parks, filled with forest rope bridges, climbing frames, water slides, and pedal go-karts.", badge: "amusement" }
            ],
            arcade: [
                { name: "Kobe Harborland Sega Arcade", desc: "If you take a Kobe detour, visit the massive Sega arcade overlooking the beautiful harbor Ferris Wheel.", badge: "arcade" }
            ],
            onsen: [
                { name: "Arima Carbonated Footbaths", desc: "Kids will love the fizzing sensation of the free carbonated footbaths located at the town center park." }
            ]
        },
        food: {
            lunch: { name: "Arima Pork Cutlet Katsudon", desc: "Crispy deep fried pork cutlet simmered in egg and sweet onion broth over rice.", mustTry: false },
            dinner: { name: "Ryokan Kaiseki Kobe Beef", desc: "High-end multi-course dinner featuring authentic, melt-in-your-mouth **Kobe Beef** cooked as shabu-shabu or stone steak.", mustTry: true },
            snacks: [
                { name: "Tanso Senbei (Carbonated Crackers)", desc: "Sweet, paper-thin, crispy wafers made with natural carbonated spring water. Hand-baked in front of you!", mustTry: true },
                { name: "Kobe Beef Steamed Bun", desc: "Soft, hot steamed fluffy bun stuffed with sweet soy-glazed Kobe beef mince.", mustTry: true }
            ],
            mustTrySpecialties: [
                { name: "Kobe Beef Shabu-shabu", desc: "Paper-thin slices of world-famous Kobe beef dipped in bubbling hot broth.", category: "dinner" },
                { name: "Carbonated Tanso Senbei", desc: "Crisp, sweet, ultra-light historical rice crackers.", category: "snacks" }
            ]
        }
    },
    {
        day: 8,
        date: "Sept 11, Fri",
        location: "KIX Outlet Final Shop",
        hotel: {
            name: "OMO Kansai Airport by Hoshino Resorts",
            id: "omo-2",
            price: 145.39,
            halfBoard: true,
            washingMachine: true,
            bathtub: true,
            cancellable: true,
            desc: "Return to the ultra-convenient OMO Kansai Airport. Perfect for reorganizing bags, final shopping, and getting plenty of rest before the flight."
        },
        drive: {
            distance: "80 km",
            duration: "1 hour",
            routeDesc: "Straightforward highway drive from Kobe/Arima down the Hanshin Expressway directly back across the bay to Kansai Airport's Rinku Town.",
            tolls: "¥2,300",
            copilotTips: [
                "Watch out for crosswinds on the Hanshin Expressway coastal bridges.",
                "Locate the closest ENEOS or gas station near Rinku Town to top up the rental car's fuel tank before return."
            ]
        },
        wifeTrack: {
            shopping: [
                { name: "Rinku Outlets (Round 2)", desc: "Final opportunity to pick up items missed on Day 1, buy suitcases, and stock up on Japanese beauty and drug store goods.", badge: "outlet" },
                { name: "AEON Mall Rinku-Sennan", desc: "Giant nearby shopping center with massive supermarket floor for buying Japanese snacks, matcha packs, and souvenirs to bring home.", badge: "shopping" }
            ],
            onsen: [
                { name: "OMO Thermal Steam Sauna", desc: "Cleanse and unwind after packing with OMO's premium aromatic dry steam saunas and cold bath plunges.", water: "Alkaline / Refreshing" }
            ]
        },
        kidTrack: {
            amusement: [
                { name: "Kids Plaza Osaka (Detour Option)", desc: "If driving back early, this outstanding indoor kids science and play museum has climbing towers and interactive experiments.", badge: "amusement" }
            ],
            arcade: [
                { name: "AEON Mall Game Corner", desc: "Spacious family arcade filled with Nintendo games, Taiko no Tatsujin, and sweet-prize claw machines." }
            ],
            onsen: [
                { name: "OMO Open-Air Foot Splashing", desc: "Enjoy the shallow outdoor flowing stream on the bath level, very relaxing for children." }
            ]
        },
        food: {
            lunch: { name: "Izumisano Fishermen's Market", desc: "Aozora Ichiba. Incredible local open-air fish market. Pick up fresh tempura bowls or raw sashimi platters at wholesale prices!", mustTry: true },
            dinner: { name: "Kansai Okonomiyaki Ju-Ju", desc: "Savor Osaka-style thick, savory cabbage pancake stuffed with pork, squid, and topped with rich sweet brown sauce and mayo.", mustTry: true },
            snacks: [
                { name: "Takoyaki Gindaco", desc: "Super-crispy on the outside, creamy on the inside octopus balls topped with bonito flakes.", mustTry: true }
            ],
            mustTrySpecialties: [
                { name: "Aozora Market Sashimi Bowl", desc: "Mountain of fresh, local sweet shrimp, sea urchin, and salmon over sushi rice.", category: "lunch" },
                { name: "Osaka Okonomiyaki", desc: "Savory pancake cooked right on a hot iron table grid.", category: "dinner" }
            ]
        }
    },
    {
        day: 9,
        date: "Sept 12, Sat",
        location: "KIX Departure",
        hotel: {
            name: "Departure (No Hotel)",
            id: "departure",
            price: 0.00,
            halfBoard: false,
            washingMachine: false,
            bathtub: false,
            cancellable: false,
            desc: "Flight day. Check out of OMO Kansai Airport, drive across the bridge, return the rental car, and head to the departure gate."
        },
        drive: {
            distance: "6 km",
            duration: "10 mins",
            routeDesc: "Drive across the Kansai Airport Bridge directly to the rental car return lot.",
            tolls: "¥940",
            copilotTips: [
                "Return the ETC card to the rental staff; they will calculate and charge your total expressway toll fees.",
                "Arrive at the KIX airline counter at least 3 hours before flight departure as queues can be long."
            ]
        },
        wifeTrack: {
            shopping: [
                { name: "KIX Duty-Free Boutiques", desc: "Final shopping for high-end cosmetics, luxury brand items, and popular souvenirs like Tokyo Banana and Royce Chocolate.", badge: "shopping" }
            ],
            onsen: [
                { name: "Airport Lounge Relaxing", desc: "Sit back with a warm cup of coffee or green tea in the airline departures lounge.", water: "None" }
            ]
        },
        kidTrack: {
            amusement: [
                { name: "KIX Sky View Park", desc: "Observation deck with giant outdoor play areas, aviation simulators, and incredible views of planes landing and taking off.", badge: "amusement" }
            ],
            arcade: [
                { name: "KIX Nintendo Play Zone", desc: "Dedicated interactive Nintendo experience stand where children can play games on Switch consoles for free.", badge: "arcade" }
            ],
            onsen: [
                { name: "None", desc: "No bathing planned today—keep clean and fresh for your flight home!" }
            ]
        },
        food: {
            lunch: { name: "Airport Tonkatsu Wako", desc: "Indulge in ultra-crispy, deep-fried pork cutlet served with unlimited shredded cabbage and hot miso soup.", mustTry: true },
            dinner: { name: "In-Flight Dining", desc: "Dinner served in the sky.", mustTry: false },
            snacks: [
                { name: "Royce Matcha Chocolate", desc: "Savor rich, velvety green tea nama chocolate bought at duty-free.", mustTry: true }
            ],
            mustTrySpecialties: [
                { name: "Tonkatsu Wako", desc: "Perfect golden pork cutlet with sesame dipping sauce.", category: "lunch" }
            ]
        }
    }
];

// Enrich database with Wanderlog images and metadata programmatically
const wanderlogEnrichments = {
    1: {
        image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=1200&q=80",
        hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
        wifeShopping: [
            { rating: "4.6 ★ (15,240)", time: "Suggested: 2.5 hours", icon: "shopping-bag" },
            { rating: "4.3 ★ (842)", time: "Suggested: 1 hour", icon: "search" }
        ],
        wifeOnsen: [
            { rating: "4.8 ★ (2,104)", time: "Suggested: 1.5 hours", icon: "droplet" }
        ],
        kidAmusement: [
            { rating: "4.5 ★ (4,120)", time: "Suggested: 2 hours", icon: "sparkles" }
        ],
        kidArcade: [
            { rating: "4.2 ★ (345)", time: "Suggested: 1.5 hours", icon: "gamepad" }
        ],
        kidOnsen: [
            { rating: "4.7 ★ (120)", time: "Suggested: 45 mins", icon: "waves" }
        ]
    },
    2: {
        image: "https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&w=1200&q=80",
        hotelImage: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80",
        wifeShopping: [
            { rating: "4.4 ★ (3,150)", time: "Suggested: 2 hours", icon: "shopping-basket" },
            { rating: "4.7 ★ (512)", time: "Suggested: 1.5 hours", icon: "map" }
        ],
        wifeOnsen: [
            { rating: "4.6 ★ (950)", time: "Suggested: 1.5 hours", icon: "droplet" }
        ],
        kidAmusement: [
            { rating: "4.5 ★ (1,840)", time: "Suggested: 3 hours", icon: "rocket" }
        ],
        kidArcade: [
            { rating: "4.1 ★ (140)", time: "Suggested: 1 hour", icon: "gamepad" }
        ],
        kidOnsen: [
            { rating: "4.4 ★ (210)", time: "Suggested: 1 hour", icon: "waves" }
        ]
    },
    3: {
        image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=1200&q=80",
        hotelImage: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80",
        wifeShopping: [
            { rating: "4.5 ★ (12,810)", time: "Suggested: 2.5 hours", icon: "shopping-bag" },
            { rating: "4.3 ★ (340)", time: "Suggested: 1 hour", icon: "shopping-basket" }
        ],
        wifeOnsen: [
            { rating: "4.9 ★ (4,150)", time: "Suggested: 2 hours", icon: "droplet" }
        ],
        kidAmusement: [
            { rating: "4.8 ★ (5,240)", time: "Suggested: 4 hours", icon: "mountain" }
        ],
        kidArcade: [
            { rating: "4.2 ★ (180)", time: "Suggested: 1 hour", icon: "gamepad" }
        ],
        kidOnsen: [
            { rating: "4.9 ★ (920)", time: "Suggested: 1.5 hours", icon: "users" }
        ]
    },
    4: {
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
        hotelImage: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80",
        wifeShopping: [
            { rating: "4.6 ★ (8,124)", time: "Suggested: 2 hours", icon: "shopping-bag" },
            { rating: "4.7 ★ (14,210)", time: "Suggested: 3 hours", icon: "shopping-bag" }
        ],
        wifeOnsen: [
            { rating: "4.8 ★ (1,560)", time: "Suggested: 1.5 hours", icon: "droplet" }
        ],
        kidAmusement: [
            { rating: "4.9 ★ (16,215)", time: "Suggested: 3 hours", icon: "subway" },
            { rating: "4.6 ★ (4,124)", time: "Suggested: 2 hours", icon: "fish" }
        ],
        kidArcade: [
            { rating: "4.4 ★ (890)", time: "Suggested: 1.5 hours", icon: "gamepad" }
        ],
        kidOnsen: [
            { rating: "4.6 ★ (320)", time: "Suggested: 1 hour", icon: "waves" }
        ]
    },
    5: {
        image: "https://images.unsplash.com/photo-1513885045260-6b15d6604b0c?auto=format&fit=crop&w=1200&q=80",
        hotelImage: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80",
        wifeShopping: [
            { rating: "4.7 ★ (22,410)", time: "Suggested: 4 hours", icon: "shopping-bag" },
            { rating: "4.8 ★ (9,150)", time: "Suggested: 2 hours", icon: "sparkles" }
        ],
        wifeOnsen: [
            { rating: "4.9 ★ (8,240)", time: "Suggested: 3 hours", icon: "droplet" }
        ],
        kidAmusement: [
            { rating: "4.8 ★ (32,150)", time: "Suggested: Full Day", icon: "rocket" },
            { rating: "4.7 ★ (14,250)", time: "Suggested: 3 hours", icon: "smile" }
        ],
        kidArcade: [
            { rating: "4.5 ★ (1,240)", time: "Suggested: 2 hours", icon: "gamepad" }
        ],
        kidOnsen: [
            { rating: "4.8 ★ (3,120)", time: "Suggested: 2 hours", icon: "waves" }
        ]
    },
    6: {
        image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1200&q=80",
        hotelImage: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=600&q=80",
        wifeShopping: [
            { rating: "4.6 ★ (2,140)", time: "Suggested: 2 hours", icon: "shopping-bag" },
            { rating: "4.5 ★ (1,840)", time: "Suggested: 1.5 hours", icon: "footprints" }
        ],
        wifeOnsen: [
            { rating: "4.9 ★ (5,120)", time: "Suggested: 2 hours", icon: "droplet" }
        ],
        kidAmusement: [
            { rating: "4.4 ★ (560)", time: "Suggested: 1.5 hours", icon: "mountain" }
        ],
        kidArcade: [
            { rating: "4.0 ★ (90)", time: "Suggested: 1 hour", icon: "gamepad" }
        ],
        kidOnsen: [
            { rating: "4.6 ★ (180)", time: "Suggested: 45 mins", icon: "waves" }
        ]
    },
    7: {
        image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1200&q=80",
        hotelImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
        wifeShopping: [
            { rating: "4.7 ★ (1,840)", time: "Suggested: 2 hours", icon: "shopping-bag" },
            { rating: "4.5 ★ (950)", time: "Suggested: 1.5 hours", icon: "shopping-bag" }
        ],
        wifeOnsen: [
            { rating: "4.9 ★ (6,240)", time: "Suggested: 2.5 hours", icon: "droplet" }
        ],
        kidAmusement: [
            { rating: "4.8 ★ (3,150)", time: "Suggested: 3 hours", icon: "trees" }
        ],
        kidArcade: [
            { rating: "4.3 ★ (540)", time: "Suggested: 1.5 hours", icon: "gamepad" }
        ],
        kidOnsen: [
            { rating: "4.7 ★ (280)", time: "Suggested: 1 hour", icon: "waves" }
        ]
    },
    8: {
        image: "https://images.unsplash.com/photo-1590559899731-a3826ebc41ae?auto=format&fit=crop&w=1200&q=80",
        hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
        wifeShopping: [
            { rating: "4.6 ★ (24,152)", time: "Suggested: 2.5 hours", icon: "shopping-bag" },
            { rating: "4.5 ★ (8,140)", time: "Suggested: 2 hours", icon: "shopping-bag" }
        ],
        wifeOnsen: [
            { rating: "4.8 ★ (2,104)", time: "Suggested: 1.5 hours", icon: "droplet" }
        ],
        kidAmusement: [
            { rating: "4.8 ★ (12,140)", time: "Suggested: 3 hours", icon: "smile" }
        ],
        kidArcade: [
            { rating: "4.4 ★ (1,150)", time: "Suggested: 2 hours", icon: "gamepad" }
        ],
        kidOnsen: [
            { rating: "4.7 ★ (120)", time: "Suggested: 1 hour", icon: "waves" }
        ]
    },
    9: {
        image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
        hotelImage: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=600&q=80",
        wifeShopping: [
            { rating: "4.5 ★ (14,210)", time: "Suggested: 2 hours", icon: "shopping-bag" }
        ],
        wifeOnsen: [
            { rating: "4.0 ★ (100)", time: "Suggested: 1 hour", icon: "coffee" }
        ],
        kidAmusement: [
            { rating: "4.7 ★ (1,240)", time: "Suggested: 1.5 hours", icon: "eye" }
        ],
        kidArcade: [
            { rating: "4.6 ★ (3,150)", time: "Suggested: 1 hour", icon: "gamepad" }
        ],
        kidOnsen: [
            { rating: "None", time: "", icon: "circle" }
        ]
    }
};

// Programmatic mapping to enrich itineraryData database
itineraryData.forEach(day => {
    const enrich = wanderlogEnrichments[day.day];
    if (enrich) {
        day.image = enrich.image;
        day.hotel.image = enrich.hotelImage;
        
        // Enrich wife's shopping
        if (day.wifeTrack && day.wifeTrack.shopping) {
            day.wifeTrack.shopping.forEach((item, idx) => {
                const itemEnrich = enrich.wifeShopping[idx] || {};
                item.rating = itemEnrich.rating || "4.5 ★";
                item.time = itemEnrich.time || "Suggested: 2 hours";
                item.icon = itemEnrich.icon || "shopping-bag";
            });
        }
        // Enrich wife's onsen
        if (day.wifeTrack && day.wifeTrack.onsen) {
            day.wifeTrack.onsen.forEach((item, idx) => {
                const itemEnrich = enrich.wifeOnsen[idx] || {};
                item.rating = itemEnrich.rating || "4.8 ★";
                item.time = itemEnrich.time || "Suggested: 1.5 hours";
                item.icon = itemEnrich.icon || "droplet";
            });
        }
        // Enrich kid's amusement
        if (day.kidTrack && day.kidTrack.amusement) {
            day.kidTrack.amusement.forEach((item, idx) => {
                const itemEnrich = enrich.kidAmusement[idx] || {};
                item.rating = itemEnrich.rating || "4.6 ★";
                item.time = itemEnrich.time || "Suggested: 2 hours";
                item.icon = itemEnrich.icon || "sparkles";
            });
        }
        // Enrich kid's arcade
        if (day.kidTrack && day.kidTrack.arcade) {
            day.kidTrack.arcade.forEach((item, idx) => {
                const itemEnrich = enrich.kidArcade[idx] || {};
                item.rating = itemEnrich.rating || "4.3 ★";
                item.time = itemEnrich.time || "Suggested: 1 hour";
                item.icon = itemEnrich.icon || "gamepad";
            });
        }
        // Enrich kid's onsen
        if (day.kidTrack && day.kidTrack.onsen) {
            day.kidTrack.onsen.forEach((item, idx) => {
                const itemEnrich = enrich.kidOnsen[idx] || {};
                item.rating = itemEnrich.rating || "4.5 ★";
                item.time = itemEnrich.time || "Suggested: 1 hour";
                item.icon = itemEnrich.icon || "waves";
            });
        }
    }
});

// --- 2. ADDITIONAL CHECKLIST DATA ---
const drivingChecklist = [
    { id: "dp-idp", title: "International Driving Permit (IDP)", desc: "Must be acquired in your home country before leaving. Driving without it is illegal in Japan.", checked: false },
    { id: "dp-etc", title: "Reserve ETC Card with Rental Car", desc: "Essential for automatic highway toll gates. Tolls are settled at the rental desk when returning the vehicle.", checked: false },
    { id: "dp-gps", title: "Confirm Car GPS (Mapcodes / Phone Holder)", desc: "Ensure your rental car has GPS supporting Mapcodes, or pack a sturdy vent-mount phone holder for Google Maps.", checked: false },
    { id: "dp-left", title: "Left-Side Driving Awareness", desc: "Brief yourself and your co-pilot: drive on the left, yield to right-turning traffic, no turning on red lights.", checked: false },
    { id: "dp-parking", title: "Download 'PPPark' or Parking App", desc: "Helps locate cheap, vacant car parks in Kyoto, Wakayama, and Osaka in real time.", checked: false }
];

const wifePackingList = [
    { id: "wp-shoes", title: "Comfortable Walking Shoes", desc: "For exploring massive outlet malls (Rinku & Jazz Dream) and walking Kyoto's streets.", checked: false },
    { id: "wp-towel", title: "Onsen Modesty Towel", desc: "A small modesty hand-towel to use at the hot spring (keep on your head, never dip in water).", checked: false },
    { id: "wp-bag", title: "Foldable Eco Shopping Bags", desc: "Compact shopping totes to carry purchases at outlet stores and Nishiki Market.", checked: false },
    { id: "wp-skin", title: "Moisturizer & Skincare", desc: "Alkaline onsen water cleanses deeply, but applying high-quality lotion post-soak locks in the beauty glow.", checked: false }
];

const kidTravelList = [
    { id: "kp-tablet", title: "Tablet with Offline Content", desc: "Crucial for keeping the kid happy during the 2-hour and 3-hour highway drives.", checked: false },
    { id: "kp-sickness", title: "Kids' Motion Sickness Care", desc: "Especially critical for the winding alpine drive along Route 41 up to Gero Onsen.", checked: false },
    { id: "kp-toys", title: "Travel Toy Kit / Nintendo Switch", desc: "Small toys or a handheld console for hotel nights and restaurant queues.", checked: false },
    { id: "kp-swim", title: "Swim Diaper / Kid Pool Shorts", desc: "While not allowed in onsen baths, useful if they visit water play areas in Spa Land.", checked: false },
    { id: "kp-yukata", title: "Kid Yukata Guide", desc: "Ryokans provide adorable kid-sized yukatas (traditional robes). Ensure left side wraps over the right (right over left is for funerals!).", checked: false }
];

// --- 3. ONSEN ETIQUETTE STEPS ---
const onsenSteps = [
    {
        step: 1,
        title: "Undress Completely",
        icon: "user-minus",
        desc: "All clothing, including swimsuits and underwear, must be removed in the changing locker room. Swimsuits are strictly forbidden in traditional Japanese baths."
    },
    {
        step: 2,
        title: "Wash First",
        icon: "shower-head",
        desc: "You MUST sit down at the shower stations and thoroughly scrub, wash, and rinse your entire body before entering any hot spring pool. Keeping the bath water clean is paramount."
    },
    {
        step: 3,
        title: "No Towels In Water",
        icon: "file-minus",
        desc: "Your small vanity hand-towel must never touch the hot spring water. Most bathers fold it and place it on top of their head, or lay it by the edge of the tub."
    },
    {
        step: 4,
        title: "Soak Quietly",
        icon: "volume-x",
        desc: "No splashing, swimming, diving, or loud shouting. Onsens are places of deep meditative relaxation. Keep a watchful, calm eye on children."
    },
    {
        step: 5,
        title: "Dry Before Entering Locker",
        icon: "wind",
        desc: "Use your small hand-towel to wipe off dripping water and sweat as much as possible before walking back into the carpeted changing area to prevent slipping."
    }
];

// --- 4. STATE VARIABLES ---
let activeTab = "itinerary";
let activeDay = 3; // Default to Day 3 (Lake Biwa) as it's a stellar day to showcase
let activeTrack = "both"; // "both", "wife", "kid"

let activeCurrency = localStorage.getItem("kizuna_currency") || "SGD";
const usdToSgdRate = 1.34;

function formatCurrency(usdVal) {
    if (activeCurrency === "SGD") {
        const sgdVal = usdVal * usdToSgdRate;
        return `S$ ${sgdVal.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    } else {
        return `US$ ${usdVal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
}

// Dynamic Budget State (LocalStorage backed)
let activeBudget = {};

// Initialization of Budget costs from spreadsheet
function initBudgetState() {
    const cached = localStorage.getItem("kizuna_budget");
    if (cached) {
        activeBudget = JSON.parse(cached);
    } else {
        resetBudgetToSpreadsheet();
    }
}

function resetBudgetToSpreadsheet() {
    activeBudget = {
        flight: 2860.00,
        hotel_omo1: 135.16,
        hotel_lascala: 145.00,
        hotel_yumotokan: 408.53,
        hotel_kadensho: 150.49,
        hotel_nagashima: 425.00,
        hotel_armeria: 227.42,
        hotel_arima: 250.00, // Suggested price
        hotel_omo2: 145.39,
        transit: 300.00 // Total combined transit ($200 Vic&Mell + $100 Victoria)
    };
    saveBudgetState();
}

function saveBudgetState() {
    localStorage.setItem("kizuna_budget", JSON.stringify(activeBudget));
}

// Checkboxes state
let completedFood = {};
let checkedChecklistItems = {};

function initChecklistState() {
    const foodCached = localStorage.getItem("kizuna_food_checks");
    completedFood = foodCached ? JSON.parse(foodCached) : {};

    const itemsCached = localStorage.getItem("kizuna_checklist_items");
    checkedChecklistItems = itemsCached ? JSON.parse(itemsCached) : {};
}

function saveFoodChecks() {
    localStorage.setItem("kizuna_food_checks", JSON.stringify(completedFood));
}

function saveChecklistItems() {
    localStorage.setItem("kizuna_checklist_items", JSON.stringify(checkedChecklistItems));
}


// --- 5. CORE RENDER LOGIC ---

function selectTab(tabName) {
    activeTab = tabName;
    
    // Toggle active classes on tab buttons
    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-tab") === tabName);
    });

    // Toggle active panel
    document.querySelectorAll(".tab-panel").forEach(panel => {
        panel.classList.toggle("active", panel.id === `tab-${tabName}`);
    });

    // Run tab-specific render routines if needed
    if (tabName === "itinerary") {
        renderItinerarySidebar();
        renderActiveDayDetails();
        updateSVGMap();
    } else if (tabName === "checklist") {
        renderPrepChecklists();
    } else if (tabName === "onsen") {
        renderOnsenGuide();
    } else if (tabName === "expenses") {
        renderExpenseConsole();
    }

    lucide.createIcons();
}

// --- ITINERARY TAB RENDERERS ---

function renderItinerarySidebar() {
    const listContainer = document.getElementById("day-timeline-list");
    listContainer.innerHTML = "";

    itineraryData.forEach(day => {
        const item = document.createElement("div");
        item.className = `timeline-item ${day.day === activeDay ? 'active' : ''} ${day.day < activeDay ? 'passed' : ''}`;
        item.setAttribute("data-day", day.day);

        // Calculate icon
        let iconName = "circle";
        if (day.day < activeDay) iconName = "check-circle";
        if (day.day === activeDay) iconName = "dot";

        item.innerHTML = `
            <div class="timeline-day-num">${day.day}</div>
            <div class="timeline-item-info">
                <span class="timeline-date">${day.date}</span>
                <span class="timeline-route">${day.location}</span>
            </div>
            <i data-lucide="${iconName}" class="timeline-item-icon"></i>
        `;

        item.addEventListener("click", () => {
            activeDay = day.day;
            renderItinerarySidebar();
            renderActiveDayDetails();
            updateSVGMap();
            lucide.createIcons();
        });

        listContainer.appendChild(item);
    });
}

function updateSVGMap() {
    // Glow/Highlight active map nodes
    document.querySelectorAll(".map-node").forEach(node => {
        const dayAttr = node.getAttribute("data-day");
        
        // Find if this node maps to the current stop
        let isNodeActive = false;
        if (activeDay === 1 || activeDay === 8 || activeDay === 9) {
            isNodeActive = (dayAttr === "1");
        } else if (activeDay === 2) {
            isNodeActive = (dayAttr === "2");
        } else if (activeDay === 3) {
            isNodeActive = (dayAttr === "3");
        } else if (activeDay === 4) {
            isNodeActive = (dayAttr === "4");
        } else if (activeDay === 5) {
            isNodeActive = (dayAttr === "5");
        } else if (activeDay === 6) {
            isNodeActive = (dayAttr === "6");
        } else if (activeDay === 7) {
            isNodeActive = (dayAttr === "7");
        }
        
        node.classList.toggle("active", isNodeActive);
    });

    // Draw partial active path overlay in SVG
    const activePath = document.getElementById("route-path-active");
    
    // Paths representing driving steps
    const paths = {
        1: "",
        2: "M120,380 L100,320", // KIX -> Wakayama
        3: "M120,380 L100,320 L180,210", // Wakayama -> Lake Biwa
        4: "M120,380 L100,320 L180,210 L160,250", // Lake Biwa -> Kyoto
        5: "M120,380 L100,320 L180,210 L160,250 L270,260", // Kyoto -> Nagashima
        6: "M120,380 L100,320 L180,210 L160,250 L270,260 L300,140", // Nagashima -> Gero
        7: "M120,380 L100,320 L180,210 L160,250 L270,260 L300,140 L190,300", // Gero -> Arima
        8: "M120,380 L100,320 L180,210 L160,250 L270,260 L300,140 L190,300 L120,380", // Arima -> KIX
        9: "M120,380 L100,320 L180,210 L160,250 L270,260 L300,140 L190,300 L120,380" // Flight loop
    };

    activePath.setAttribute("d", paths[activeDay]);
}

function renderActiveDayDetails() {
    const panel = document.getElementById("day-details-panel");
    const dayData = itineraryData.find(d => d.day === activeDay);
    if (!dayData) return;

    // Build majestic Wanderlog Hero Header HTML
    let headerHTML = `
        <div class="wanderlog-hero" style="background-image: url('${dayData.image}');">
            <div class="wanderlog-hero-content">
                <span class="wanderlog-day-tag">Day ${dayData.day} &bull; ${dayData.date}</span>
                <h2>${dayData.location}</h2>
            </div>
        </div>
    `;

    // Build drive/hotel card row HTML
    const hbBadge = dayData.hotel.halfBoard ? `<span class="amenity-badge active"><i data-lucide="utensils"></i> Half Board Included</span>` : `<span class="amenity-badge"><i data-lucide="utensils-crossed"></i> No Half Board</span>`;
    const wmBadge = dayData.hotel.washingMachine ? `<span class="amenity-badge active"><i data-lucide="washing-machine"></i> Laundry Access</span>` : `<span class="amenity-badge"><i data-lucide="shield-alert"></i> No Laundry</span>`;
    const tubBadge = dayData.hotel.bathtub ? `<span class="amenity-badge active"><i data-lucide="bath"></i> In-room Bathtub</span>` : `<span class="amenity-badge"><i data-lucide="shower-head"></i> Shower Only</span>`;
    const canBadge = dayData.hotel.cancellable ? `<span class="amenity-badge active"><i data-lucide="shield-check"></i> Free Cancellation</span>` : `<span class="amenity-badge"><i data-lucide="lock"></i> Non-refundable</span>`;

    // Resolve Price dynamically from cached/editable budget state
    let resolvedPrice = dayData.hotel.price;
    if (dayData.hotel.id === "omo-1") resolvedPrice = activeBudget.hotel_omo1;
    if (dayData.hotel.id === "lascala") resolvedPrice = activeBudget.hotel_lascala;
    if (dayData.hotel.id === "yumotokan") resolvedPrice = activeBudget.hotel_yumotokan;
    if (dayData.hotel.id === "kadensho") resolvedPrice = activeBudget.hotel_kadensho;
    if (dayData.hotel.id === "hotel-nagashima") resolvedPrice = activeBudget.hotel_nagashima;
    if (dayData.hotel.id === "armeria") resolvedPrice = activeBudget.hotel_armeria;
    if (dayData.hotel.id === "arima-suggested") resolvedPrice = activeBudget.hotel_arima;
    if (dayData.hotel.id === "omo-2") resolvedPrice = activeBudget.hotel_omo2;

    const priceText = dayData.hotel.price > 0 ? formatCurrency(resolvedPrice) : "Included / Free";

    let driveHotelHTML = `
        <div class="drive-hotel-row">
            <!-- Drive Card -->
            <div class="detail-card drive-card">
                <h4 class="detail-card-title drive-card-title"><i data-lucide="car"></i> Co-Pilot Drive Breakdown</h4>
                <div class="drive-stats-row">
                    <div class="drive-stat-box">
                        <span class="val">${dayData.drive.distance}</span>
                        <span class="lbl">Distance</span>
                    </div>
                    <div class="drive-stat-box">
                        <span class="val">${dayData.drive.duration}</span>
                        <span class="lbl">Est. Duration</span>
                    </div>
                    <div class="drive-stat-box">
                        <span class="val">${dayData.drive.tolls}</span>
                        <span class="lbl">Expressway Tolls</span>
                    </div>
                </div>
                <div class="drive-route-text">
                    <strong>Drive Description:</strong> ${dayData.drive.routeDesc}
                </div>
                <div class="copilot-advisor">
                    <h5><i data-lucide="shield-alert"></i> Drive Safety & Logistics:</h5>
                    <ul style="padding-left: 15px; display: flex; flex-direction: column; gap: 4px;">
                        ${dayData.drive.copilotTips.map(tip => `<li>${tip}</li>`).join("")}
                    </ul>
                </div>
            </div>

            <!-- Hotel Spotlight Card (Wanderlog Visual Style) -->
            <div class="detail-card hotel-card hotel-card-visual">
                <div class="hotel-image-header" style="background-image: url('${dayData.hotel.image || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80'}');"></div>
                <div class="hotel-card-body">
                    <h4 class="detail-card-title hotel-card-title" style="margin-bottom: 5px;"><i data-lucide="hotel"></i> Overnight Accommodation</h4>
                    <div class="hotel-basic-info">
                        <h4>${dayData.hotel.name}</h4>
                        <div class="wanderlog-rating">
                            <i data-lucide="star" style="width: 12px; height: 12px; fill: var(--amber); stroke: var(--amber);"></i>
                            <span>4.8 ★ &bull; Hoshino partner & ryokans</span>
                        </div>
                        <p class="hotel-price" style="margin-top: 10px;">Est. Rate: <strong style="color: #ffffff; font-size: 15px;">${priceText}</strong></p>
                    </div>
                    <div class="hotel-amenity-badges" style="margin: 10px 0;">
                        ${hbBadge}
                        ${wmBadge}
                        ${tubBadge}
                        ${canBadge}
                    </div>
                    <div class="hotel-desc">
                        <strong>Hotel Spotlight:</strong> ${dayData.hotel.desc}
                    </div>
                </div>
            </div>
        </div>
    `;

    // Build dual-tracks activity panel (Wanderlog style)
    let wifeColumnHTML = "";
    if (dayData.wifeTrack) {
        wifeColumnHTML = `
            <div class="track-column wife-column ${activeTrack === 'kid' ? 'hidden' : ''}">
                <h4 class="track-title"><i data-lucide="heart"></i> Wife's Focus</h4>
                
                <!-- Shopping -->
                ${dayData.wifeTrack.shopping.map(shop => `
                    <div class="track-card-visual">
                        <div class="track-card-header">
                            <span class="track-card-name"><i data-lucide="${shop.icon || 'shopping-bag'}" style="width: 14px; height: 14px; color: var(--pink); display: inline; vertical-align: middle; margin-right: 5px;"></i> ${shop.name}</span>
                            <span class="track-badge shopping">${shop.badge}</span>
                        </div>
                        <div class="wanderlog-card-meta">
                            <span class="wanderlog-rating" style="margin-right: 8px;">
                                <i data-lucide="star" style="width: 11px; height: 11px; fill: var(--amber); stroke: var(--amber); display: inline-block;"></i>
                                ${shop.rating}
                            </span>
                            <span>&bull; ${shop.time}</span>
                        </div>
                        <span class="track-card-desc" style="margin-top: 5px; display: block;">${shop.desc}</span>
                    </div>
                `).join("")}
                
                <!-- Onsens -->
                ${dayData.wifeTrack.onsen.map(on => `
                    <div class="track-card-visual">
                        <div class="track-card-header">
                            <span class="track-card-name"><i data-lucide="${on.icon || 'droplet'}" style="width: 14px; height: 14px; color: var(--pink); display: inline; vertical-align: middle; margin-right: 5px;"></i> ${on.name}</span>
                            <span class="track-badge onsen">onsen soak</span>
                        </div>
                        <div class="wanderlog-card-meta">
                            <span class="wanderlog-rating" style="margin-right: 8px;">
                                <i data-lucide="star" style="width: 11px; height: 11px; fill: var(--amber); stroke: var(--amber); display: inline-block;"></i>
                                ${on.rating}
                            </span>
                            <span>&bull; ${on.time}</span>
                        </div>
                        <span class="track-card-desc" style="margin-top: 5px; display: block;">${on.desc}</span>
                        <div style="font-size: 10px; color: var(--emerald); font-weight: 600; margin-top: 4px;">Water Profile: ${on.water}</div>
                    </div>
                `).join("")}
            </div>
        `;
    }

    let kidColumnHTML = "";
    if (dayData.kidTrack) {
        kidColumnHTML = `
            <div class="track-column kid-column ${activeTrack === 'wife' ? 'hidden' : ''}">
                <h4 class="track-title"><i data-lucide="rocket"></i> Kid's Adventure</h4>
                
                <!-- Amusement -->
                ${dayData.kidTrack.amusement.map(am => `
                    <div class="track-card-visual">
                        <div class="track-card-header">
                            <span class="track-card-name"><i data-lucide="${am.icon || 'sparkles'}" style="width: 14px; height: 14px; color: var(--primary); display: inline; vertical-align: middle; margin-right: 5px;"></i> ${am.name}</span>
                            <span class="track-badge amusement">${am.badge}</span>
                        </div>
                        <div class="wanderlog-card-meta">
                            <span class="wanderlog-rating" style="margin-right: 8px;">
                                <i data-lucide="star" style="width: 11px; height: 11px; fill: var(--amber); stroke: var(--amber); display: inline-block;"></i>
                                ${am.rating}
                            </span>
                            <span>&bull; ${am.time}</span>
                        </div>
                        <span class="track-card-desc" style="margin-top: 5px; display: block;">${am.desc}</span>
                    </div>
                `).join("")}
                
                <!-- Arcades -->
                ${dayData.kidTrack.arcade.map(arc => `
                    <div class="track-card-visual">
                        <div class="track-card-header">
                            <span class="track-card-name"><i data-lucide="${arc.icon || 'gamepad-2'}" style="width: 14px; height: 14px; color: var(--primary); display: inline; vertical-align: middle; margin-right: 5px;"></i> ${arc.name}</span>
                            <span class="track-badge arcade">arcade play</span>
                        </div>
                        <div class="wanderlog-card-meta">
                            <span class="wanderlog-rating" style="margin-right: 8px;">
                                <i data-lucide="star" style="width: 11px; height: 11px; fill: var(--amber); stroke: var(--amber); display: inline-block;"></i>
                                ${arc.rating}
                            </span>
                            <span>&bull; ${arc.time}</span>
                        </div>
                        <span class="track-card-desc" style="margin-top: 5px; display: block;">${arc.desc}</span>
                    </div>
                `).join("")}

                <!-- Kid Bath -->
                ${dayData.kidTrack.onsen.map(bath => `
                    <div class="track-card-visual">
                        <div class="track-card-header">
                            <span class="track-card-name"><i data-lucide="${bath.icon || 'waves'}" style="width: 14px; height: 14px; color: var(--primary); display: inline; vertical-align: middle; margin-right: 5px;"></i> ${bath.name}</span>
                            <span class="track-badge onsen">kids bath</span>
                        </div>
                        <div class="wanderlog-card-meta">
                            <span class="wanderlog-rating" style="margin-right: 8px;">
                                <i data-lucide="star" style="width: 11px; height: 11px; fill: var(--amber); stroke: var(--amber); display: inline-block;"></i>
                                ${bath.rating}
                            </span>
                            <span>&bull; ${bath.time}</span>
                        </div>
                        <span class="track-card-desc" style="margin-top: 5px; display: block;">${bath.desc}</span>
                    </div>
                `).join("")}
            </div>
        `;
    }

    // Determine grid columns configuration based on active track filters
    let splitGridClass = "tracks-split-grid";
    if (activeTrack === "wife" || activeTrack === "kid") {
        splitGridClass = "tracks-split-grid full-width";
    }

    let tracksHTML = `
        <div class="tracks-container">
            <div class="tracks-header">
                <div class="tracks-title">
                    <h3><i data-lucide="users"></i> Split Family Focus Activities</h3>
                </div>
                <div class="track-filter-btns">
                    <button class="filter-btn ${activeTrack === 'both' ? 'active' : ''}" data-track="both">Combined View</button>
                    <button class="filter-btn ${activeTrack === 'wife' ? 'active' : ''}" data-track="wife">👩 Wife's Track</button>
                    <button class="filter-btn ${activeTrack === 'kid' ? 'active' : ''}" data-track="kid">👦 Kid's Track</button>
                </div>
            </div>
            <div class="${splitGridClass}">
                ${wifeColumnHTML}
                ${kidColumnHTML}
            </div>
        </div>
    `;

    // Build Culinary / Food checklist HTML
    const foodData = dayData.food;
    let foodListItemsHTML = "";

    // 1. Lunch item
    if (foodData.lunch) {
        const lunchId = `food-d${dayData.day}-lunch`;
        const isChecked = completedFood[lunchId] ? "checked" : "";
        foodListItemsHTML += `
            <div class="meal-box ${foodData.lunch.mustTry ? 'must-try' : ''}">
                <div class="meal-label-row">
                    <span class="meal-label">Lunch</span>
                    ${foodData.lunch.mustTry ? '<span class="meal-badge"><i data-lucide="star"></i> Must Try</span>' : ''}
                </div>
                <div class="meal-name-row ${completedFood[lunchId] ? 'line-through' : ''}">
                    <div class="food-checkbox ${isChecked}" data-food-id="${lunchId}"></div>
                    <h5>${foodData.lunch.name}</h5>
                </div>
                <p class="meal-desc">${foodData.lunch.desc}</p>
            </div>
        `;
    }

    // 2. Dinner item
    if (foodData.dinner) {
        const dinnerId = `food-d${dayData.day}-dinner`;
        const isChecked = completedFood[dinnerId] ? "checked" : "";
        foodListItemsHTML += `
            <div class="meal-box ${foodData.dinner.mustTry ? 'must-try' : ''}">
                <div class="meal-label-row">
                    <span class="meal-label">Dinner</span>
                    ${foodData.dinner.mustTry ? '<span class="meal-badge"><i data-lucide="star"></i> Must Try</span>' : ''}
                </div>
                <div class="meal-name-row ${completedFood[dinnerId] ? 'line-through' : ''}">
                    <div class="food-checkbox ${isChecked}" data-food-id="${dinnerId}"></div>
                    <h5>${foodData.dinner.name}</h5>
                </div>
                <p class="meal-desc">${foodData.dinner.desc}</p>
            </div>
        `;
    }

    // 3. Snacks / Street food
    if (foodData.snacks && foodData.snacks.length > 0) {
        const snack = foodData.snacks[0]; // Take primary snack
        const snackId = `food-d${dayData.day}-snack-0`;
        const isChecked = completedFood[snackId] ? "checked" : "";
        foodListItemsHTML += `
            <div class="meal-box ${snack.mustTry ? 'must-try' : ''}">
                <div class="meal-label-row">
                    <span class="meal-label">Snacks & Treats</span>
                    ${snack.mustTry ? '<span class="meal-badge"><i data-lucide="star"></i> Must Try</span>' : ''}
                </div>
                <div class="meal-name-row ${completedFood[snackId] ? 'line-through' : ''}">
                    <div class="food-checkbox ${isChecked}" data-food-id="${snackId}"></div>
                    <h5>${snack.name}</h5>
                </div>
                <p class="meal-desc">${snack.desc}</p>
            </div>
        `;
    }

    let culinaryHTML = `
        <div class="culinary-card">
            <div class="culinary-header-row">
                <div class="culinary-title">
                    <h3><i data-lucide="utensils"></i> Day ${dayData.day} Culinary Guide & Must-Trys</h3>
                </div>
                <div class="food-progress-box">
                    <div class="food-progress-bar-outer">
                        <div class="food-progress-bar-inner" id="food-progress-bar-d${dayData.day}"></div>
                    </div>
                    <span class="food-progress-text" id="food-progress-text-d${dayData.day}">0% Satiated</span>
                </div>
            </div>
            <div class="food-meals-grid">
                ${foodListItemsHTML}
            </div>
        </div>
    `;

    // Mount entire compiled panel HTML
    panel.innerHTML = headerHTML + driveHotelHTML + tracksHTML + culinaryHTML;

    // Attach local events for track filters
    panel.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            activeTrack = e.target.getAttribute("data-track");
            renderActiveDayDetails();
            lucide.createIcons();
        });
    });

    // Attach food checkbox click listeners
    panel.querySelectorAll(".food-checkbox").forEach(box => {
        box.addEventListener("click", (e) => {
            const foodId = box.getAttribute("data-food-id");
            completedFood[foodId] = !completedFood[foodId];
            
            // Toggle visual classes
            box.classList.toggle("checked", completedFood[foodId]);
            box.parentElement.classList.toggle("line-through", completedFood[foodId]);
            
            saveFoodChecks();
            updateFoodProgress(dayData.day);
        });
    });

    updateFoodProgress(dayData.day);
}

function updateFoodProgress(dayNum) {
    const dayData = itineraryData.find(d => d.day === dayNum);
    if (!dayData) return;

    // Count possible food keys for this day
    const foodKeys = [];
    if (dayData.food.lunch) foodKeys.push(`food-d${dayNum}-lunch`);
    if (dayData.food.dinner) foodKeys.push(`food-d${dayNum}-dinner`);
    if (dayData.food.snacks && dayData.food.snacks.length > 0) foodKeys.push(`food-d${dayNum}-snack-0`);

    const checkedCount = foodKeys.filter(key => completedFood[key]).length;
    const pct = foodKeys.length > 0 ? Math.round((checkedCount / foodKeys.length) * 100) : 0;

    const bar = document.getElementById(`food-progress-bar-d${dayNum}`);
    const text = document.getElementById(`food-progress-text-d${dayNum}`);

    if (bar && text) {
        bar.style.width = `${pct}%`;
        text.innerText = `${pct}% Tried`;
    }
}

// --- CHECKLISTS TAB RENDERERS ---

function renderPrepChecklists() {
    renderSingleChecklist("list-drive-prep", drivingChecklist, "bg-gradient-emerald");
    renderSingleChecklist("list-wife-prep", wifePackingList, "bg-gradient-pink");
    renderSingleChecklist("list-kid-prep", kidTravelList, "bg-gradient-blue");
}

function renderSingleChecklist(elementId, itemsList, gradientClass) {
    const list = document.getElementById(elementId);
    list.innerHTML = "";

    itemsList.forEach(item => {
        const li = document.createElement("li");
        const isChecked = checkedChecklistItems[item.id] ? "checked" : "";
        li.className = `check-item ${isChecked}`;
        li.setAttribute("data-item-id", item.id);

        li.innerHTML = `
            <div class="checkbox-custom ${isChecked}"></div>
            <div class="check-item-text">
                <span class="check-title">${item.title}</span>
                <span class="check-desc">${item.desc}</span>
            </div>
        `;

        li.addEventListener("click", () => {
            checkedChecklistItems[item.id] = !checkedChecklistItems[item.id];
            
            li.classList.toggle("checked", checkedChecklistItems[item.id]);
            li.querySelector(".checkbox-custom").classList.toggle("checked", checkedChecklistItems[item.id]);
            
            saveChecklistItems();
        });

        list.appendChild(li);
    });
}

// --- ONSEN ETIQUETTE GUIDE RENDERING ---

function renderOnsenGuide() {
    const grid = document.getElementById("onsen-cards-grid");
    grid.innerHTML = "";

    onsenSteps.forEach(s => {
        const card = document.createElement("div");
        card.className = "onsen-flip-card";

        card.innerHTML = `
            <div class="onsen-flip-card-inner">
                <!-- Front of Card -->
                <div class="onsen-card-front">
                    <span class="onsen-step-badge">STEP ${s.step}</span>
                    <i data-lucide="${s.icon}"></i>
                    <h3>${s.title}</h3>
                    <span class="onsen-hint-tap">Hover to Reveal</span>
                </div>
                <!-- Back of Card -->
                <div class="onsen-card-back">
                    <i data-lucide="info"></i>
                    <h4>${s.title}</h4>
                    <p>${s.desc}</p>
                </div>
            </div>
        `;

        // Touch toggle support for mobile displays
        card.addEventListener("click", () => {
            card.classList.toggle("flipped");
        });

        grid.appendChild(card);
    });
}

// --- EXPENSE CONSOLE RENDERING ---

function renderExpenseConsole() {
    const tableBody = document.getElementById("expense-table-body");
    tableBody.innerHTML = "";

    // Build row definitions
    const rows = [
        { key: "flight", name: "🎫 Roundtrip Flight Airtickets", period: "Pre-departure flight cost", isHotel: false },
        { key: "hotel_omo1", name: "🏨 OMO Kansai Airport (Hoshino Resorts)", period: "Sept 4 – 5 (Day 1)", isHotel: true, hb: false, wm: true, tub: true, priceKey: "hotel_omo1" },
        { key: "hotel_lascala", name: "🏨 Lascala Wakayama Cozy Hotel", period: "Sept 5 – 6 (Day 2)", isHotel: true, hb: true, wm: true, tub: true, priceKey: "hotel_lascala" },
        { key: "hotel_yumotokan", name: "🏨 Ogoto Onsen Yumotokan Premium Ryokan", period: "Sept 6 – 7 (Day 3)", isHotel: true, hb: true, wm: true, tub: true, priceKey: "hotel_yumotokan" },
        { key: "hotel_kadensho", name: "🏨 Kyoto Umekoji Kadensho Ryokan", period: "Sept 7 – 8 (Day 4)", isHotel: true, hb: true, wm: true, tub: true, priceKey: "hotel_kadensho" },
        { key: "hotel_nagashima", name: "🏨 Hotel Nagashima Resort Complex", period: "Sept 8 – 9 (Day 5)", isHotel: true, hb: true, wm: true, tub: true, priceKey: "hotel_nagashima" },
        { key: "hotel_armeria", name: "🏨 Gero Onsen Hotel Kusakabe Armeria", period: "Sept 9 – 10 (Day 6)", isHotel: true, hb: true, wm: true, tub: true, priceKey: "hotel_armeria" },
        { key: "hotel_arima", name: "🏨 Suggested: Arima Onsen Hyoe Koyokaku", period: "Sept 10 – 11 (Day 7) - Gap Stopover", isHotel: true, hb: true, wm: true, tub: true, priceKey: "hotel_arima" },
        { key: "hotel_omo2", name: "🏨 OMO Kansai Airport (Hoshino Resorts)", period: "Sept 11 – 12 (Day 8)", isHotel: true, hb: true, wm: true, tub: true, priceKey: "hotel_omo2" },
        { key: "transit", name: "🚗 Roadtrip Transportation (Car Rental, Fuel, Tolls)", period: "Sept 4 – 12 (Entire Trip)", isHotel: false }
    ];

    rows.forEach(r => {
        const tr = document.createElement("tr");

        let amenitiesHTML = `<td>-</td><td>-</td><td>-</td>`;
        if (r.isHotel) {
            const checkHB = r.hb ? '<i data-lucide="check" class="icon-badge active"></i>' : '<i data-lucide="minus" class="icon-badge"></i>';
            const checkWM = r.wm ? '<i data-lucide="check" class="icon-badge active"></i>' : '<i data-lucide="minus" class="icon-badge"></i>';
            const checkTub = r.tub ? '<i data-lucide="check" class="icon-badge active"></i>' : '<i data-lucide="minus" class="icon-badge"></i>';
            amenitiesHTML = `
                <td>${checkHB}</td>
                <td>${checkWM}</td>
                <td>${checkTub}</td>
            `;
        }

        const rawCost = activeBudget[r.key];
        const costVal = activeCurrency === "SGD" ? rawCost * usdToSgdRate : rawCost;
        const currencySymbol = activeCurrency === "SGD" ? "S$" : "$";

        tr.innerHTML = `
            <td style="font-weight: 500; color: #ffffff;">${r.name}</td>
            <td style="color: var(--text-secondary);">${r.period}</td>
            ${amenitiesHTML}
            <td class="text-right" style="white-space: nowrap;">
                <span style="color: var(--text-secondary); margin-right: 4px; font-size: 11px; font-weight: 600;">${currencySymbol}</span>
                <input type="number" step="0.01" class="cost-input" data-budget-key="${r.key}" value="${costVal.toFixed(2)}">
            </td>
        `;

        // Listen for inline input edits
        tr.querySelector("input.cost-input").addEventListener("change", (e) => {
            const val = parseFloat(e.target.value) || 0;
            if (activeCurrency === "SGD") {
                activeBudget[r.key] = val / usdToSgdRate;
            } else {
                activeBudget[r.key] = val;
            }
            saveBudgetState();
            recalculateTotalBudgetDisplay();
        });

        tableBody.appendChild(tr);
    });

    recalculateTotalBudgetDisplay();
    lucide.createIcons();
}

function recalculateTotalBudgetDisplay() {
    let total = 0;
    Object.keys(activeBudget).forEach(key => {
        total += activeBudget[key];
    });

    const originalTotal = 4696.99; // Total from spreadsheet in USD

    // Update display sums
    document.getElementById("total-calc-display").innerText = formatCurrency(total);
    document.getElementById("active-val-display").innerText = formatCurrency(total);
    document.getElementById("total-calc-label").innerText = `Total Cost (${activeCurrency})`;
    document.getElementById("original-val-display").innerText = formatCurrency(originalTotal);

    // Update table price column header
    const priceHeader = document.getElementById("price-column-header");
    if (priceHeader) {
        priceHeader.innerText = `Price (${activeCurrency})`;
    }

    // Handle progress circle gauge offset (max circle circum is 427)
    const pct = Math.min((total / originalTotal), 1.5); // Caps offset math safety
    const circleBar = document.getElementById("expense-progress-bar");
    const circum = 427;
    const offset = circum - (pct * circum);
    
    if (circleBar) {
        circleBar.style.strokeDashoffset = Math.max(0, offset);
    }

    // Handle comparison statuses
    const badge = document.getElementById("budget-status-badge");
    if (badge) {
        if (total <= originalTotal) {
            badge.innerText = "Within Original";
            badge.className = "status-badge budget-ok";
        } else {
            const diff = total - originalTotal;
            badge.innerText = `+${formatCurrency(diff)} Over Original`;
            badge.className = "status-badge budget-over";
        }
    }

    // Dynamic Distribution percentages
    const flightPct = total > 0 ? Math.round((activeBudget.flight / total) * 100) : 0;
    const transitPct = total > 0 ? Math.round((activeBudget.transit / total) * 100) : 0;
    
    let hotelSum = 0;
    Object.keys(activeBudget).forEach(key => {
        if (key.startsWith("hotel_")) hotelSum += activeBudget[key];
    });
    const hotelPct = total > 0 ? Math.round((hotelSum / total) * 100) : 0;

    document.getElementById("dist-flight-pct").innerText = `${flightPct}%`;
    document.getElementById("dist-flight-val").innerText = formatCurrency(activeBudget.flight);
    
    document.getElementById("dist-hotel-pct").innerText = `${hotelPct}%`;
    document.getElementById("dist-hotel-val").innerText = formatCurrency(hotelSum);
    
    document.getElementById("dist-transit-pct").innerText = `${transitPct}%`;
    document.getElementById("dist-transit-val").innerText = formatCurrency(activeBudget.transit);
}

// --- 6. EVENT BINDINGS FOR APP NAVIGATION ---

document.addEventListener("DOMContentLoaded", () => {
    // 1. Init states
    initBudgetState();
    initChecklistState();

    // Setup Currency Toggle switch handlers
    const toggleContainer = document.getElementById("currency-toggle");
    if (toggleContainer) {
        toggleContainer.querySelectorAll(".currency-toggle-btn").forEach(btn => {
            // Set initial active class state based on activeCurrency
            if (btn.getAttribute("data-curr") === activeCurrency) {
                btn.classList.add("active");
            } else {
                btn.classList.remove("active");
            }

            btn.addEventListener("click", () => {
                activeCurrency = btn.getAttribute("data-curr");
                localStorage.setItem("kizuna_currency", activeCurrency);

                // Update visual active classes
                toggleContainer.querySelectorAll(".currency-toggle-btn").forEach(b => {
                    b.classList.toggle("active", b === btn);
                });

                // Re-render everything dynamically
                renderActiveDayDetails();
                renderExpenseConsole();
                recalculateTotalBudgetDisplay();
                lucide.createIcons();
            });
        });
    }

    // 2. Setup menu/tabs navigations
    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            selectTab(btn.getAttribute("data-tab"));
        });
    });

    // Reset button inside Expense console
    const resetBtn = document.getElementById("reset-budget-btn");
    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            resetBudgetToSpreadsheet();
            renderExpenseConsole();
        });
    }

    // Initial render
    selectTab("itinerary");
});
