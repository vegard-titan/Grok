export type PriceRow = {
  className: string;
  capacity: string;
  daily: string;
  weekly: string;
  monthly: string;
  notes: string;
};

export const PRICE_ROWS: PriceRow[] = [
  {
    className: "Electric pallet jack / walkie",
    capacity: "4,000–6,000 lb",
    daily: "$75–$140",
    weekly: "$220–$380",
    monthly: "$450–$850",
    notes: "Indoor warehouse and dock work",
  },
  {
    className: "Cushion warehouse forklift",
    capacity: "3,000–6,000 lb",
    daily: "$165–$275",
    weekly: "$520–$850",
    monthly: "$1,350–$2,200",
    notes: "Smooth floors, LP or electric",
  },
  {
    className: "Pneumatic warehouse / yard forklift",
    capacity: "5,000–8,000 lb",
    daily: "$195–$325",
    weekly: "$620–$980",
    monthly: "$1,600–$2,600",
    notes: "Mixed indoor/outdoor surfaces",
  },
  {
    className: "High-capacity pneumatic forklift",
    capacity: "10,000–15,000 lb",
    daily: "$325–$550",
    weekly: "$1,050–$1,750",
    monthly: "$2,800–$4,600",
    notes: "Steel, lumber, and heavy pallets",
  },
  {
    className: "Port / industrial high-capacity",
    capacity: "20,000–36,000+ lb",
    daily: "$650–$1,400",
    weekly: "$2,200–$4,800",
    monthly: "$6,000–$12,500",
    notes: "Availability and attachments drive price",
  },
  {
    className: "Rough-terrain straight-mast forklift",
    capacity: "5,000–12,000 lb",
    daily: "$275–$475",
    weekly: "$900–$1,500",
    monthly: "$2,400–$4,000",
    notes: "Jobsite dirt, gravel, and uneven pads",
  },
  {
    className: "Telehandler",
    capacity: "5,000–12,000 lb",
    daily: "$350–$650",
    weekly: "$1,150–$2,100",
    monthly: "$3,000–$5,400",
    notes: "Reach and lift height change the rate",
  },
  {
    className: "Reach truck / narrow-aisle",
    capacity: "3,000–4,500 lb",
    daily: "$185–$310",
    weekly: "$580–$950",
    monthly: "$1,500–$2,500",
    notes: "Electric; cold-storage packages cost more",
  },
];

export const PRICING_FAQS = [
  {
    question: "Are these Brownsville forklift rental prices guaranteed quotes?",
    answer:
      "No. The figures on this page are typical U.S. commercial market ranges for planning. Actual Brownsville and Rio Grande Valley rates depend on capacity, mast, fuel, attachments, delivery distance, rental length, and current fleet availability. Submit a quote request for a job-specific number.",
  },
  {
    question: "What usually sits outside the base rental rate?",
    answer:
      "Delivery and pickup, fuel or charging, damage waiver, environmental fees, after-hours dispatch, and specialty attachments are commonly billed separately. Port, LNG, and remote jobsite deliveries can add mileage or escort requirements.",
  },
  {
    question: "Is monthly rental cheaper than stacking weekly rates?",
    answer:
      "Usually yes. A 28-day or calendar-month rate is typically well below four weekly invoices for the same truck. If the unit will stay on site longer than three weeks, ask for a monthly or project rate up front.",
  },
  {
    question: "Do you rent to commercial accounts only?",
    answer:
      "This desk is built for commercial, industrial, construction, port, and warehouse users. Have a company name, jobsite address, insurance contact, and the load details ready when you request equipment.",
  },
];
