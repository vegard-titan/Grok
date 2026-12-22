import type { GuideItem } from "@/lib/content/types";

export const GUIDES: GuideItem[] = [
  {
    slug: "choose-lift-capacity-mast-height-tire-type",
    name: "How to Choose Lift Capacity, Mast Height & Tire Type",
    title: "How to Choose Forklift Capacity, Mast Height & Tires | Brownsville Guide",
    description:
      "A practical guide to choosing forklift capacity, mast height, and cushion vs. pneumatic tires for Brownsville warehouses, yards, and jobsites. Avoid the usual rental mismatches.",
    summary:
      "Most failed rentals are specification failures: the truck is too small once the load center moves, the mast cannot reach the top beam, or cushion tires hit a yard. Size the work, then request the truck.",
    sections: [
      {
        heading: "Start with the loaded pallet, not the empty truck rating",
        paragraphs: [
          "Forklift capacity is rated at a stated load center, usually 24 inches for common warehouse trucks. The rating assumes the load's center of gravity sits at that distance from the fork face. A 5,000 lb truck does not lift every 5,000 lb object. Long crates, poorly stacked pallets, and attachments move the load center out and reduce remaining capacity.",
          "Weigh or reliably estimate the heaviest loaded pallet, including the pallet. Add a margin. If the load is 4,600 lb and poorly centered, a 5,000 lb truck is already tight. An 6,000 or 8,000 lb truck may be the correct rental even though the average pallet is lighter.",
        ],
        bullets: [
          "Record the heaviest load, not the average load",
          "Include pallet weight and packaging",
          "Note load length: long loads move the center forward",
          "Name any attachment; clamps and extensions derate the truck",
        ],
      },
      {
        heading: "Mast height is a three-number problem",
        paragraphs: [
          "Buyers often ask for 'a high mast' without the three numbers that matter: collapsed mast height, maximum fork height, and free lift. Collapsed height decides whether the truck clears a door, trailer, or port gate. Maximum fork height decides whether the top beam is reachable. Free lift decides whether the truck can lift a pallet inside a trailer or under a mezzanine without the mast growing into the roof.",
          "Measure the highest rack beam and add the pallet height plus clearance. Then measure the lowest overhead obstruction on the travel path, including dock doors and sprinkler lines. A triple-stage 189-inch mast is a common warehouse rental. High-bay buildings may need more. Jobsite telehandlers are specified by lift height and reach, not by warehouse mast language.",
        ],
      },
      {
        heading: "Cushion vs. pneumatic tires",
        paragraphs: [
          "Cushion tires are solid and compact. They belong on smooth indoor concrete, turn tighter, and usually rent for less. They struggle on broken pavement, gravel, wet yards, and steep dock transitions.",
          "Pneumatic tires are larger and built for mixed or outdoor surfaces. They are the right choice when the truck leaves the building, works a port apron, or crosses a yard. Solid pneumatics reduce flats on sites with scrap or banding. Rough-terrain forklifts take the same idea further with more clearance and a jobsite chassis.",
          "Brownsville sites often mix a sealed warehouse with a yard that holds water after rain. If the truck will cross that yard, specify pneumatic even if 80 percent of the hours are indoors.",
        ],
      },
      {
        heading: "A simple specification checklist",
        paragraphs: [
          "Before you request a rental, write down capacity, load center if known, mast or lift height, tire type, fuel, aisle width, indoor vs. outdoor duty, attachment, rental duration, and delivery address. That list is enough for a dispatcher to reject a mismatch before a truck is loaded.",
        ],
      },
    ],
    faqs: [
      {
        question: "What happens if I rent a forklift that is slightly undersized?",
        answer:
          "The truck may lift the load at ground level and become unstable or unable to stack as the mast rises or the load center moves. Undersizing is a safety problem, not a productivity hack.",
      },
      {
        question: "Are cushion tires ever acceptable outdoors in Brownsville?",
        answer:
          "Only for short moves on smooth, dry pavement. Yards, gravel, and wet aprons need pneumatic or rough-terrain tires.",
      },
      {
        question: "How do I know if I need a reach truck instead of more mast?",
        answer:
          "If the aisle is too narrow for a counterbalance truck to turn into the rack, you need narrow-aisle equipment. Mast height alone does not fix aisle width.",
      },
    ],
  },
  {
    slug: "fuel-type-electric-propane-diesel",
    name: "Fuel Type Guide: Electric vs. LP Propane vs. Diesel",
    title: "Electric vs Propane vs Diesel Forklift Guide for South Texas",
    description:
      "Compare electric, LP propane, and diesel forklifts for Brownsville warehouses, cold storage, yards, and South Texas heat. Choose fuel by duty cycle, ventilation, and runtime.",
    summary:
      "Fuel is an operating decision. Electric fits indoor air and cold rooms. LP covers mixed warehouse duty. Diesel belongs outdoors on yards, jobsites, and high-capacity trucks.",
    sections: [
      {
        heading: "Electric forklifts",
        paragraphs: [
          "Electric trucks are the indoor choice when emissions, noise, or food-grade rules matter. They are standard for reach trucks and many cold-storage fleets. They need a charger, a suitable circuit, and a charging window or spare battery plan.",
          "South Texas heat reduces battery performance and can shorten runtime on heavy cycles. Cold rooms create the opposite problem: batteries charge and discharge differently when cold, and condensation attacks electrical components on trucks that are not cold-rated. If the unit will live in a cooler, request a cold-storage package rather than a standard electric warehouse truck.",
        ],
        bullets: [
          "Best for: indoor warehouses, cold storage, food and air-quality limits",
          "Needs: charger, electrical circuit, charging plan",
          "Watch: heat-related runtime, freezer packages, floor condition",
        ],
      },
      {
        heading: "LP propane forklifts",
        paragraphs: [
          "LP propane is the most common fuel for mixed warehouse duty in Brownsville. A cylinder swap is faster than a battery charge, and one truck can work the dock, the rack, and a short outdoor apron. LP still produces exhaust, so ventilation and indoor air rules still apply.",
          "Plan cylinder logistics. A multi-shift rental needs spare cylinders or a swap process. Heat is less of a runtime problem than with batteries, but operators still need shade, water, and a truck that is maintained for Gulf Coast summers.",
        ],
      },
      {
        heading: "Diesel forklifts",
        paragraphs: [
          "Diesel is the outdoor fuel for yards, ports, jobsites, rough-terrain forklifts, telehandlers, and high-capacity trucks. It is the wrong default for a closed warehouse with limited ventilation. If a diesel truck must enter a building, confirm door openings, ventilation, and site rules first.",
          "Diesel units handle heat and long outdoor cycles better than small electric warehouse trucks, but they still need daily checks, fuel, and a surface that matches their tires.",
        ],
      },
      {
        heading: "A practical selection rule for Valley sites",
        paragraphs: [
          "If the truck never leaves a ventilated indoor floor and charging is available, start with electric. If the truck works docks and short outdoor moves, start with LP. If the truck lives outdoors or must lift well above warehouse capacities, start with diesel. Then adjust for cold storage, food rules, and shift length.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can an LP forklift work indoors in Brownsville warehouses?",
        answer:
          "Often yes, with adequate ventilation and site rules. Food, pharma, or strict indoor-air buildings may require electric instead.",
      },
      {
        question: "Why do electric forklifts lose runtime in South Texas heat?",
        answer:
          "Heat, heavy cycles, and aging batteries reduce available runtime. Plan charging, spare batteries, or a second truck for multi-shift peaks.",
      },
      {
        question: "Should a port yard rental be electric?",
        answer:
          "Usually no. Port yards and high-capacity outdoor work are diesel pneumatic applications. Electric belongs in indoor terminal buildings with sound floors.",
      },
    ],
  },
  {
    slug: "osha-jobsite-delivery-checklist",
    name: "OSHA & Jobsite Delivery Checklist",
    title: "OSHA Forklift Jobsite Delivery Checklist for Brownsville Sites",
    description:
      "A commercial checklist for receiving a rental forklift on a Brownsville warehouse, port, or construction site. Covers OSHA operator duties, delivery inspection, and site readiness.",
    summary:
      "A rental delivery is not an OSHA training program. The employer still owns operator qualification, daily inspection, and site rules. Use this checklist before the truck arrives.",
    sections: [
      {
        heading: "What OSHA expects from the employer",
        paragraphs: [
          "OSHA's powered industrial truck standard, 29 CFR 1910.178, puts operator training and evaluation on the employer. A rental invoice does not certify an operator. Before a rented forklift works, the employer should confirm that each operator is trained and evaluated on the type of truck being used, including any attachment that changes how the truck handles.",
          "This page is a practical receiving checklist, not legal advice. Construction sites may also fall under 29 CFR 1926.602. Site safety staff should apply the rules that match the workplace.",
        ],
      },
      {
        heading: "Before the delivery truck arrives",
        paragraphs: [
          "Confirm the rental matches the work: capacity, mast, tires, fuel, and attachments. Confirm a receiving contact will be on site. Clear a delivery path that can take the transport vehicle and the forklift. For port, airport, and energy sites, confirm gate lists and credentials.",
        ],
        bullets: [
          "Match capacity, load center, and attachments to the heaviest pick",
          "Confirm indoor vs. outdoor duty and tire type",
          "Confirm fuel or charger availability",
          "Name a receiving supervisor and phone number",
          "Clear overhead and ground-path obstructions",
          "Confirm operator evaluations for this truck type",
        ],
      },
      {
        heading: "At delivery: walk the unit",
        paragraphs: [
          "Walk the truck with the driver or technician. Check data plate capacity, forks, mast, tires, leaks, horn, lights, backup alarm, seat belt, and hour meter. For electric units, confirm the charger and battery. For LP, confirm the cylinder is secured. For diesel, confirm fuel and that the unit is appropriate for the ventilation of any indoor area.",
          "Record existing damage before the transport leaves. Note hour-meter reading. If the truck does not match the request, stop and call before it is put to work.",
        ],
      },
      {
        heading: "Daily operation on the rental",
        paragraphs: [
          "Operators should complete a pre-shift inspection, wear required PPE, and follow site traffic rules. Do not exceed the data plate, especially after adding an attachment. Keep pedestrians clear. On jobsites, respect wind, slope, and exclusion zones. Report defects and take the truck out of service rather than 'finishing the shift' on a known fault.",
        ],
      },
      {
        heading: "At pickup",
        paragraphs: [
          "Have the unit accessible, fueled or charged as the contract requires, and free of site debris. Note any new damage. Return attachments and chargers with the truck. A clean pickup avoids extra charges and keeps the next customer from inheriting a missing charger.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does a forklift rental include OSHA operator certification?",
        answer:
          "No. The employer is responsible for training and evaluating operators on the truck type in use. Delivery may include a familiarization walk-around, which is not a substitute for the employer's program.",
      },
      {
        question: "What should I inspect when a rental forklift arrives?",
        answer:
          "Data plate, forks, mast, tires, leaks, safety devices, hour meter, fuel or battery, charger if electric, and any existing damage. Confirm the truck matches the requested capacity and attachments.",
      },
      {
        question: "Can an untrained temporary worker operate a rental forklift?",
        answer:
          "No. Operators must be trained and evaluated. Temporary status does not waive OSHA's powered industrial truck requirements.",
      },
    ],
  },
];

export function getGuide(slug: string) {
  return GUIDES.find((item) => item.slug === slug);
}
