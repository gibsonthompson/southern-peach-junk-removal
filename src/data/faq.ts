// Homepage FAQ. Shared by the HomeFaq component and the FAQPage schema so the
// two never drift. These target high-intent local long-tail searches.
export type HomeFaq = { q: string; a: string };

export const homeFaqs: HomeFaq[] = [
  {
    q: "How much does junk removal cost in Atlanta?",
    a: "Pricing is based on how much space your items take up in the truck, so a single item costs less than a full garage. Text us a few photos or call and you get a straight, upfront price before we lift anything. No hidden fees and no surprises once the truck is full.",
  },
  {
    q: "Do you offer same-day junk removal?",
    a: "Yes. We run same-day and next-day junk removal across Metro Atlanta. Book in the morning and most jobs are hauled the same afternoon. Call (470) 760-5249 and we will tell you the soonest window we have.",
  },
  {
    q: "What items do you take?",
    a: "Furniture, appliances, mattresses, hot tubs, exercise equipment, construction and renovation debris, yard waste, electronics, and whole garage, attic, and estate cleanouts. We take almost anything non-hazardous. We cannot take paint, chemicals, motor oil, propane tanks, or asbestos.",
  },
  {
    q: "Do I have to move everything outside first?",
    a: "No. Point our crew at what has to go and we carry it out ourselves, whether it is in the basement, the attic, or the back of the garage. You do not lift a thing.",
  },
  {
    q: "How does dumpster rental work?",
    a: "We drop a dump trailer right in your driveway, you fill it on your own schedule, and we haul it off when you are done. It is the easy middle ground between hiring a full crew and making a dozen dump runs yourself, with no permits to chase.",
  },
  {
    q: "What areas of Metro Atlanta do you serve?",
    a: "We cover the metro from the north suburbs down into the city, including Alpharetta, Roswell, Johns Creek, Marietta, Kennesaw, Sandy Springs, Dunwoody, Decatur, Duluth, and Atlanta itself. If you do not see your city, call and we most likely cover it.",
  },
];
