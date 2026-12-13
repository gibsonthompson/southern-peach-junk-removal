import type { Faq } from "@/data/services";

export type LocationContent = {
  jobs: [string, string];
  faqs: [Faq, Faq];
};

// Unique, locally written copy for every service-area page.
export const locationContent: Record<string, LocationContent> = {
  alpharetta: {
    jobs: [
      "A lot of our Alpharetta work comes from busy households and offices. Families in the subdivisions off Old Milton Parkway and Windward clear out bonus rooms and three-car garages, and businesses along the GA 400 corridor call us for office furniture and e-waste when a lease ends or a team relocates.",
      "Many Alpharetta neighborhoods have HOA rules about what can sit at the curb and for how long. Because our crew carries everything out of the house and loads it straight into the truck, nothing sits in the driveway or on the street waiting for pickup.",
    ],
    faqs: [
      { q: "Can you remove office furniture in Alpharetta?", a: "Yes. We clear desks, chairs, cubicles, filing cabinets and electronics from offices along the GA 400 corridor, Windward and Avalon, scheduled around your business hours." },
      { q: "Will a dump trailer break my Alpharetta HOA rules?", a: "Our trailers sit in your driveway on their own wheels and leave as soon as you are done. Check your HOA for any time limits and we will schedule the pickup to match." },
    ],
  },
  roswell: {
    jobs: [
      "Roswell has a mix of older homes near the Historic District and newer subdivisions off Holcomb Bridge Road, and both keep us busy. We clear attics and basements in older houses, haul out old decks and sheds, and take away the leftovers from renovations as homeowners update homes that have been in the family for decades.",
      "Homes near Canton Street and the Roswell Mill often have narrow driveways and tight access. Our crew carries items out by hand and keeps the truck where it fits, so nothing gets scraped, blocked or left behind.",
    ],
    faqs: [
      { q: "Do you remove old decks in Roswell?", a: "Yes. Deck teardown is one of our most common Roswell jobs. We take it down to the ground and haul every board in the same visit." },
      { q: "Can you work at homes with tight access near Historic Roswell?", a: "Yes. We carry items out by hand when a truck cannot get close, so narrow driveways and steep lots are not a problem." },
    ],
  },
  "johns-creek": {
    jobs: [
      "Johns Creek homes tend to be large, with finished basements, bonus rooms and full garages, so our jobs here often mean clearing a whole floor at once. Move-outs, downsizing and new furniture deliveries are the most common reasons Johns Creek families call us.",
      "We also handle a lot of appliance swaps here. When a kitchen gets updated, we pull the old refrigerator, range and dishwasher out and route the metal to recycling.",
    ],
    faqs: [
      { q: "Can you clear a whole basement in Johns Creek?", a: "Yes. Basement cleanouts are common here. We carry everything up the stairs, load it and sweep up, usually in a single visit." },
      { q: "Do you help families downsizing in Johns Creek?", a: "Yes. We clear what is not moving to the new home, donate what is usable and leave the house ready for listing." },
    ],
  },
  milton: {
    jobs: [
      "Milton properties are big, with long driveways, barns, workshops and outbuildings. That means bigger jobs: clearing old horse barns, tearing down run-down sheds, hauling brush from acreage and cleaning out workshops full of old equipment.",
      "Our trucks and trailers are built for exactly this kind of property. We can pull down a long gravel drive, load from a barn or pasture, and leave the property cleaner than we found it.",
    ],
    faqs: [
      { q: "Can you clear out a barn in Milton?", a: "Yes. We haul old tack, equipment, lumber, fencing and general junk from barns and outbuildings across Milton." },
      { q: "Can your trucks get down a long driveway?", a: "Yes. Long and gravel driveways are normal on Milton properties, and our trucks and dump trailers handle them easily." },
    ],
  },
  duluth: {
    jobs: [
      "Duluth has everything from townhomes near the Town Green to family neighborhoods off Pleasant Hill Road and businesses along Peachtree Industrial and Sugarloaf. That mix means our Duluth jobs range from single-couch pickups to full commercial cleanouts.",
      "Renters and landlords call us for move-out cleanouts, and businesses near the Gas South District use us for furniture and equipment removal when they relocate or renovate.",
    ],
    faqs: [
      { q: "Do you do apartment and townhome cleanouts in Duluth?", a: "Yes. We clear apartments and townhomes for renters, landlords and property managers, including stairs and tight hallways." },
      { q: "Can you pick up just one item in Duluth?", a: "Yes. Single-item pickups like a couch, mattress or appliance are welcome." },
    ],
  },
  suwanee: {
    jobs: [
      "Suwanee is full of busy families, and the garages around Town Center Park and Old Town Suwanee fill up fast with outgrown bikes, toys, furniture and sports gear. Garage cleanouts and playset removals are two of our most common jobs here.",
      "We also help Suwanee homeowners with renovation debris and dump trailer rentals for weekend projects, so they can work at their own pace without daily trips to the landfill.",
    ],
    faqs: [
      { q: "Do you remove old playsets in Suwanee?", a: "Yes. We take down wooden playsets and swing sets and haul everything away, including the mulch border if you want it gone." },
      { q: "Can I rent a dump trailer for a weekend in Suwanee?", a: "Yes. Short rentals for weekend projects are common. Tell us your timeline and we will schedule drop-off and pickup around it." },
    ],
  },
  buford: {
    jobs: [
      "Buford stretches from the shopping around the Mall of Georgia up to Lake Lanier, and our jobs follow that range. We clear family homes and garages in town, and we haul old dock boards, patio furniture and boat-house clutter from lake properties.",
      "Historic Main Street homes and businesses call us for renovation cleanups, and the fast-growing subdivisions around Buford keep us busy with move-in and move-out hauls.",
    ],
    faqs: [
      { q: "Do you work at Lake Lanier homes in Buford?", a: "Yes. We clear lake houses, decks, patios and storage areas, including properties with steep driveways and long carries." },
      { q: "Can you haul old patio and outdoor furniture?", a: "Yes. Patio sets, grills with the propane removed, umbrellas and outdoor furniture all go in the same pickup." },
    ],
  },
  cumming: {
    jobs: [
      "We have worked across Cumming and Forsyth County, from subdivisions off GA 400 to homes near Sawnee Mountain and Lake Lanier. Typical jobs include garage cleanouts, furniture removal, deck teardowns and dump trailer rentals for home renovations.",
      "Forsyth County keeps growing, which means a steady stream of moves, remodels and new construction. We help homeowners and builders keep up with the debris so projects stay on schedule.",
    ],
    faqs: [
      { q: "Do you serve all of Forsyth County?", a: "Yes. We cover Cumming and the surrounding Forsyth County area, including the neighborhoods around Lake Lanier and Sawnee Mountain." },
      { q: "Can builders in Cumming rent a dump trailer?", a: "Yes. We drop trailers on active job sites and haul them when they are full, one time or on a recurring schedule." },
    ],
  },
  "sugar-hill": {
    jobs: [
      "Sugar Hill has grown quickly around its downtown and The Bowl, and a lot of our work here comes from families moving in, moving up and remodeling. We clear garages, haul old furniture before new deliveries, and remove renovation debris.",
      "Neighborhoods off Peachtree Industrial and near E.E. Robinson Park often call us for yard cleanup, old fence removal and shed teardowns.",
    ],
    faqs: [
      { q: "Do you remove old sheds in Sugar Hill?", a: "Yes. We tear down sheds and small outbuildings and haul everything, including the floor and contents, in one visit." },
      { q: "Can you pick up furniture before a new delivery?", a: "Yes. Book us for the morning of your delivery and the old set is gone before the new one arrives." },
    ],
  },
  lawrenceville: {
    jobs: [
      "As the Gwinnett County seat, Lawrenceville has older homes around the historic square, established neighborhoods along Sugarloaf Parkway and plenty of rental properties. We do a lot of rental turnovers and estate cleanouts here alongside everyday junk removal.",
      "Landlords and property managers in Lawrenceville use us to clear units quickly between tenants, and families call us when it is time to clear out a parent's home.",
    ],
    faqs: [
      { q: "Do you do rental turnovers in Lawrenceville?", a: "Yes. We clear left-behind furniture, trash and appliances so units are ready for cleaning and re-listing fast." },
      { q: "Do you handle estate cleanouts in Lawrenceville?", a: "Yes. We clear homes from attic to basement, sort for donation and work around your realtor or closing date." },
    ],
  },
  atlanta: {
    jobs: [
      "Atlanta jobs look different from neighborhood to neighborhood. In Midtown and Old Fourth Ward it is apartment and condo move-outs with elevators and loading docks. In Buckhead it is large homes and estate cleanouts. In East Atlanta and the West End it is renovations, backyard cleanups and old sheds.",
      "We have worked job sites across the city, including construction cleanups where our dump trailers are loaded right on site. Whatever the neighborhood, you get the same upfront pricing and the same crew that does the lifting.",
    ],
    faqs: [
      { q: "Can you remove junk from an Atlanta apartment or condo?", a: "Yes. We work with elevators, stairs, loading docks and building rules, and can schedule around your building's move-out hours." },
      { q: "Do you serve every Atlanta neighborhood?", a: "Yes. Buckhead, Midtown, Old Fourth Ward, East Atlanta, the West End and every neighborhood in between." },
    ],
  },
  "sandy-springs": {
    jobs: [
      "Sandy Springs mixes high-rise condos near the Perimeter with established single-family neighborhoods along the Chattahoochee. Our jobs here range from condo move-outs with elevator reservations to whole-home cleanouts and deck removals on wooded lots.",
      "Businesses near City Springs and the Perimeter office parks also use us for office furniture and electronics removal during moves and renovations.",
    ],
    faqs: [
      { q: "Can you work with condo building rules in Sandy Springs?", a: "Yes. We coordinate elevator reservations and move-out windows with your building so the job goes smoothly." },
      { q: "Do you remove decks on wooded Sandy Springs lots?", a: "Yes. Sloped and wooded backyards are common here, and we carry deck debris out by hand when equipment cannot get close." },
    ],
  },
  dunwoody: {
    jobs: [
      "Dunwoody has many homes built in the 1970s and 1980s, so our work here often means clearing decades of storage from basements and attics, removing aging decks and hauling out debris from kitchen and bath remodels.",
      "We also serve the apartments and offices around Perimeter Center, where move-outs and office relocations keep us busy throughout the year.",
    ],
    faqs: [
      { q: "Do you clear basements and attics in Dunwoody?", a: "Yes. We carry everything out of basements and attics, load it and sweep up, so you do not have to haul boxes up and down stairs." },
      { q: "Can you remove remodel debris in Dunwoody?", a: "Yes. We haul old cabinets, counters, flooring and drywall, or drop a dump trailer for longer remodels." },
    ],
  },
  brookhaven: {
    jobs: [
      "Brookhaven has a mix of classic homes in Historic Brookhaven, newer infill construction and apartments along Peachtree Road. Teardowns and renovations are common here, and we help homeowners and builders clear what comes out.",
      "Families near Murphey Candler Park call us for garage cleanouts and yard debris, and renters near Town Brookhaven use us for quick move-out pickups.",
    ],
    faqs: [
      { q: "Do you help with renovation debris in Brookhaven?", a: "Yes. We haul renovation debris for homeowners and contractors, or drop a dump trailer you can fill as the project runs." },
      { q: "Can you pick up from apartments along Peachtree Road?", a: "Yes. We handle apartment and condo pickups, including elevators and parking garages." },
    ],
  },
  marietta: {
    jobs: [
      "Marietta covers a lot of ground, from the historic homes around Marietta Square to the large neighborhoods of East Cobb and the communities near Kennesaw Mountain. We handle everything from single-item pickups to full estate cleanouts across the city.",
      "East Cobb families call us for garage and basement cleanouts and deck removals, while landlords around Marietta use us for fast rental turnovers between tenants.",
    ],
    faqs: [
      { q: "Do you serve East Cobb?", a: "Yes. East Cobb is one of our busiest areas for garage cleanouts, furniture removal and deck teardowns." },
      { q: "Can you clear a historic home near Marietta Square?", a: "Yes. We work carefully in older homes, protecting floors, stairs and doorways while we carry items out." },
    ],
  },
  smyrna: {
    jobs: [
      "Smyrna has grown fast around Market Village and the Cumberland area, near The Battery and Truist Park. That growth means lots of townhome and apartment moves, home renovations and new furniture swaps, all of which keep our Smyrna crew busy.",
      "Older ranch homes in Smyrna's established neighborhoods are being renovated across the city, and we haul out the old kitchens, flooring and decks as they get updated.",
    ],
    faqs: [
      { q: "Do you serve the Cumberland and Battery area?", a: "Yes. We pick up from homes, townhomes, apartments and offices around Cumberland and The Battery." },
      { q: "Can you haul out an old kitchen in Smyrna?", a: "Yes. We remove old cabinets, counters and appliances and haul them away so your remodel can start." },
    ],
  },
  kennesaw: {
    jobs: [
      "Kennesaw has a mix of family neighborhoods, student housing near Kennesaw State University and businesses around Town Center. Move-ins and move-outs are a big part of our work here, especially around the start and end of each semester.",
      "Homeowners near Kennesaw Mountain and Swift-Cantrell Park call us for garage cleanouts, furniture removal and yard debris after storms.",
    ],
    faqs: [
      { q: "Do you help with student move-outs near KSU?", a: "Yes. We pick up furniture, mattresses and leftovers from apartments and rentals near Kennesaw State, often the same day." },
      { q: "Do you remove yard debris in Kennesaw?", a: "Yes. Limbs, brush and storm debris are hauled away, and we rake up the small stuff before we leave." },
    ],
  },
  woodstock: {
    jobs: [
      "Woodstock has grown from a small downtown into one of Cherokee County's busiest cities, with large neighborhoods like Towne Lake and a lot of new construction. We help families with garage cleanouts and furniture removal and help builders and remodelers with debris.",
      "Downtown Woodstock businesses and homeowners near the Outlet Shoppes also use us for quick pickups and dump trailer rentals.",
    ],
    faqs: [
      { q: "Do you serve Towne Lake?", a: "Yes. Towne Lake is one of our most common Woodstock areas for garage cleanouts and furniture pickups." },
      { q: "Do you serve the rest of Cherokee County?", a: "Yes. We cover Woodstock and the surrounding Cherokee County area. Call and we will confirm your address." },
    ],
  },
  decatur: {
    jobs: [
      "Decatur is full of older bungalows and craftsman homes around Decatur Square and Oakhurst, and many are being renovated or expanded. We haul out the old plaster, flooring, cabinets and decks that come with those projects.",
      "Decatur's walkable streets and tight driveways mean our crew does a lot of carrying by hand. We park where it is legal and safe and handle the rest on foot.",
    ],
    faqs: [
      { q: "Can you remove renovation debris from older Decatur homes?", a: "Yes. Plaster, lath, old flooring and cabinets are all common hauls from renovations around Decatur Square and Oakhurst." },
      { q: "What if my street has limited parking?", a: "We plan around it and carry items to the truck by hand, so narrow streets and tight driveways are not a problem." },
    ],
  },
  norcross: {
    jobs: [
      "Norcross has a historic downtown, established neighborhoods and a busy commercial corridor along Buford Highway and Jimmy Carter Boulevard. Our Norcross jobs include residential cleanouts, rental turnovers and commercial cleanouts for warehouses and shops.",
      "Businesses here call us when they relocate, remodel or clear out old fixtures and inventory, and homeowners near Lillian Webb Park call us for garages and yard debris.",
    ],
    faqs: [
      { q: "Do you do commercial cleanouts in Norcross?", a: "Yes. We clear warehouses, shops and offices along Buford Highway and Jimmy Carter Boulevard, scheduled around your business hours." },
      { q: "Do you serve Historic Norcross?", a: "Yes. We pick up from homes and businesses in and around Historic Norcross." },
    ],
  },
};
