import type { Faq } from "@/data/services";

// clip: optional short muted loop shown in place of the still (still is the poster)
export type Photo = { src: string; alt: string; clip?: string };

export type ServiceContent = {
  photo: Photo;
  photos: [Photo, Photo];
  answerQ: string;
  answer: string;
  sections: { h2: string; body: string[] }[];
  moreFaqs: Faq[];
  related: [string, string, string];
};

// Shared job photos (all real Southern Peach jobs)
const P = {
  junkPile: { src: "/work/svc-junk-removal.jpg", alt: "Mattress, boxes and household junk piled in a carport, ready for a Southern Peach junk removal pickup", clip: "/clips/junk-pile.mp4" },
  trailerDriveway: { src: "/work/svc-dumpster-rental.jpg", alt: "Southern Peach pickup truck towing a black dump trailer into a residential driveway", clip: "/clips/truck-trailer.mp4" },
  floorTearout: { src: "/work/svc-light-demolition.jpg", alt: "Southern Peach crew member pulling up old flooring during an interior tear-out", clip: "/clips/floor-tearout.mp4" },
  furniturePile: { src: "/work/job-furniture-pile.jpg", alt: "Old furniture, chairs, boards and household items gathered under a carport for removal", clip: "/clips/junk-pile.mp4" },
  cabinetsPile: { src: "/work/job-cabinets-pile.jpg", alt: "Old kitchen cabinets and household junk staged for haul-off", clip: "/clips/cabinets-pile.mp4" },
  truckHouse: { src: "/work/job-cumming-truck.jpg", alt: "Southern Peach truck with a loaded trailer parked at a home in Cumming, Georgia", clip: "/clips/truck-home.mp4" },
  excavator: { src: "/work/job-excavator-loading.jpg", alt: "Excavator loading debris into a Southern Peach dump trailer on an Atlanta job site", clip: "/clips/excavator.mp4" },
  debrisPile: { src: "/work/debris-pile.jpg", alt: "Pile of brick, lumber and construction debris next to a house before removal" },
  deckTearout: { src: "/work/deck-tearout.jpg", alt: "Backyard deck boards being torn out during a light demolition job" },
  deckJoists: { src: "/work/deck-joists.jpg", alt: "Deck stripped down to the frame and joists during demolition" },
  deckHauled: { src: "/work/deck-hauled.jpg", alt: "Backyard cleared after a deck demolition, with the loaded dump trailer behind it" },
  deckBefore: { src: "/work/deck-before-wide.jpg", alt: "Old wooden backyard deck before demolition and removal" },
  deckCleared: { src: "/work/deck-cleared.jpg", alt: "Backyard left clean and level after the old deck was removed" },
  patioCleared: { src: "/work/patio-cleared.jpg", alt: "Back patio cleared and swept after a junk removal job" },
  crewTruck: { src: "/work/crew-truck-atlanta.jpg", alt: "Southern Peach truck and dump trailer on a job site in Atlanta, Georgia" },
} satisfies Record<string, Photo>;

export const serviceContent: Record<string, ServiceContent> = {
  "junk-removal": {
    photo: P.truckHouse,
    photos: [P.junkPile, P.furniturePile],
    answerQ: "How Does Junk Removal Work In Metro Atlanta?",
    answer:
      "Send a few photos or call (470) 760-5249 and we quote you up front based on how much space your items take in the truck. Our crew shows up in the window we set, carries everything out from wherever it sits, loads it, and sweeps up. Same-day and next-day pickup is available across Metro Atlanta.",
    sections: [
      {
        h2: "How Much Does Junk Removal Cost In Atlanta?",
        body: [
          "Junk removal is priced by volume, meaning how much of the truck your items fill. A single recliner costs less than a full garage, and a full garage costs less than a whole house. There are no hourly meters running and no surprise fees for stairs or a long carry.",
          "The fastest way to a price is to text us photos of what has to go. We look at the volume, ask about anything heavy like concrete or a piano, and send back a firm quote. The number we give you is the number you pay when the truck is loaded.",
        ],
      },
      {
        h2: "What Happens To Your Junk After We Haul It?",
        body: [
          "We sort every load before anything heads to the landfill. Furniture and household goods that still have life in them go to donation. Metal, appliances, cardboard and electronics go to recyclers. Only what cannot be reused or recycled ends up as trash.",
          "That sorting is part of the price, not an upcharge, and it is a big reason homeowners and property managers across Metro Atlanta keep calling us back.",
        ],
      },
      {
        h2: "When Should You Book A Junk Removal Crew?",
        body: [
          "Book us when the job is bigger than your car, heavier than you want to carry, or on a deadline. Common calls are move-outs, new furniture deliveries, renovations, estate sales, rental turnovers and garages that have not seen a car in years.",
          "If you can load it yourself over a week or two, a dumpster rental may save you money. If you want it gone today without lifting anything, full-service junk removal is the right call.",
        ],
      },
    ],
    moreFaqs: [
      { q: "Do you offer same-day junk removal?", a: "Yes. Same-day and next-day pickup is available across Metro Atlanta. Call in the morning and most jobs are hauled the same afternoon." },
      { q: "Are you licensed and insured?", a: "Yes. Southern Peach is licensed and fully insured, so your home, driveway and property are covered on every job." },
      { q: "Do I need to be home for the pickup?", a: "Not always. If the items are outside or we have access, we can complete the job and send you photos when it is done." },
    ],
    related: ["furniture-removal", "garage-cleanouts", "estate-cleanouts"],
  },

  "dumpster-rental": {
    photo: P.trailerDriveway,
    photos: [P.excavator, P.truckHouse],
    answerQ: "How Does Dumpster Rental Work With Southern Peach?",
    answer:
      "We drop a dump trailer in your driveway, you fill it on your own schedule, and we haul it away and dispose of the load when you are done. Rental windows are flexible, there are no permits to chase for driveway placement, and you get one flat price up front.",
    sections: [
      {
        h2: "Why A Dump Trailer Instead Of A Roll-Off Dumpster?",
        body: [
          "A dump trailer does the same job as a roll-off dumpster with fewer headaches. It sits on its own wheels, so it is easier on your driveway, and the low sides and rear gate make it easier to walk debris in and load heavy items.",
          "When the job is done, we hitch it up and drive away. There is no waiting on a roll-off truck and no dumpster pad sitting in your driveway for weeks.",
        ],
      },
      {
        h2: "What Projects Is Dumpster Rental Best For?",
        body: [
          "Dumpster rental fits projects that take more than a day and produce a steady stream of debris. Kitchen and bathroom remodels, roofing, flooring swaps, garage and basement cleanouts, landscaping and move-outs are all great fits.",
          "Contractors use our trailers on active job sites, and homeowners use them for weekend projects they want to work through at their own pace.",
        ],
      },
      {
        h2: "How Much Does Dumpster Rental Cost In Metro Atlanta?",
        body: [
          "Dumpster rental is a flat price that includes drop-off, pickup and disposal. The price depends on how long you need the trailer and what is going in it, since heavy material like concrete, brick and dirt is priced differently from household debris.",
          "Tell us what the project is and how long it will run, and we will quote it before the trailer ever leaves the lot.",
        ],
      },
    ],
    moreFaqs: [
      { q: "Do I need a permit for a dump trailer?", a: "Not for driveway placement on private property. If it has to sit on a public street, check with your city first and we will help you plan around it." },
      { q: "Will the trailer damage my driveway?", a: "A dump trailer sits on its own tires, which spreads the weight and is much easier on driveways than a steel roll-off dumpster dropped on the surface." },
      { q: "Can you load it for me instead?", a: "Yes. If you would rather not lift anything, book full-service junk removal and our crew loads and hauls it for you." },
    ],
    related: ["construction-debris-removal", "garage-cleanouts", "light-demolition"],
  },

  "light-demolition": {
    photo: P.deckTearout,
    photos: [P.floorTearout, P.deckJoists],
    answerQ: "What Counts As Light Demolition?",
    answer:
      "Light demolition is the non-structural teardown of things like sheds, decks, fences, playsets, hot tubs and above-ground pools, plus interior tear-outs of flooring, cabinets and drywall. Southern Peach takes it down and hauls every piece away in the same visit, quoted as one price.",
    sections: [
      {
        h2: "What Light Demolition Jobs Do We Handle?",
        body: [
          "Outdoor jobs include sheds and small outbuildings, wood decks and stairs, fences and railings, playsets, swing sets, hot tubs and above-ground pools. Indoor jobs include carpet and flooring tear-outs, old cabinets and countertops, non-load-bearing drywall and fixture removal ahead of a remodel.",
          "We do not do structural demolition. If a wall is load-bearing or a whole building has to come down, you need a licensed structural demolition contractor, and we will tell you so up front.",
        ],
      },
      {
        h2: "Why Combine Demolition And Hauling?",
        body: [
          "Most demolition quotes stop at knocking it down, leaving you with a pile and a second bill for debris removal. We bring the trailer with us, so the teardown, the loading and the haul-off happen in one trip.",
          "One crew and one price means fewer scheduling headaches and a clean site when we leave, ready for your new deck, patio or remodel.",
        ],
      },
      {
        h2: "How Long Does A Deck Or Shed Teardown Take?",
        body: [
          "Most decks, sheds, fences and playsets are torn down and hauled in a single day. Larger decks with multiple levels or a lot of concrete footings can run longer, and we will give you a timeline with your quote.",
          "Send photos and rough measurements and we can usually price the job without a site visit.",
        ],
      },
    ],
    moreFaqs: [
      { q: "Do you remove concrete footings?", a: "Ask us when you book. We can remove many deck and fence footings, and heavy material like concrete is priced separately from wood debris." },
      { q: "Can you demo a kitchen before my remodel?", a: "Yes. We pull out old cabinets, countertops and flooring and haul it all away so your contractor starts with a clean space." },
      { q: "Do I need a permit for light demolition?", a: "Small teardowns like decks, sheds and fences usually do not, but rules vary by city. Check with your local building department if you are unsure." },
    ],
    related: ["hot-tub-removal", "construction-debris-removal", "dumpster-rental"],
  },

  "furniture-removal": {
    photo: P.furniturePile,
    photos: [P.junkPile, P.cabinetsPile],
    answerQ: "How Do I Get Rid Of Old Furniture In Atlanta?",
    answer:
      "Book a furniture pickup with Southern Peach and our crew carries it out from any room, down any stairs, and hauls it away the same day or next day. Usable pieces go to donation and the rest is recycled where possible. You get a price up front based on how much space it takes in the truck.",
    sections: [
      {
        h2: "What Furniture Do We Pick Up?",
        body: [
          "Couches, sectionals, sleeper sofas, recliners, dressers, armoires, dining tables, chairs, bed frames, bookshelves, entertainment centers, desks, filing cabinets and office cubicles. If it is furniture, we can haul it.",
          "We handle the awkward stuff too, like sectionals that will not fit through the door they came in, sleeper sofas on the third floor and heavy solid wood pieces.",
        ],
      },
      {
        h2: "Do You Donate Old Furniture?",
        body: [
          "Yes, whenever a piece is still in usable shape. Donation keeps good furniture in homes instead of the landfill. Pieces that are broken, stained or damaged go to recycling or disposal.",
          "If you have a specific charity in mind, tell us when you book and we will do our best to route usable items there.",
        ],
      },
      {
        h2: "Single Item Or Whole House?",
        body: [
          "Both. A single couch pickup is one of our most common calls, and so is clearing every room of a house before a sale. Pricing scales with volume, so you only pay for the space you use.",
          "Getting new furniture delivered? Book us for the same day and the old set is gone before the new one arrives.",
        ],
      },
    ],
    moreFaqs: [
      { q: "How much does couch removal cost?", a: "A single couch is one of our smaller jobs and is priced by the space it takes in the truck. Send a photo for an exact quote." },
      { q: "Can you take office furniture?", a: "Yes. Desks, chairs, cubicles and filing cabinets from offices of any size, one-time or as part of a move." },
      { q: "Do I need to disassemble anything?", a: "No. Our crew handles disassembly when a piece will not fit through a doorway in one piece." },
    ],
    related: ["junk-removal", "mattress-removal", "estate-cleanouts"],
  },

  "appliance-removal": {
    photo: P.trailerDriveway,
    photos: [P.truckHouse, P.junkPile],
    answerQ: "How Do I Get Rid Of An Old Appliance In Atlanta?",
    answer:
      "Call or text Southern Peach and we will haul your old refrigerator, washer, dryer, stove, dishwasher or water heater out of the house the same day or next day. We do the lifting and stairs, and metal and parts are recycled wherever possible. You get a firm price before we load anything.",
    sections: [
      {
        h2: "Which Appliances Do We Remove?",
        body: [
          "Refrigerators, freezers, washers, dryers, stoves, ovens, ranges, dishwashers, microwaves, water heaters, window AC units and dehumidifiers. We also take old HVAC units after your technician has handled any refrigerant.",
          "Basement freezers, second-floor washers and garage fridges are all normal for us, because getting heavy appliances out of tight spots is the hard part of the job.",
        ],
      },
      {
        h2: "Are Old Appliances Recycled?",
        body: [
          "Yes. Appliances are mostly steel, copper and other recyclable material, so we route them to recyclers instead of the landfill. Units that contain refrigerant, like refrigerators and freezers, are handled responsibly.",
          "Recycling is part of the service, not an extra fee.",
        ],
      },
      {
        h2: "How Should You Prepare An Appliance For Pickup?",
        body: [
          "If you can, unplug it, shut off the water to washers and ice makers, and empty the fridge or freezer. Gas appliances should be disconnected and capped by a qualified technician before pickup.",
          "If something is still hooked up, tell us when you book and we will plan around it.",
        ],
      },
    ],
    moreFaqs: [
      { q: "Can you take just one appliance?", a: "Yes. Single-appliance pickups are welcome and priced by the space they take in the truck." },
      { q: "Do you take water heaters?", a: "Yes. Drain it if you can and make sure the gas or power is disconnected, and we will haul it away." },
      { q: "Can you pick up the same day?", a: "Same-day and next-day appliance pickup is available across Metro Atlanta." },
    ],
    related: ["junk-removal", "garage-cleanouts", "e-waste-removal"],
  },

  "mattress-removal": {
    photo: P.cabinetsPile,
    photos: [P.junkPile, P.furniturePile],
    answerQ: "How Do I Get Rid Of A Mattress In Atlanta?",
    answer:
      "Southern Peach picks up old mattresses and box springs from inside your home, any size and any floor, with same-day and next-day pickup across Metro Atlanta. We recycle mattresses wherever recycling is available. Send a photo for an upfront price.",
    sections: [
      {
        h2: "Why Not Just Put A Mattress On The Curb?",
        body: [
          "Many cities and HOAs limit or refuse bulky curbside pickup, and a mattress left on the curb in the rain quickly becomes a soggy, heavy problem. Most mattresses also do not fit in a car.",
          "A scheduled pickup means it leaves your house once, on time, without sitting outside for days.",
        ],
      },
      {
        h2: "Can Mattresses Be Recycled?",
        body: [
          "Yes. The steel springs, foam and fabric in a mattress can be separated and reused. We route mattresses to recycling wherever the option exists, which keeps a very bulky item out of the landfill.",
        ],
      },
      {
        h2: "What Else Can We Take With The Mattress?",
        body: [
          "Box springs, foundations, bed frames, headboards and footboards come along at no extra trip. Clearing a whole bedroom or several beds at once is common for move-outs, rentals and estate cleanouts.",
        ],
      },
    ],
    moreFaqs: [
      { q: "Do you take mattresses from upstairs?", a: "Yes. Our crew carries it out from any room on any floor." },
      { q: "Can you take a mattress with bed bugs?", a: "Tell us before the pickup. Infested mattresses need to be wrapped and handled differently, and we will let you know what we can do." },
      { q: "Do you take box springs and frames?", a: "Yes. Box springs, foundations, frames and headboards can all go in the same pickup." },
      { q: "How fast can you pick up a mattress?", a: "Same-day and next-day pickup is available across Metro Atlanta." },
    ],
    related: ["furniture-removal", "junk-removal", "estate-cleanouts"],
  },

  "estate-cleanouts": {
    photo: P.patioCleared,
    photos: [P.cabinetsPile, P.furniturePile],
    answerQ: "What Is An Estate Cleanout?",
    answer:
      "An estate cleanout is the full clearing of a home after a death, a move to assisted living or a sale. Southern Peach removes furniture, belongings, appliances and debris from attic to basement, sorts for donation and recycling, and leaves the home broom-clean. We coordinate with family, realtors and executors to meet your timeline.",
    sections: [
      {
        h2: "How Does An Estate Cleanout Work?",
        body: [
          "First, the family removes anything they want to keep, sell or hand down. Then send photos or walk us through the home so we can quote the job. On cleanout day, our crew works room by room, setting aside anything you flag and clearing the rest.",
          "We sort as we go, routing usable furniture and household goods to donation and metal, electronics and appliances to recycling. When we leave, the home is empty and broom-clean.",
        ],
      },
      {
        h2: "Working With Realtors, Executors And Families",
        body: [
          "Estate cleanouts usually run on a deadline, like a listing date, a closing or the end of a lease. We work with realtors, attorneys, executors and property managers to schedule around it, and we keep everyone updated during the job.",
          "If family members live out of state, we can complete the cleanout without anyone on site and send photos when it is finished.",
        ],
      },
      {
        h2: "How Much Does An Estate Cleanout Cost?",
        body: [
          "Estate cleanouts are priced by the total volume removed, the same way as our other junk removal. A small condo costs less than a four-bedroom home with a full basement and garage.",
          "We give you a firm quote before the work starts, so the family knows the cost up front.",
        ],
      },
    ],
    moreFaqs: [
      { q: "Can you work around an estate sale?", a: "Yes. Many families run an estate sale first and have us clear everything that is left afterward." },
      { q: "Do you need someone on site?", a: "Not necessarily. We can work with a lockbox or a realtor and send photos when the home is clear." },
      { q: "Will you watch for important papers or valuables?", a: "Yes. Tell us what to look for, like documents, photos or jewelry, and we will set aside anything we find." },
    ],
    related: ["junk-removal", "furniture-removal", "eviction-foreclosure-cleanouts"],
  },

  "eviction-foreclosure-cleanouts": {
    photo: P.cabinetsPile,
    photos: [P.furniturePile, P.truckHouse],
    answerQ: "Who Handles Eviction And Foreclosure Cleanouts In Atlanta?",
    answer:
      "Southern Peach clears evicted and foreclosed properties across Metro Atlanta for property managers, landlords, banks and investors. We remove everything left behind, including furniture, trash, appliances and debris, and leave the unit broom-clean and ready to re-list, often on short notice.",
    sections: [
      {
        h2: "What Is Included In A Trash-Out?",
        body: [
          "A trash-out removes everything left in the property: furniture, clothing, food, bagged trash, appliances, yard debris and anything in the garage, attic or shed. We sweep out when we finish so your cleaning crew or contractor can start right away.",
          "We document the property with photos before and after, which is useful for your records.",
        ],
      },
      {
        h2: "Fast Turnovers For Property Managers",
        body: [
          "A vacant unit costs you money every day. We prioritize turnovers and can often be on site the same day or next day. Property managers with several doors can set up recurring service so you are not re-booking every time.",
        ],
      },
      {
        h2: "Following The Legal Process",
        body: [
          "Make sure the eviction or foreclosure process is complete and you have the legal right to remove belongings before we clear a property. Once you give the go-ahead, we handle the rest.",
        ],
      },
    ],
    moreFaqs: [
      { q: "Do you send before and after photos?", a: "Yes. We photograph the property before and after the cleanout for your records." },
      { q: "Can you work with a lockbox?", a: "Yes. Most turnovers happen without anyone on site. We just need access details." },
      { q: "Do you handle bank-owned properties?", a: "Yes. We work with banks, asset managers and investors on foreclosure cleanouts across Metro Atlanta." },
      { q: "Can you also do yard cleanup?", a: "Yes. Yard debris, old tires and items left outside can be included in the same cleanout." },
    ],
    related: ["estate-cleanouts", "junk-removal", "appliance-removal"],
  },

  "garage-cleanouts": {
    photo: P.junkPile,
    photos: [P.cabinetsPile, P.furniturePile],
    answerQ: "How Long Does A Garage Cleanout Take?",
    answer:
      "Most garage cleanouts are done in a single visit of a few hours. You point out what stays, and the Southern Peach crew sorts, loads and hauls everything else, then sweeps the floor. Usable items are donated and metal and electronics are recycled. Pricing is based on how much space it takes in the truck.",
    sections: [
      {
        h2: "What Comes Out Of A Typical Garage?",
        body: [
          "Old furniture, boxes from the last move, broken tools, lawn mowers, bikes, toys, sports gear, exercise equipment, shelving and the second fridge that stopped working years ago.",
          "We cannot take hazardous liquids like paint, gasoline, motor oil or pool chemicals, so set those aside for your county's hazardous waste drop-off.",
        ],
      },
      {
        h2: "Sort First Or Let Us Do It?",
        body: [
          "Either works. Some people mark what stays with tape or move it to one side. Others walk the crew through and point as we go. We clear around what you keep, so you never lose anything you meant to hold on to.",
        ],
      },
      {
        h2: "Attics, Basements And Sheds Too",
        body: [
          "The same crew can clear the attic, basement, crawlspace or backyard shed in the same visit, which saves you a second trip and a second booking.",
        ],
      },
    ],
    moreFaqs: [
      { q: "Do you sweep the garage after?", a: "Yes. We sweep up when we finish so you can park in it that night." },
      { q: "Can you take old lawn mowers?", a: "Yes, once the gas and oil have been drained." },
      { q: "Can you clear the attic in the same trip?", a: "Yes. Attics, basements and sheds can all be added to the same visit." },
      { q: "Do you take old exercise equipment?", a: "Yes. Treadmills, ellipticals, weight benches and home gyms are common pickups for us." },
    ],
    related: ["junk-removal", "furniture-removal", "appliance-removal"],
  },

  "construction-debris-removal": {
    photo: P.debrisPile,
    photos: [P.floorTearout, P.excavator],
    answerQ: "How Do I Get Rid Of Construction Debris In Atlanta?",
    answer:
      "Southern Peach removes construction and renovation debris across Metro Atlanta in two ways: our crew loads and hauls it for you, or we drop a dump trailer you fill at your own pace. Drywall, lumber, flooring, tile, cabinets, fixtures and packaging are all accepted, and we quote before we load.",
    sections: [
      {
        h2: "Full-Service Haul Or Dump Trailer?",
        body: [
          "Full-service hauling fits a finished project with a pile that needs to disappear today. Our crew loads everything and leaves the area swept.",
          "A dump trailer fits active projects that produce debris over several days. It sits on site, your crew fills it as they work, and we swap or haul it when it is full.",
        ],
      },
      {
        h2: "Debris Removal For Contractors",
        body: [
          "We work with remodelers, roofers, flooring installers, handymen and builders across Metro Atlanta. One-time cleanups and recurring pickups are both available, scheduled around your build so your crew is never waiting on a dumpster.",
        ],
      },
      {
        h2: "Heavy Material Like Concrete, Brick And Dirt",
        body: [
          "Heavy material is priced differently than general debris because of weight. Tell us about concrete, brick, block, stone, tile or dirt when you book and we will quote it correctly the first time.",
        ],
      },
    ],
    moreFaqs: [
      { q: "Do you take roofing shingles?", a: "Ask us when you book. Shingles are heavy, so we will quote them based on the size of the roof." },
      { q: "Can you clean up after my contractor?", a: "Yes. Homeowners often book us for the final cleanup once a remodel wraps up." },
      { q: "Do you offer recurring pickups?", a: "Yes. Active job sites can schedule regular pickups so debris never piles up." },
      { q: "Is the site swept when you leave?", a: "Yes. Leaving the area clean and safe is part of every haul." },
    ],
    related: ["dumpster-rental", "light-demolition", "yard-storm-debris-removal"],
  },

  "yard-storm-debris-removal": {
    photo: P.deckHauled,
    photos: [P.deckBefore, P.deckCleared],
    answerQ: "Who Removes Storm Debris And Yard Waste In Atlanta?",
    answer:
      "Southern Peach hauls fallen limbs, brush, leaves, old fencing and storm debris from yards across Metro Atlanta, with fast response after storms. We load it all, rake up the small stuff, and leave your yard clean. Cut trees are welcome, though standing trees need a licensed tree service first.",
    sections: [
      {
        h2: "Storm Cleanup Across Metro Atlanta",
        body: [
          "Georgia storms bring down limbs, scatter branches and flatten fences. After a storm, we prioritize cleanup calls and move as fast as conditions allow, hauling it straight from your yard so you are not dragging it to the curb and waiting weeks for city pickup.",
        ],
      },
      {
        h2: "Yard Projects And Landscaping Waste",
        body: [
          "Not every pile comes from a storm. We haul brush from overgrown lots, debris from landscaping projects, old railroad ties, pavers, fencing and garden structures. If you are doing the work yourself, a dump trailer rental is a smart way to keep the yard clear as you go.",
        ],
      },
      {
        h2: "Trees, Stumps And What We Leave To The Pros",
        body: [
          "We haul cut limbs, trunks and brush. Felling standing trees, especially near houses or power lines, needs a licensed tree service. Once the tree is on the ground, we can handle the debris.",
        ],
      },
    ],
    moreFaqs: [
      { q: "Do you take bagged leaves?", a: "Yes. Bagged leaves, grass clippings and loose yard waste can all go." },
      { q: "Can you remove an old fence?", a: "Yes. Fence removal is part of our light demolition service, and we haul the boards and posts away." },
      { q: "Do you remove stumps?", a: "We haul stumps that are already out of the ground. Grinding needs a stump grinding service." },
      { q: "How fast can you come after a storm?", a: "We move storm cleanup to the front of the line and get there as fast as conditions and volume allow." },
    ],
    related: ["light-demolition", "dumpster-rental", "construction-debris-removal"],
  },

  "hot-tub-removal": {
    photo: P.deckCleared,
    photos: [P.deckTearout, P.deckHauled],
    answerQ: "How Do You Remove An Old Hot Tub?",
    answer:
      "Southern Peach drains what is left, cuts the hot tub into manageable pieces, carries it off the deck or patio and hauls everything away in one visit. You just need the power shut off at the breaker, and a hardwired tub should be disconnected by an electrician first. You get one price up front.",
    sections: [
      {
        h2: "Why Hot Tubs Are Hard To Remove",
        body: [
          "A typical hot tub weighs several hundred pounds empty, holds water in the foam even after draining, and usually sits behind a fence or on a raised deck. They rarely fit through a gate in one piece.",
          "We cut the shell and cabinet down on site, which makes it possible to carry out of tight backyards without damaging the deck, fence or lawn.",
        ],
      },
      {
        h2: "What You Need To Do Before We Arrive",
        body: [
          "Shut off power to the tub at the breaker. If it is hardwired, have an electrician disconnect it. Drain the water if you can, and let us know if the tub is on a deck, patio, or sunk into the ground.",
        ],
      },
      {
        h2: "Hot Tubs, Swim Spas And Above-Ground Pools",
        body: [
          "The same crew removes swim spas, saunas and above-ground pools, plus the old deck or patio around them if you are redoing the space. That is all part of our light demolition service.",
        ],
      },
    ],
    moreFaqs: [
      { q: "How much does hot tub removal cost?", a: "Price depends on the size of the tub and how hard it is to reach. Send photos of the tub and the path out and we will quote it." },
      { q: "Do you remove the steps and cover too?", a: "Yes. Steps, covers, lifters and surrounding debris go in the same haul." },
      { q: "Can you remove the deck under the hot tub?", a: "Yes. Deck removal is part of our light demolition service and can be done in the same visit." },
      { q: "Will you damage my yard?", a: "We cut the tub down so it can be carried out in pieces, which protects your deck, fence and lawn." },
    ],
    related: ["light-demolition", "junk-removal", "yard-storm-debris-removal"],
  },

  "e-waste-removal": {
    photo: P.crewTruck,
    photos: [P.trailerDriveway, P.junkPile],
    answerQ: "How Do I Get Rid Of Old Electronics In Atlanta?",
    answer:
      "Southern Peach picks up old TVs, monitors, computers, printers and office electronics from homes and businesses across Metro Atlanta and routes them to responsible recycling instead of the trash. Wipe or remove hard drives before pickup, then send a photo for an upfront price.",
    sections: [
      {
        h2: "Why E-Waste Should Not Go In The Trash",
        body: [
          "Electronics contain metals and components that can be recovered and materials that do not belong in a landfill. Recycling keeps them out of the trash and puts the valuable parts back to use.",
        ],
      },
      {
        h2: "Protecting Your Data",
        body: [
          "We route devices to responsible recyclers, but you are the best judge of what is on your drives. Wipe computers and phones, or pull the hard drives, before pickup if they hold anything sensitive.",
        ],
      },
      {
        h2: "Office And Business E-Waste Cleanouts",
        body: [
          "Upgrades leave closets full of old monitors, towers, printers, servers and cables. We clear business electronics in one trip, on a schedule that works around your office hours, and can combine it with furniture removal for a full office cleanout.",
        ],
      },
    ],
    moreFaqs: [
      { q: "Do you take old tube TVs?", a: "Yes. Old CRT and tube TVs are heavy, and we will carry them out for you." },
      { q: "Can you take printers and copiers?", a: "Yes. Home printers and office copiers can both be picked up." },
      { q: "Do you take batteries?", a: "Ask us before pickup. Some batteries need special handling and we will let you know." },
      { q: "Can you pick up from an office?", a: "Yes. Business pickups are scheduled around your hours." },
    ],
    related: ["appliance-removal", "junk-removal", "furniture-removal"],
  },
};
