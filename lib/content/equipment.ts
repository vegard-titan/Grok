import type { EquipmentItem } from "@/lib/content/types";

export const EQUIPMENT: EquipmentItem[] = [
  {
    slug: "warehouse-counterbalance-forklifts",
    name: "Warehouse Counterbalance Forklifts",
    shortName: "Warehouse Forklifts",
    title: "Warehouse Forklift Rental in Brownsville, TX | 3,000–10,000 lb",
    description:
      "Rent 3,000–10,000 lb cushion and pneumatic counterbalance forklifts for Brownsville warehouses, docks, and plant floors. LP, electric, and diesel options with daily to monthly terms.",
    summary:
      "The workhorse class for Valley warehouses, cross-dock buildings, and plant shipping doors. Choose cushion tires for sealed floors or pneumatic tires when the truck also works a yard or apron.",
    capacity: "3,000–10,000 lb",
    fuels: "Electric, LP propane, diesel",
    bestFor: "Warehouses, docks, manufacturing shipping, 3PL buildings",
    specs: [
      { label: "Rated capacity", value: "3,000–10,000 lb at 24 in. load center" },
      { label: "Common classes", value: "Class I electric, Class IV cushion IC, Class V pneumatic IC" },
      { label: "Typical mast", value: "Triple-stage 188–189 in. or 210+ in. for high rack" },
      { label: "Tire options", value: "Cushion for indoor slabs; pneumatic for yards and mixed surfaces" },
      { label: "Fuel options", value: "36/48V electric, LP, diesel" },
      { label: "Common attachments", value: "Side shifter, fork positioner, 72–96 in. forks" },
    ],
    sections: [
      {
        heading: "When a counterbalance truck is the right rental",
        paragraphs: [
          "A counterbalance forklift carries the load ahead of the front axle and uses the truck's own weight as the counterweight. That layout is why it remains the default rental for Brownsville warehouses that receive trailers, stage outbound freight, and put product into selective rack. It needs aisle width, a reasonably level floor, and a clear travel path from dock to storage.",
          "Most commercial requests in this class fall between 5,000 and 8,000 lb. A 5,000 lb truck covers standard grocery, packaging, and general merchandise pallets. An 8,000 lb truck is the safer planning number when you handle denser industrial loads, double-stacked empties with product, or steel and resin that push past a grocery pallet weight. Always size from the actual loaded pallet, including the pallet itself, not from the empty rack rating.",
        ],
      },
      {
        heading: "Cushion vs. pneumatic for Brownsville buildings",
        paragraphs: [
          "Cushion-tire trucks are built for smooth indoor concrete. They turn tighter, sit lower, and cost less to rent, which is why they dominate climate-controlled 3PL and manufacturing floors around Brownsville industrial parks. They are a poor choice for broken asphalt, caliche, dock plates with steep transitions, or any yard that holds water after a Gulf shower.",
          "Pneumatic-tire trucks ride on air-filled or solid pneumatic tires and handle mixed indoor/outdoor duty. If the same unit must leave the building, cross a yard, or work a port-adjacent warehouse with rough aprons, specify pneumatic. Solid pneumatics reduce flats on sites with banding, nails, or scrap.",
        ],
        bullets: [
          "Cushion: sealed warehouse floors, narrow dock work, lower rental rate",
          "Pneumatic: yards, lumber, outdoor staging, mixed surfaces",
          "Confirm overhead door height, trailer dock height, and the tightest aisle before dispatch",
        ],
      },
      {
        heading: "Fuel choice on Valley warehouse floors",
        paragraphs: [
          "LP propane remains the most requested fuel for Brownsville warehouse rentals because one truck can work the dock, the yard edge, and the rack without a charging window. Electric counterbalance units are the better fit when the building has food, pharma, or indoor air rules, or when the truck will run multiple shifts and a charger can be staged. Diesel belongs on outdoor-heavy duty cycles, not on a closed floor with limited ventilation.",
          "South Texas heat matters. Electric trucks lose runtime as batteries heat and as operators add clamp or high-lift work. LP trucks need cylinder exchange logistics. Tell us shift length and whether the unit stays inside so the fuel recommendation matches the building, not a generic catalog page.",
        ],
      },
      {
        heading: "What to send with a warehouse forklift quote",
        paragraphs: [
          "The fastest quotes include capacity, mast height or highest rack beam, tire preference, fuel preference, aisle width, rental duration, and the delivery ZIP. If the truck must enter a food-grade or cold room, say so. If you need a side shifter or fork positioner, list it on the first request so the dispatched unit is not a bare carriage.",
        ],
      },
    ],
    faqs: [
      {
        question: "What size warehouse forklift do most Brownsville renters need?",
        answer:
          "A 5,000 lb cushion or pneumatic counterbalance truck covers most general warehouse pallets. Move to 6,000–8,000 lb when loads are denser, forks are longer, or an attachment reduces remaining capacity.",
      },
      {
        question: "Can a cushion forklift go outside?",
        answer:
          "Only on smooth, dry pavement for short moves. Cushion tires and low ground clearance are not built for yards, gravel, or wet aprons. Specify pneumatic if the truck leaves the building.",
      },
      {
        question: "Do you offer weekly and monthly warehouse forklift rates?",
        answer:
          "Yes. Daily, weekly, and monthly terms are quoted from the same request. Monthly rates are the usual choice for seasonal produce, peak 3PL volume, and plant shutdown coverage.",
      },
    ],
    relatedLocations: [
      "brownsville-industrial-parks-free-trade-bridge",
      "harlingen-valley-international-logistics",
      "san-benito-expressway-77-83",
    ],
    relatedIndustries: [
      "cross-border-warehousing-cold-storage",
      "manufacturing-industrial-yard-operations",
    ],
  },
  {
    slug: "heavy-duty-high-capacity-forklifts",
    name: "Heavy-Duty High-Capacity Forklifts",
    shortName: "High-Capacity Forklifts",
    title: "High-Capacity Forklift Rental Brownsville | 15,000–36,000+ lb",
    description:
      "Rent 15,000–36,000+ lb high-capacity forklifts for Port of Brownsville cargo, steel, project freight, and LNG staging. Pneumatic diesel units with jobsite delivery across the Valley.",
    summary:
      "High-capacity pneumatic trucks for port yards, steel, project cargo, and energy staging where a warehouse forklift runs out of capacity, tire, or ground clearance.",
    capacity: "15,000–36,000+ lb",
    fuels: "Diesel",
    bestFor: "Port terminals, steel, project cargo, LNG and industrial staging",
    specs: [
      { label: "Rated capacity", value: "15,000–36,000+ lb, load-center dependent" },
      { label: "Typical class", value: "Class V heavy pneumatic, diesel" },
      { label: "Mast options", value: "Two-stage and three-stage; confirm collapsed height for gates" },
      { label: "Tires", value: "Pneumatic, often dual drive tires on larger units" },
      { label: "Attachments", value: "Coil rams, heavy fork extensions, lifting beams by request" },
      { label: "Site needs", value: "Firm ground, turning room, and a delivery path that supports axle loads" },
    ],
    sections: [
      {
        heading: "High-capacity rental is a site problem, not just a truck problem",
        paragraphs: [
          "Once loads move past 15,000 lb, the rental decision includes ground bearing, turning radius, mast collapsed height, and how the unit will be delivered. Port of Brownsville yards, steel laydown, wind and project cargo, and LNG construction staging all generate this class of request. A 20,000 lb truck that cannot turn in the aisle or cross a soft shoulder is the wrong truck even if the data plate matches the load.",
          "Capacity falls as the load center moves out. A 25,000 lb truck rated at a 24-inch load center will not safely lift a 25,000 lb crate whose center sits at 36 or 48 inches. Send the load weight, dimensions, and pick points. If the piece must be carried on extended forks or a beam, say so before the unit is assigned.",
        ],
      },
      {
        heading: "Port, steel, and energy staging around Brownsville",
        paragraphs: [
          "The Port of Brownsville handles steel, bulk, project cargo, and industrial freight that routinely exceeds warehouse forklift ratings. High-capacity rentals also support fabricators and contractors who stage heavy assemblies inland, then move them toward the ship channel or a construction pad. LNG and energy projects add pipe, valves, skids, and temporary laydown yards where diesel pneumatic trucks are the practical choice.",
          "Delivery to a terminal or fenced industrial site often requires gate lists, escort rules, and a receiving contact who can walk the ground. Include those details on the quote form. After-hours vessel windows should be flagged early because high-capacity units are a thinner fleet than 5,000 lb warehouse trucks.",
        ],
      },
      {
        heading: "Planning rates and availability",
        paragraphs: [
          "High-capacity daily and weekly rates sit well above warehouse forklifts because the machines, transport, and insurance exposure are larger. Specialty attachments and long-distance delivery move the number further. Use the pricing guide for typical market ranges, then request a quote with the exact capacity band: 15–20k, 25–30k, or 36k and above.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the largest forklift you can source for Brownsville?",
        answer:
          "Requests are taken through 36,000 lb and above, subject to fleet availability. Very large units need more lead time, a transport plan, and confirmation that the site can support the axle loads.",
      },
      {
        question: "Are high-capacity rentals diesel only?",
        answer:
          "Almost always. Units in this class are outdoor pneumatic diesel trucks. Indoor electric high-capacity machines exist in some fleets but are not the default for port and yard work.",
      },
      {
        question: "Can these trucks work on unpaved port or construction ground?",
        answer:
          "They need firm, reasonably level ground. Soft fill, steep ramps, and uncompacted caliche can stop a heavy truck even when the load is within rating. Describe the surface on the quote request.",
      },
    ],
    relatedLocations: [
      "port-of-brownsville-turning-basin",
      "boca-chica-starbase-lng-corridor",
    ],
    relatedIndustries: [
      "port-maritime-cargo-handling",
      "lng-energy-infrastructure-construction",
    ],
  },
  {
    slug: "rough-terrain-forklifts",
    name: "Rough-Terrain Forklifts & Straight-Mast Jobsite Lifts",
    shortName: "Rough-Terrain Forklifts",
    title: "Rough Terrain Forklift Rental Brownsville & Rio Grande Valley",
    description:
      "Rent rough-terrain and straight-mast jobsite forklifts for Brownsville construction, industrial pads, and unpaved yards. Diesel pneumatic units for dirt, gravel, and uneven ground.",
    summary:
      "Straight-mast rough-terrain forklifts for construction sites, industrial pads, and yards where a warehouse truck cannot travel. Built for dirt, gravel, and unfinished grades.",
    capacity: "5,000–12,000 lb",
    fuels: "Diesel",
    bestFor: "Jobsites, laydown yards, industrial construction, unpaved staging",
    specs: [
      { label: "Rated capacity", value: "5,000–12,000 lb typical rental band" },
      { label: "Drive", value: "Two- or four-wheel drive diesel" },
      { label: "Tires", value: "Large pneumatic, high ground clearance" },
      { label: "Mast", value: "Straight mast; not a substitute for a telehandler when reach is required" },
      { label: "Common work", value: "Palletized materials, bundled goods, jobsite unloading" },
      { label: "Site notes", value: "Confirm slope, mud, and overhead lines before delivery" },
    ],
    sections: [
      {
        heading: "Straight-mast rough terrain vs. telehandler",
        paragraphs: [
          "A rough-terrain forklift uses a vertical mast like a warehouse truck, but it sits on a jobsite chassis with larger tires, more clearance, and a diesel drivetrain. It is the right rental when the work is lifting palletized material on unfinished ground and the operator does not need to place the load forward over an obstacle.",
          "If the load must travel over a trench, reach onto a second-story deck, or place material beyond the front tires, a telehandler is the correct machine. Many Brownsville and Boca Chica corridor jobs need both: a rough-terrain forklift for truck unloading and a telehandler for placement. Request them as separate line items so capacity and attachments are not guessed.",
        ],
      },
      {
        heading: "Jobsite conditions in the Valley",
        paragraphs: [
          "Coastal clay, caliche, and sudden rain change a Brownsville site overnight. A truck that traveled the pad on Monday can bury a drive tire on Tuesday. Four-wheel drive helps, but it does not replace a compacted delivery path and a firm unloading area. Tell us if the site is irrigated farmland being converted, a port laydown with mixed fill, or a plant expansion with open excavations.",
          "Straight-mast units also need overhead clearance. Unlike a warehouse, a jobsite may have temporary power, guy wires, or pipe racks. Include the lowest overhead obstruction and the delivery gate width.",
        ],
      },
      {
        heading: "Rental terms for construction schedules",
        paragraphs: [
          "Construction rentals often start as a weekly and convert to monthly when the schedule slips. If the truck will sit through weather delays, a monthly rate is usually cheaper than rolling weeklies. Ask for a project rate when the same unit will support foundation, steel, and envelope phases.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can a rough-terrain forklift replace a telehandler?",
        answer:
          "Only when the load stays close to the mast and the ground is the main challenge. If you need forward reach or placement at height, rent a telehandler.",
      },
      {
        question: "Do rough-terrain forklifts work on paved warehouse yards?",
        answer:
          "Yes, but they are larger and less precise than a warehouse pneumatic truck. If most of the work is on pavement, a Class V pneumatic forklift is usually the better rental.",
      },
      {
        question: "What capacity is typical for Valley jobsites?",
        answer:
          "6,000–8,000 lb covers most palletized construction materials. Move up when handling masonry, steel bundles, or long loads that shift the load center forward.",
      },
    ],
    relatedLocations: [
      "boca-chica-starbase-lng-corridor",
      "los-fresnos-highway-100",
      "port-of-brownsville-turning-basin",
    ],
    relatedIndustries: [
      "lng-energy-infrastructure-construction",
      "emergency-same-day-short-term-rentals",
    ],
  },
  {
    slug: "telehandlers-material-handlers",
    name: "Telehandlers & Material Handlers",
    shortName: "Telehandlers",
    title: "Telehandler Rental Brownsville TX | Jobsite & Industrial Reach",
    description:
      "Rent telehandlers and material handlers for Brownsville construction, LNG staging, and industrial yards. Forward reach, lift height, and attachment options for Valley jobsites.",
    summary:
      "Telescopic handlers for placing material at height and reach on construction and industrial sites. Specify lift height, capacity at reach, and the attachment, not just the model class.",
    capacity: "5,000–12,000 lb",
    fuels: "Diesel",
    bestFor: "Construction placement, pipe and steel staging, industrial yards",
    specs: [
      { label: "Typical capacity", value: "5,000–12,000 lb, reduced at full reach" },
      { label: "Lift height", value: "Common rental band 19–56 ft depending on model" },
      { label: "Attachments", value: "Fork carriage, bucket, truss boom, work platform by request" },
      { label: "Drive", value: "Diesel, often four-wheel drive and crab steer" },
      { label: "Stabilizers", value: "Required on many high-reach placements; confirm model" },
      { label: "Operator note", value: "Telehandlers are not forklifts; site rules and training differ" },
    ],
    sections: [
      {
        heading: "Rent the load chart, not the brochure capacity",
        paragraphs: [
          "A telehandler's rated capacity is only valid at a stated boom angle and extension. A 10,000 lb machine may be a 3,000 lb machine at full reach. Brownsville construction and energy jobs get into trouble when the request says '10k telehandler' and the actual pick is a long bundle placed two stories up and 20 feet out.",
          "Send the heaviest pick, the placement height, and the horizontal reach from the front tires. If the machine will use a truss boom or work platform, those attachments change the chart again. Material handlers used in scrap, port, or mill yards are a related but different class; describe the duty cycle if you need a dedicated handler rather than a construction telehandler.",
        ],
      },
      {
        heading: "Where telehandlers earn their keep locally",
        paragraphs: [
          "Valley jobs that commonly need telehandlers include industrial building erection, LNG and energy laydown, port-adjacent project cargo staging, agricultural facility construction, and plant turnarounds. Highway 4 / Boca Chica work and Port of Brownsville contractor yards often combine soft ground, wind, and tight delivery windows. A telehandler with the wrong tires or without outriggers is a schedule risk.",
          "Wind is a real operating limit on the coast. Loads with large sail area, such as wall panels or empty totes, may be unsafe even when the weight is inside the chart. Put weather and sail-area concerns in the project notes.",
        ],
      },
      {
        heading: "Attachments and delivery",
        paragraphs: [
          "Standard forks cover most pallet and lumber work. Buckets, jibs, and platforms must be requested with the machine. Delivery of a high-reach telehandler needs a route that clears bridges, lines, and gates with the boom cradled. Include site access notes, especially for fenced port and energy sites.",
        ],
      },
    ],
    faqs: [
      {
        question: "What telehandler size should I request?",
        answer:
          "Start with placement height and capacity at reach. A 5,000–6,000 lb / 19–36 ft machine covers many commercial sites. High steel, multi-story placement, and long-reach industrial work need a larger chart.",
      },
      {
        question: "Can a telehandler be used as a crane?",
        answer:
          "Only within the manufacturer's load chart and with approved attachments. Suspended loads require the correct hook or truss configuration and site rules. Do not treat a telehandler as a substitute for a crane pick.",
      },
      {
        question: "Are telehandler rentals available weekly and monthly?",
        answer:
          "Yes. Construction schedules usually price better on weekly or monthly terms than on repeated daily rentals.",
      },
    ],
    relatedLocations: [
      "boca-chica-starbase-lng-corridor",
      "port-of-brownsville-turning-basin",
      "los-fresnos-highway-100",
    ],
    relatedIndustries: [
      "lng-energy-infrastructure-construction",
      "manufacturing-industrial-yard-operations",
    ],
  },
  {
    slug: "electric-reach-trucks-narrow-aisle",
    name: "Electric & Cold-Storage Reach Trucks / Narrow-Aisle Lifts",
    shortName: "Reach Trucks",
    title: "Electric Reach Truck Rental Brownsville | Narrow Aisle & Cold Storage",
    description:
      "Rent electric reach trucks and narrow-aisle lifts for Brownsville warehouses and cold storage. Indoor 3,000–4,500 lb units, including cold-room packages for produce logistics.",
    summary:
      "Electric narrow-aisle machines for high-bay warehouses and cold rooms. Reach trucks recover cube that a counterbalance forklift cannot use, but they need smooth floors and trained operators.",
    capacity: "3,000–4,500 lb",
    fuels: "Electric",
    bestFor: "High-bay rack, narrow aisles, cold storage, indoor 3PL",
    specs: [
      { label: "Rated capacity", value: "3,000–4,500 lb typical" },
      { label: "Power", value: "24V or 36V electric with charger" },
      { label: "Aisle", value: "Narrow-aisle; confirm rack layout and guidance" },
      { label: "Lift height", value: "Often 20–30+ ft; match to top beam" },
      { label: "Cold storage", value: "Cold-room packages, enclosed cabs, and battery considerations" },
      { label: "Floor", value: "Smooth, level indoor slab required" },
    ],
    sections: [
      {
        heading: "When a reach truck beats a counterbalance rental",
        paragraphs: [
          "Reach trucks extend the mast or carriage into the rack, so they work in narrower aisles than a sit-down counterbalance forklift. If a Brownsville 3PL or cold-storage building was laid out for reach equipment, sending a counterbalance truck wastes cube and may not fit the aisle at all. Measure the aisle, not the building.",
          "These machines are indoor tools. They need a smooth slab, controlled dock transitions, and a charger location. They are the wrong rental for a yard, a gravel lot, or a building whose floor is broken at the dock.",
        ],
      },
      {
        heading: "Cold storage and produce logistics in the Valley",
        paragraphs: [
          "Rio Grande Valley produce and cold-chain buildings add condensation, temperature shock, and battery performance issues. A standard warehouse reach truck can ice, fog, and lose runtime when it moves between a freezer and a humid dock. If the unit will live in a cooler or freezer, request a cold-storage package and describe the temperature band.",
          "Charging in cold rooms needs a plan. Batteries charge slower when cold, and some sites prefer opportunity charging on the dock. Include shift length and whether spare batteries are required.",
        ],
      },
      {
        heading: "Operator and rack considerations",
        paragraphs: [
          "Narrow-aisle equipment is less forgiving of untrained operators and damaged rack. Confirm that operators are evaluated on the specific truck type, that rack uprights are protected, and that the top beam height matches the mast. A reach truck that cannot clear the top beam with a loaded pallet is not a bargain.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do reach truck rentals include a charger?",
        answer:
          "A matching charger should be part of the rental. Confirm voltage, plug type, and whether the site has a suitable electrical circuit before delivery.",
      },
      {
        question: "Can a reach truck work in a freezer?",
        answer:
          "Only with a cold-storage configuration suited to the temperature. Standard electric trucks are not automatically freezer-rated. State the room temperature on the quote form.",
      },
      {
        question: "What aisle width do I need?",
        answer:
          "It depends on the model, load length, and rack. Send aisle width, pallet size, and top beam height so the unit can be matched instead of guessed.",
      },
    ],
    relatedLocations: [
      "harlingen-valley-international-logistics",
      "san-benito-expressway-77-83",
      "brownsville-industrial-parks-free-trade-bridge",
    ],
    relatedIndustries: ["cross-border-warehousing-cold-storage"],
  },
  {
    slug: "pallet-jacks-warehouse-attachments",
    name: "Pallet Jacks & Warehouse Attachments",
    shortName: "Pallet Jacks & Attachments",
    title: "Pallet Jack & Forklift Attachment Rental Brownsville TX",
    description:
      "Rent electric pallet jacks, walkies, fork extensions, clamps, and jibs for Brownsville warehouses and docks. Fill short-term gaps without adding another sit-down forklift.",
    summary:
      "Pallet jacks, walkies, and common forklift attachments for dock work, carton flow, and specialty loads. Attachments change remaining capacity and must be matched to the truck.",
    capacity: "Pallet jacks 4,000–6,000 lb; attachments vary",
    fuels: "Manual, electric, or truck-mounted",
    bestFor: "Docks, pick modules, short indoor moves, specialty loads",
    specs: [
      { label: "Pallet jacks", value: "Manual and electric, typically 4,000–6,000 lb" },
      { label: "Walkies / riders", value: "Electric pallet trucks for longer indoor runs" },
      { label: "Fork extensions", value: "Used for oversize pallets; capacity must be derated" },
      { label: "Clamps", value: "Carton, bale, or drum clamps by application" },
      { label: "Jibs / booms", value: "For suspended or awkward picks within rated limits" },
      { label: "Compatibility", value: "Carriage class, hydraulic functions, and truck capacity" },
    ],
    sections: [
      {
        heading: "Pallet jacks for docks and short moves",
        paragraphs: [
          "Not every Brownsville dock needs another sit-down forklift. Electric pallet jacks and walkies move staged freight from trailer to floor when lift height is not required. They are common rentals during peak produce weeks, inventory counts, and temporary overflow buildings along the Free Trade Bridge and Expressway corridors.",
          "Manual jacks are inexpensive and useful as spare capacity. Electric walkies earn their rate when operators travel longer distances or move loaded pallets all shift. Confirm floor condition: even a pallet jack struggles on broken dock plates and debris.",
        ],
      },
      {
        heading: "Attachments change the truck you need",
        paragraphs: [
          "Fork extensions, clamps, and jibs are not free capacity. An attachment adds weight ahead of the carriage and often moves the load center forward, which reduces the truck's remaining capacity. A 5,000 lb forklift with a carton clamp may only be a 3,500 lb machine for that load. The rental request should name both the truck and the attachment.",
          "Common Valley requests include fork extensions for oversize crates, carton clamps for appliance or packaged goods, and jibs for maintenance picks. Drum handling, paper rolls, and recycling bales each need the correct clamp, not a generic 'clamp' line on a quote.",
        ],
      },
      {
        heading: "How to request attachments with a forklift",
        paragraphs: [
          "List the attachment on the same quote as the truck. Include load type, load weight, and whether the truck already has a side shifter or extra hydraulic function. If you already own a forklift and only need the attachment, say that too, and provide the carriage class.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I rent a pallet jack without renting a forklift?",
        answer:
          "Yes. Manual and electric pallet jacks are available as standalone rentals for dock and floor work that does not require stacking.",
      },
      {
        question: "Do fork extensions reduce capacity?",
        answer:
          "Yes. Longer forks move the load center out and reduce remaining capacity. The load must still sit within the truck's derated chart.",
      },
      {
        question: "Will any clamp fit any rental forklift?",
        answer:
          "No. The truck needs the correct carriage class, hydraulic function, and capacity after the clamp is installed. Match the attachment to the truck before dispatch.",
      },
    ],
    relatedLocations: [
      "brownsville-industrial-parks-free-trade-bridge",
      "harlingen-valley-international-logistics",
    ],
    relatedIndustries: [
      "cross-border-warehousing-cold-storage",
      "port-maritime-cargo-handling",
    ],
  },
];

export function getEquipment(slug: string) {
  return EQUIPMENT.find((item) => item.slug === slug);
}
