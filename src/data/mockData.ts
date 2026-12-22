export type ProjectCategory = "Solar PV" | "Wind" | "Hydro" | "Geothermal" | "Hybrid";
export type ProjectStatus = "Operational" | "Under Construction" | "Development";

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  location: string;
  province: string;
  capacity: string;
  capacityMW: number;
  year: string;
  image: string;
  gallery: string[];
  description: string;
  overview: string[];
  specs: { label: string; value: string }[];
  highlights: string[];
  client: string;
  duration: string;
}

export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  author: string;
  featured?: boolean;
  content: string[];
  tags: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Operations" | "Construction" | "Corporate" | "Community";
  image: string;
  location: string;
  date: string;
}

const img = (id: string, w = 1600) => `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;

export const projects: Project[] = [
  {
    id: "1",
    slug: "sorong-solar-park",
    title: "Sorong Solar Park",
    category: "Solar PV",
    status: "Operational",
    location: "Sorong, Southwest Papua",
    province: "Southwest Papua",
    capacity: "120 MWp",
    capacityMW: 120,
    year: "2024",
    image: img("photo-1509391366360-2e959784a276"),
    gallery: [img("photo-1509391366360-2e959784a276"), img("photo-1508514177221-188b1cf16e9d"), img("photo-1613665813446-82a78c468a1d"), img("photo-1548337138-e87d889cc369")],
    description: "The largest solar PV facility in eastern Indonesia, delivering clean power to more than 180,000 homes across Sorong and surrounding districts.",
    overview: [
      "Sorong Solar Park is a 120 MWp utility-scale solar photovoltaic facility developed by PT. Sorong Energi Tbk. on 210 hectares of reclaimed land in the Sorong Special Economic Zone. The project was commissioned in two phases between 2022 and 2024, making it the largest single-site solar installation in Papua.",
      "The facility comprises 285,000 bifacial solar modules mounted on single-axis tracking systems that follow the sun from east to west, maximising energy yield in equatorial conditions. A 150 MWh battery energy storage system (BESS) smooths output and provides grid-forming services to the Sorong 150 kV interconnection.",
      "Beyond generation, the project created 640 local jobs during construction and 85 permanent positions. A community benefit programme funds scholarships, vocational training, and a 2 MWp rooftop programme for schools and clinics in the Sorong region."
    ],
    specs: [
      { label: "Installed Capacity", value: "120 MWp / 96 MWac" },
      { label: "Annual Generation", value: "198 GWh" },
      { label: "Solar Modules", value: "285,000 bifacial panels" },
      { label: "Battery Storage", value: "150 MWh BESS" },
      { label: "Land Area", value: "210 hectares" },
      { label: "Grid Connection", value: "150 kV Sorong Substation" },
      { label: "CO₂ Avoided", value: "142,000 tonnes / year" },
      { label: "Commercial Operation", value: "March 2024" },
    ],
    highlights: ["Largest solar park in eastern Indonesia", "First grid-forming BESS in Papua", "640 local construction jobs", "2 MWp community rooftop programme"],
    client: "PT PLN (Persero) — 30-year PPA",
    duration: "2021 – 2024",
  },
  {
    id: "2",
    slug: "waigeo-wind-farm",
    title: "Waigeo Wind Farm",
    category: "Wind",
    status: "Operational",
    location: "Waigeo Island, Raja Ampat",
    province: "Southwest Papua",
    capacity: "75 MW",
    capacityMW: 75,
    year: "2023",
    image: img("photo-1466611653911-95081537e5b7"),
    gallery: [img("photo-1466611653911-95081537e5b7"), img("photo-1532601224476-15c79f2f7a51"), img("photo-1592833159155-c62df1b65634"), img("photo-1473341304170-971dccb5ac1e")],
    description: "A coastal wind farm harnessing the steady trade winds of the Banda Sea to power Raja Ampat's tourism gateway and island communities.",
    overview: [
      "Waigeo Wind Farm consists of 18 wind turbines with a total capacity of 75 MW, sited along the wind-exposed northern ridge of Waigeo Island. The site was selected after a three-year wind measurement campaign recorded average wind speeds of 8.4 m/s at hub height.",
      "Each turbine stands 110 metres tall with a 58-metre rotor, optimised for tropical storm conditions and high humidity. The farm connects to the Waisai grid via a 12 km submarine cable and a new 70 kV transmission line, displacing diesel generation that previously supplied the islands.",
      "The project includes a bird-migration monitoring programme conducted with local universities and a marine survey to protect Raja Ampat's coral ecosystems during cable installation."
    ],
    specs: [
      { label: "Installed Capacity", value: "75 MW" },
      { label: "Turbines", value: "18 × 4.2 MW" },
      { label: "Hub Height", value: "110 metres" },
      { label: "Capacity Factor", value: "38.2%" },
      { label: "Annual Generation", value: "251 GWh" },
      { label: "Homes Powered", value: "42,000 households" },
      { label: "CO₂ Avoided", value: "178,000 tonnes / year" },
      { label: "Commercial Operation", value: "November 2023" },
    ],
    highlights: ["First utility-scale wind farm in Papua", "Displaces 100% of Waisai diesel generation", "Submarine cable to Waisai grid", "Bird & marine monitoring programme"],
    client: "PT PLN (Persero) — 25-year PPA",
    duration: "2020 – 2023",
  },
  {
    id: "3",
    slug: "klassen-river-hydro",
    title: "Klassen River Hydroelectric Plant",
    category: "Hydro",
    status: "Operational",
    location: "Klassen River, Sorong Regency",
    province: "Southwest Papua",
    capacity: "88 MW",
    capacityMW: 88,
    year: "2022",
    image: img("photo-1467533003447-e295ff1b0435"),
    gallery: [img("photo-1467533003447-e295ff1b0435"), img("photo-1437482078695-73f5ca6c96e2"), img("photo-1497436072909-60f360e1d4b1"), img("photo-1473341304170-971dccb5ac1e")],
    description: "A run-of-river hydroelectric plant on the Klassen River providing baseload renewable power and flood regulation for the Sorong valley.",
    overview: [
      "Klassen River Hydroelectric Plant is an 88 MW run-of-river facility with a 42-metre concrete gravity dam, a 6.8 km headrace tunnel, and three vertical Francis turbines. The plant operates with minimal reservoir storage, preserving the river's natural flow regime.",
      "The project was designed with the Moi tribe of the Sorong valley, whose customary land surrounds the site. A benefit-sharing agreement allocates 1.5% of gross revenue to a community development fund, and the plant's environmental management plan maintains fish-passage facilities and downstream flow guarantees.",
      "Klassen River HPP now supplies approximately 40% of Sorong City's electricity and provides flood attenuation for downstream settlements during the wet season."
    ],
    specs: [
      { label: "Installed Capacity", value: "88 MW" },
      { label: "Turbines", value: "3 × Francis vertical" },
      { label: "Dam Height", value: "42 metres" },
      { label: "Headrace Tunnel", value: "6.8 km" },
      { label: "Annual Generation", value: "412 GWh" },
      { label: "Reservoir Area", value: "38 hectares" },
      { label: "CO₂ Avoided", value: "295,000 tonnes / year" },
      { label: "Commercial Operation", value: "June 2022" },
    ],
    highlights: ["Run-of-river design — minimal reservoir", "Moi tribe benefit-sharing agreement", "Fish-passage & flow guarantees", "Flood attenuation for Sorong valley"],
    client: "PT PLN (Persero) — 30-year PPA",
    duration: "2018 – 2022",
  },
  {
    id: "4",
    slug: "sorong-geothermal-field",
    title: "Sorong Geothermal Field",
    category: "Geothermal",
    status: "Under Construction",
    location: "Sorong Regency, Southwest Papua",
    province: "Southwest Papua",
    capacity: "110 MW",
    capacityMW: 110,
    year: "2026",
    image: img("photo-1521618755572-156ae0cdd74d"),
    gallery: [img("photo-1521618755572-156ae0cdd74d"), img("photo-1518709268805-4e9042af9f23"), img("photo-1516937941344-00b4e0337589"), img("photo-1504328345606-18bbc8c9d7d1")],
    description: "A greenfield geothermal development tapping a high-enthalpy volcanic resource to deliver 24/7 baseload power to the Sorong grid.",
    overview: [
      "The Sorong Geothermal Field is a 110 MW development based on a high-enthalpy resource confirmed by five exploration wells drilled between 2021 and 2023. Reservoir modelling indicates a sustainable steam supply for a 30-year concession.",
      "Phase 1 (55 MW) is under construction, comprising a condensing power plant, steam gathering system, and reinjection wells. The plant uses air-cooled condensers to conserve water in the surrounding forest catchment.",
      "Once fully operational, the field will provide the Sorong grid with its first source of firm renewable baseload, complementing the variable output of solar and wind assets in the company's portfolio."
    ],
    specs: [
      { label: "Installed Capacity", value: "110 MW (Phase 1: 55 MW)" },
      { label: "Exploration Wells", value: "5 wells, 2,400 m avg. depth" },
      { label: "Resource Temperature", value: "285°C at reservoir" },
      { label: "Plant Type", value: "Condensing, air-cooled" },
      { label: "Concession Term", value: "30 years" },
      { label: "Expected COD", value: "Q4 2026 (Phase 1)" },
      { label: "CO₂ Avoided", value: "390,000 tonnes / year" },
      { label: "Status", value: "Under Construction" },
    ],
    highlights: ["High-enthalpy resource confirmed", "Air-cooled condensers conserve water", "First firm renewable baseload in Sorong", "30-year geothermal concession"],
    client: "Ministry of Energy & Mineral Resources",
    duration: "2024 – 2026",
  },
  {
    id: "5",
    slug: "fakfak-hybrid-energy",
    title: "Fakfak Hybrid Energy Complex",
    category: "Hybrid",
    status: "Under Construction",
    location: "Fakfak, West Papua",
    province: "West Papua",
    capacity: "64 MW",
    capacityMW: 64,
    year: "2026",
    image: img("photo-1548337138-e87d889cc369"),
    gallery: [img("photo-1548337138-e87d889cc369"), img("photo-1509391366360-2e959784a276"), img("photo-1466611653911-95081537e5b7"), img("photo-1508514177221-188b1cf16e9d")],
    description: "An integrated solar, wind, and battery complex designed to retire Fakfak's diesel fleet and deliver a fully renewable isolated grid.",
    overview: [
      "Fakfak Hybrid Energy Complex combines 40 MWp of solar PV, 24 MW of wind, and a 60 MWh battery storage system in a single integrated plant. An advanced energy management system balances the three sources in real time to maintain grid stability without diesel support.",
      "The complex replaces five diesel power stations that have served Fakfak for decades. Fuel savings of approximately 18 million litres per year will fund a tariff reduction programme for low-income households.",
      "Construction began in early 2025 with 380 workers, 70% recruited from Fakfak Regency. The project includes a new 30 kV distribution network upgrade and smart metering for 12,000 customers."
    ],
    specs: [
      { label: "Solar Capacity", value: "40 MWp" },
      { label: "Wind Capacity", value: "24 MW (6 turbines)" },
      { label: "Battery Storage", value: "60 MWh" },
      { label: "Diesel Retired", value: "5 stations, 18M litres/yr saved" },
      { label: "Customers Served", value: "12,000 households" },
      { label: "Expected COD", value: "Q2 2026" },
      { label: "CO₂ Avoided", value: "96,000 tonnes / year" },
      { label: "Status", value: "Under Construction" },
    ],
    highlights: ["Fully renewable isolated grid", "Retires 5 diesel stations", "Real-time hybrid energy management", "Tariff reduction for low-income households"],
    client: "PT PLN (Persero) — 25-year PPA",
    duration: "2025 – 2026",
  },
  {
    id: "6",
    slug: "manokwari-solar-rooftop",
    title: "Manokwari Solar Rooftop Programme",
    category: "Solar PV",
    status: "Operational",
    location: "Manokwari, West Papua",
    province: "West Papua",
    capacity: "18 MWp",
    capacityMW: 18,
    year: "2024",
    image: img("photo-1613665813446-82a78c468a1d"),
    gallery: [img("photo-1613665813446-82a78c468a1d"), img("photo-1545558014-8692077e9b5c"), img("photo-1509391366360-2e959784a276"), img("photo-1508514177221-188b1cf16e9d")],
    description: "A distributed rooftop solar programme across 240 public buildings in Manokwari, cutting government electricity costs and emissions.",
    overview: [
      "The Manokwari Solar Rooftop Programme has installed 18 MWp of rooftop solar across 240 schools, hospitals, government offices, and markets in Manokwari. Each site uses a standardised 75 kWp design with remote monitoring and net-metering through the PLN grid.",
      "The programme is financed through a blended structure of green bonds and provincial budget allocations, with savings shared between the provincial government and the communities hosting the installations.",
      "A local installer academy has trained 120 technicians from Manokwari to maintain the fleet, creating a sustainable local solar industry."
    ],
    specs: [
      { label: "Installed Capacity", value: "18 MWp" },
      { label: "Buildings", value: "240 public buildings" },
      { label: "Standard Design", value: "75 kWp per site" },
      { label: "Annual Generation", value: "26 GWh" },
      { label: "Government Savings", value: "Rp 38 billion / year" },
      { label: "Technicians Trained", value: "120 local installers" },
      { label: "CO₂ Avoided", value: "19,000 tonnes / year" },
      { label: "Commercial Operation", value: "August 2024" },
    ],
    highlights: ["240 public buildings solarised", "Rp 38B annual government savings", "Local installer academy", "Green bond financing"],
    client: "Provincial Government of West Papua",
    duration: "2022 – 2024",
  },
  {
    id: "7",
    slug: "bintuni-wind-expansion",
    title: "Bintuni Wind Expansion",
    category: "Wind",
    status: "Development",
    location: "Bintuni Bay, West Papua",
    province: "West Papua",
    capacity: "150 MW",
    capacityMW: 150,
    year: "2028",
    image: img("photo-1532601224476-15c79f2f7a51"),
    gallery: [img("photo-1532601224476-15c79f2f7a51"), img("photo-1592833159155-c62df1b65634"), img("photo-1466611653911-95081537e5b7"), img("photo-1473341304170-971dccb5ac1e")],
    description: "A proposed 150 MW offshore-adjacent wind expansion in Bintuni Bay, currently in wind measurement and environmental permitting.",
    overview: [
      "Bintuni Wind Expansion is a 150 MW project proposed for the coastal ridge south of Bintuni Bay. A 24-month wind measurement campaign is under way, with preliminary data indicating capacity factors above 40%.",
      "The project is in the development stage, completing environmental impact assessment (AMDAL) and community consultation with the indigenous peoples of Bintuni Bay. Financial close is targeted for 2027, with commercial operation in 2028.",
      "If realised, Bintuni will become the largest wind farm in Indonesia and a cornerstone of the company's eastern Indonesia growth strategy."
    ],
    specs: [
      { label: "Planned Capacity", value: "150 MW" },
      { label: "Turbines (planned)", value: "30 × 5 MW" },
      { label: "Wind Measurement", value: "24-month campaign" },
      { label: "Preliminary CF", value: ">40%" },
      { label: "Permitting", value: "AMDAL in progress" },
      { label: "Target Financial Close", value: "2027" },
      { label: "Target COD", value: "2028" },
      { label: "Status", value: "Development" },
    ],
    highlights: ["Potentially Indonesia's largest wind farm", "Capacity factor above 40%", "Indigenous community consultation", "Target COD 2028"],
    client: "PT PLN (Persero) — indicative PPA",
    duration: "2025 – 2028",
  },
  {
    id: "8",
    slug: "ayamaru-hydro-cascade",
    title: "Ayamaru Hydro Cascade",
    category: "Hydro",
    status: "Development",
    location: "Ayamaru, Maybrat Regency",
    province: "Southwest Papua",
    capacity: "132 MW",
    capacityMW: 132,
    year: "2029",
    image: img("photo-1437482078695-73f5ca6c96e2"),
    gallery: [img("photo-1437482078695-73f5ca6c96e2"), img("photo-1467533003447-e295ff1b0435"), img("photo-1497436072909-60f360e1d4b1"), img("photo-1473341304170-971dccb5ac1e")],
    description: "A two-plant hydro cascade on the Ayamaru River system, in feasibility study, designed to anchor a future industrial corridor.",
    overview: [
      "The Ayamaru Hydro Cascade comprises two run-of-river plants totalling 132 MW on the Ayamaru River in Maybrat Regency. Feasibility studies are under way, including hydrological modelling, geotechnical investigation, and social baseline surveys.",
      "The cascade is designed to provide firm power for a planned green industrial corridor — including a mineral processing hub and a green hydrogen pilot — while supplying the Ayamaru grid.",
      "A strategic environmental assessment is being conducted with provincial authorities to ensure the cascade aligns with regional land-use and conservation plans."
    ],
    specs: [
      { label: "Planned Capacity", value: "132 MW (2 plants)" },
      { label: "Design", value: "Run-of-river cascade" },
      { label: "Feasibility Stage", value: "Hydrology & geotech" },
      { label: "Industrial Offtake", value: "Green industrial corridor" },
      { label: "Target COD", value: "2029" },
      { label: "Status", value: "Development" },
    ],
    highlights: ["Two-plant run-of-river cascade", "Anchors green industrial corridor", "Strategic environmental assessment", "Target COD 2029"],
    client: "Provincial Government of Southwest Papua",
    duration: "2024 – 2029",
  },
  {
    id: "9",
    slug: "sorong-port-hybrid",
    title: "Sorong Port Hybrid Microgrid",
    category: "Hybrid",
    status: "Operational",
    location: "Sorong Port, Southwest Papua",
    province: "Southwest Papua",
    capacity: "12 MW",
    capacityMW: 12,
    year: "2023",
    image: img("photo-1508514177221-188b1cf16e9d"),
    gallery: [img("photo-1508514177221-188b1cf16e9d"), img("photo-1548337138-e87d889cc369"), img("photo-1613665813446-82a78c468a1d"), img("photo-1509391366360-2e959784a276")],
    description: "A solar-plus-storage microgrid powering Sorong Port's cranes, cold storage, and shore power for berthed vessels.",
    overview: [
      "The Sorong Port Hybrid Microgrid supplies 12 MW of renewable power to Sorong Port, covering container cranes, refrigerated warehouses, and shore-side power for vessels — eliminating the need for ships to run auxiliary diesel generators at berth.",
      "The system combines 8 MWp of solar PV on port warehouse roofs with a 20 MWh battery and a connection to the Sorong grid for backup. It reduces port emissions by 9,400 tonnes per year.",
      "The microgrid is operated under a 15-year concession with the port authority and serves as a showcase for green port infrastructure in eastern Indonesia."
    ],
    specs: [
      { label: "Solar Capacity", value: "8 MWp (warehouse roofs)" },
      { label: "Battery Storage", value: "20 MWh" },
      { label: "Total Supply", value: "12 MW" },
      { label: "Shore Power", value: "4 berths equipped" },
      { label: "CO₂ Avoided", value: "9,400 tonnes / year" },
      { label: "Concession", value: "15 years" },
      { label: "Commercial Operation", value: "September 2023" },
    ],
    highlights: ["Shore power for berthed vessels", "Green port showcase", "8 MWp warehouse rooftop solar", "9,400 t CO₂ avoided annually"],
    client: "PT Pelabuhan Indonesia (Pelindo) — concession",
    duration: "2022 – 2023",
  },
];

export const newsItems: NewsItem[] = [
  {
    id: "1",
    slug: "sorong-solar-park-commercial-operation",
    title: "Sorong Solar Park Begins Commercial Operation at Full 120 MWp Capacity",
    category: "Company News",
    date: "March 18, 2024",
    readTime: "4 min read",
    excerpt: "PT. Sorong Energi Tbk. today announced that Phase 2 of the Sorong Solar Park has completed commissioning, bringing the facility to its full 120 MWp nameplate capacity and supplying clean power to more than 180,000 homes.",
    image: img("photo-1509391366360-2e959784a276"),
    author: "Corporate Communications",
    featured: true,
    tags: ["Solar PV", "Commercial Operation", "Sorong"],
    content: [
      "PT. Sorong Energi Tbk. today announced that Phase 2 of the Sorong Solar Park has completed commissioning, bringing the facility to its full 120 MWp nameplate capacity. The milestone was marked by a ceremony attended by the Minister of Energy and Mineral Resources, the Governor of Southwest Papua, and representatives of PT PLN (Persero).",
      "The 120 MWp facility now supplies approximately 198 GWh of renewable electricity per year to the Sorong grid, displacing coal and diesel generation and avoiding an estimated 142,000 tonnes of CO₂ emissions annually. The plant's 150 MWh battery storage system provides grid-forming services that have improved voltage stability across the Sorong 150 kV network.",
      "\"Sorong Solar Park demonstrates what is possible when Indonesian capital, engineering, and community partnership come together,\" said the Company's President Director. \"This is the largest solar facility in eastern Indonesia, and it is only the beginning of our Papua growth strategy.\"",
      "The project created 640 local construction jobs and now employs 85 permanent staff. A community benefit programme funds scholarships for 200 students and a 2 MWp rooftop solar programme for schools and clinics in the Sorong region. The facility operates under a 30-year power purchase agreement with PT PLN (Persero).",
      "With Sorong Solar Park at full capacity, PT. Sorong Energi's operating portfolio now exceeds 380 MW across solar, wind, and hydro assets in Papua and West Papua."
    ],
  },
  {
    id: "2",
    slug: "sorong-energi-q3-2025-results",
    title: "PT. Sorong Energi Records Strong Q3 2025 Results on Growing Renewable Portfolio",
    category: "Financial",
    date: "October 28, 2025",
    readTime: "3 min read",
    excerpt: "Revenue rose 24% year-on-year to Rp 1.42 trillion as new solar and wind assets reached full operation, while the Company announced a dividend of Rp 86 per share.",
    image: img("photo-1486406146926-c627a92ad1ab"),
    author: "Investor Relations",
    tags: ["Financial Results", "Dividend", "IDX"],
    content: [
      "PT. Sorong Energi Tbk. (IDX: SORO) today announced its financial results for the third quarter of 2025, reporting revenue of Rp 1.42 trillion, up 24% year-on-year, driven by the full commercial operation of Sorong Solar Park and Waigeo Wind Farm.",
      "Operating profit increased 31% to Rp 612 billion, with an operating margin of 43%. Net profit attributable to shareholders reached Rp 438 billion. The Company's balance sheet remains strong, with a net debt-to-EBITDA ratio of 2.1x and Rp 890 billion in cash and equivalents.",
      "The Board of Directors declared an interim dividend of Rp 86 per share, payable on 15 December 2025, reflecting the Company's commitment to returning value to shareholders while funding its growth pipeline.",
      "Management reaffirmed the full-year 2025 guidance and provided an update on the construction pipeline, including the Sorong Geothermal Field Phase 1 and the Fakfak Hybrid Energy Complex, both on schedule for 2026 commissioning."
    ],
  },
  {
    id: "3",
    slug: "fakfak-hybrid-groundbreaking",
    title: "Groundbreaking Ceremony Held for Fakfak Hybrid Energy Complex",
    category: "Projects",
    date: "February 12, 2025",
    readTime: "4 min read",
    excerpt: "The 64 MW hybrid complex will retire five diesel stations in Fakfak and deliver a fully renewable isolated grid serving 12,000 households by mid-2026.",
    image: img("photo-1548337138-e87d889cc369"),
    author: "Project Development Team",
    tags: ["Hybrid", "Fakfak", "Groundbreaking"],
    content: [
      "PT. Sorong Energi Tbk. held a groundbreaking ceremony in Fakfak Regency for the Fakfak Hybrid Energy Complex, a 64 MW integrated solar, wind, and battery facility that will retire the region's five ageing diesel power stations.",
      "The complex combines 40 MWp of solar PV, 24 MW of wind generation, and a 60 MWh battery storage system managed by an advanced energy management system. Once operational in mid-2026, it will supply 12,000 households with fully renewable electricity and save approximately 18 million litres of diesel per year.",
      "Construction will employ 380 workers, 70% recruited from Fakfak Regency. The project also includes a 30 kV distribution network upgrade and smart metering for all customers in the Fakfak grid area.",
      "\"Fakfak will become one of Indonesia's first fully renewable isolated grids,\" said the Company's Director of Operations. \"The fuel savings will directly fund a tariff reduction programme for low-income households — a tangible benefit for the community from day one.\""
    ],
  },
  {
    id: "4",
    slug: "geothermal-exploration-results",
    title: "Sorong Geothermal Exploration Confirms High-Enthalpy Resource",
    category: "Projects",
    date: "June 30, 2025",
    readTime: "5 min read",
    excerpt: "Five exploration wells have confirmed a 285°C reservoir capable of sustaining 110 MW of geothermal generation for 30 years, de-risking Phase 1 construction.",
    image: img("photo-1521618755572-156ae0cdd74d"),
    author: "Subsurface Team",
    tags: ["Geothermal", "Exploration", "Sorong"],
    content: [
      "PT. Sorong Energi Tbk. announced the results of its geothermal exploration programme in Sorong Regency, confirming a high-enthalpy resource with reservoir temperatures of 285°C. Five exploration wells, drilled to an average depth of 2,400 metres, have delineated a resource capable of sustaining 110 MW of generation over a 30-year concession.",
      "The results de-risk Phase 1 construction, which is under way and on schedule for commissioning in the fourth quarter of 2026. The 55 MW Phase 1 plant will use air-cooled condensers to conserve water in the surrounding forest catchment.",
      "Geothermal provides firm, weather-independent baseload power — a critical complement to the Company's solar and wind portfolio. Once the full 110 MW field is operational, it will avoid approximately 390,000 tonnes of CO₂ emissions per year.",
      "The Company holds a 30-year geothermal concession from the Ministry of Energy and Mineral Resources and has signed a power purchase agreement with PT PLN (Persero) for the full field output."
    ],
  },
  {
    id: "5",
    slug: "community-solar-schools-programme",
    title: "Sorong Energi Launches Community Solar for Schools Programme",
    category: "CSR & Community",
    date: "August 15, 2025",
    readTime: "3 min read",
    excerpt: "The programme will install rooftop solar on 60 schools and clinics across Sorong Regency, cutting electricity costs and funding STEM scholarships for 200 students.",
    image: img("photo-1509062522246-3755977927d7"),
    author: "Community Development Team",
    tags: ["CSR", "Education", "Community"],
    content: [
      "PT. Sorong Energi Tbk. today launched its Community Solar for Schools programme, which will install rooftop solar PV systems on 60 schools and health clinics across Sorong Regency over the next 18 months.",
      "Each site will receive a standardised 50 kWp installation with remote monitoring, reducing electricity costs by up to 70% and providing reliable power for lighting, computers, and medical equipment. The programme builds on the Company's earlier 2 MWp community rooftop initiative.",
      "The programme also funds STEM scholarships for 200 students from Sorong Regency and a vocational training partnership with the Sorong Polytechnic to train local solar technicians.",
      "\"Energy access transforms education,\" said the Company's Head of Community Development. \"Reliable power means evening study, functioning science labs, and refrigerated vaccines. This programme is about opportunity as much as electricity.\""
    ],
  },
  {
    id: "6",
    slug: "waigeo-wind-first-year-performance",
    title: "Waigeo Wind Farm Exceeds Performance Targets in First Year of Operation",
    category: "Operations",
    date: "December 5, 2024",
    readTime: "4 min read",
    excerpt: "The 75 MW wind farm achieved a 38.2% capacity factor in its first year, generating 251 GWh and fully displacing diesel generation in the Waisai grid.",
    image: img("photo-1466611653911-95081537e5b7"),
    author: "Operations Team",
    tags: ["Wind", "Operations", "Waigeo"],
    content: [
      "Waigeo Wind Farm has completed its first full year of operation, exceeding performance targets with a 38.2% capacity factor and 251 GWh of generation — 8% above the P50 forecast used in project financing.",
      "The 75 MW facility has fully displaced diesel generation in the Waisai grid, eliminating approximately 178,000 tonnes of CO₂ emissions and saving an estimated Rp 210 billion in fuel costs since commissioning.",
      "Availability across the 18-turbine fleet averaged 97.4%, supported by a local maintenance team of 32 technicians based in Waisai. The farm's bird-migration monitoring programme, conducted with local universities, has recorded no significant impacts on migratory species.",
      "The results validate the Company's wind resource assessment methodology and strengthen the case for the proposed 150 MW Bintuni Wind Expansion, currently in development."
    ],
  },
  {
    id: "7",
    slug: "green-bond-issuance",
    title: "Sorong Energi Issues Rp 1.2 Trillion Green Bond to Fund Papua Expansion",
    category: "Financial",
    date: "September 9, 2025",
    readTime: "3 min read",
    excerpt: "The oversubscribed offering will fund the Sorong Geothermal Field, Fakfak Hybrid Complex, and the Bintuni Wind Expansion pipeline.",
    image: img("photo-1611974789855-9c2a0a7236a3"),
    author: "Investor Relations",
    tags: ["Green Bond", "Financing", "IDX"],
    content: [
      "PT. Sorong Energi Tbk. has successfully issued a Rp 1.2 trillion green bond, oversubscribed 3.2 times, to fund the next phase of its Papua expansion. Proceeds will finance the Sorong Geothermal Field, the Fakfak Hybrid Energy Complex, and development of the Bintuni Wind Expansion.",
      "The bond, rated idA by Pefindo, carries a coupon of 7.85% and a tenor of five years. The offering attracted strong demand from domestic pension funds, insurance companies, and retail investors through the IDX e-IPO platform.",
      "The issuance aligns with the Company's Green Financing Framework, which was reviewed by an independent second-party opinion provider. All proceeds will be allocated to eligible renewable energy projects in accordance with the ASEAN Green Bond Standards.",
      "\"The oversubscription reflects investor confidence in Indonesia's renewable energy transition and in Sorong Energi's execution track record,\" said the Company's Chief Financial Officer."
    ],
  },
  {
    id: "8",
    slug: "klassen-hydro-flood-benefit",
    title: "Klassen River HPP Provides Flood Protection for Sorong Valley Communities",
    category: "CSR & Community",
    date: "January 22, 2025",
    readTime: "4 min read",
    excerpt: "During the 2024 wet season, the plant's flood attenuation capability protected 14 downstream villages from flooding while maintaining full generation.",
    image: img("photo-1467533003447-e295ff1b0435"),
    author: "Operations Team",
    tags: ["Hydro", "Flood Protection", "Community"],
    content: [
      "During the 2024 wet season, the Klassen River Hydroelectric Plant's flood attenuation capability protected 14 downstream villages in the Sorong valley from flooding, while maintaining full power generation throughout the peak flow period.",
      "The plant's run-of-river design with 38 hectares of reservoir storage allows operators to moderate peak flows, reducing downstream flood risk. Real-time hydrological monitoring and coordination with the Sorong Regency disaster management agency (BPBD) enabled early warnings for riverside communities.",
      "The plant operates under a benefit-sharing agreement with the Moi tribe, whose customary land surrounds the site. The community development fund has financed a clean water system, a village clinic, and scholarships since commercial operation in 2022.",
      "\"Klassen River HPP shows that well-designed hydro can serve both energy and community safety,\" said the Company's Director of Operations. \"We are proud to be a partner in the Sorong valley's resilience.\""
    ],
  },
];

export const galleryItems: GalleryItem[] = [
  { id: "1", title: "Sorong Solar Park — Aerial View", category: "Operations", image: img("photo-1509391366360-2e959784a276", 1200), location: "Sorong, Southwest Papua", date: "2024" },
  { id: "2", title: "Waigeo Wind Farm at Sunset", category: "Operations", image: img("photo-1466611653911-95081537e5b7", 1200), location: "Waigeo Island, Raja Ampat", date: "2023" },
  { id: "3", title: "Klassen River Dam", category: "Operations", image: img("photo-1467533003447-e295ff1b0435", 1200), location: "Klassen River, Sorong", date: "2022" },
  { id: "4", title: "Geothermal Steam Gathering", category: "Construction", image: img("photo-1521618755572-156ae0cdd74d", 1200), location: "Sorong Geothermal Field", date: "2025" },
  { id: "5", title: "Solar Module Installation", category: "Construction", image: img("photo-1508514177221-188b1cf16e9d", 1200), location: "Fakfak Hybrid Complex", date: "2025" },
  { id: "6", title: "Turbine Erection — Waigeo", category: "Construction", image: img("photo-1532601224476-15c79f2f7a51", 1200), location: "Waigeo Island", date: "2023" },
  { id: "7", title: "Head Office — Sorong", category: "Corporate", image: img("photo-1486406146926-c627a92ad1ab", 1200), location: "Sorong, Southwest Papua", date: "2024" },
  { id: "8", title: "Board & Management Meeting", category: "Corporate", image: img("photo-1556761175-b413da4baf72", 1200), location: "Jakarta Liaison Office", date: "2025" },
  { id: "9", title: "Community Solar — School Rooftop", category: "Community", image: img("photo-1613665813446-82a78c468a1d", 1200), location: "Manokwari, West Papua", date: "2024" },
  { id: "10", title: "Solar Technicians at Work", category: "Community", image: img("photo-1581094794329-c8112a89af12", 1200), location: "Sorong Regency", date: "2025" },
  { id: "11", title: "Control Room — Sorong Solar Park", category: "Operations", image: img("photo-1581092160562-40aa08e78837", 1200), location: "Sorong, Southwest Papua", date: "2024" },
  { id: "12", title: "Transmission Line Inspection", category: "Operations", image: img("photo-1473341304170-971dccb5ac1e", 1200), location: "Sorong–Waisai Corridor", date: "2024" },
  { id: "13", title: "Fakfak Site Preparation", category: "Construction", image: img("photo-1541888946425-d81bb19240f5", 1200), location: "Fakfak, West Papua", date: "2025" },
  { id: "14", title: "Stakeholder Forum — Moi Tribe", category: "Community", image: img("photo-1521737604893-d14cc237f11d", 1200), location: "Klassen River Valley", date: "2024" },
  { id: "15", title: "Investor Day — Jakarta", category: "Corporate", image: img("photo-1505373877841-8d25f7d46678", 1200), location: "Jakarta", date: "2025" },
  { id: "16", title: "Sorong Port Microgrid", category: "Operations", image: img("photo-1548337138-e87d889cc369", 1200), location: "Sorong Port", date: "2023" },
];

export const stats = [
  { value: 380, suffix: " MW", label: "Operating Capacity" },
  { value: 9, suffix: "", label: "Projects in Portfolio" },
  { value: 1250, suffix: " GWh", label: "Annual Generation" },
  { value: 890, suffix: " kt", label: "CO₂ Avoided / Year" },
];

export const businessUnits = [
  {
    id: "generation",
    title: "Power Generation",
    icon: "Zap",
    tagline: "Utility-scale renewable generation",
    description: "We develop, build, and operate utility-scale solar, wind, hydro, and geothermal power plants across eastern Indonesia, supplying clean electricity to the PLN grid under long-term power purchase agreements.",
    points: ["Solar PV — 138 MWp operating", "Wind — 75 MW operating", "Hydro — 88 MW operating", "Geothermal — 110 MW in construction"],
    image: img("photo-1509391366360-2e959784a276"),
  },
  {
    id: "transmission",
    title: "Transmission & Distribution",
    icon: "Network",
    tagline: "Grid infrastructure & interconnection",
    description: "Our transmission and distribution division builds and maintains the grid infrastructure that connects renewable generation to communities — including substations, transmission lines, and submarine cables.",
    points: ["150 kV & 70 kV transmission lines", "Submarine cable to Waisai grid", "Substation design & construction", "Grid stability & BESS integration"],
    image: img("photo-1473341304170-971dccb5ac1e"),
  },
  {
    id: "epc",
    title: "EPC & O&M Services",
    icon: "HardHat",
    tagline: "Engineering, procurement & construction",
    description: "From feasibility study to commercial operation, our EPC team delivers turnkey renewable energy projects. Our O&M division then operates and maintains assets for maximum availability and yield.",
    points: ["Turnkey EPC delivery", "24/7 asset monitoring & SCADA", "Local technician training", "97%+ fleet availability record"],
    image: img("photo-1541888946425-d81bb19240f5"),
  },
  {
    id: "services",
    title: "Energy Services & Storage",
    icon: "BatteryCharging",
    tagline: "Storage, microgrids & green solutions",
    description: "We provide battery energy storage, hybrid microgrids, rooftop solar, and shore power solutions for ports, industrial clients, and remote communities — accelerating the transition to clean, reliable energy.",
    points: ["Battery energy storage (BESS)", "Hybrid microgrids & island grids", "Rooftop solar programmes", "Green port & shore power"],
    image: img("photo-1613665813446-82a78c468a1d"),
  },
];

export const timeline = [
  { year: "2015", title: "Company Founded", text: "PT. Sorong Energi Tbk. is established in Sorong, Southwest Papua, with a mission to bring reliable renewable power to eastern Indonesia." },
  { year: "2018", title: "First Hydro Project", text: "Construction begins on the Klassen River Hydroelectric Plant — the Company's first utility-scale project." },
  { year: "2022", title: "Klassen River HPP Operational", text: "The 88 MW hydroelectric plant enters commercial operation, supplying 40% of Sorong City's electricity." },
  { year: "2023", title: "Waigeo Wind Farm & Sorong Port Microgrid", text: "The 75 MW Waigeo Wind Farm and 12 MW Sorong Port Hybrid Microgrid are commissioned." },
  { year: "2024", title: "Sorong Solar Park at Full Capacity", text: "Sorong Solar Park reaches its full 120 MWp capacity, becoming the largest solar facility in eastern Indonesia." },
  { year: "2025", title: "Geothermal & Hybrid Expansion", text: "Construction advances on the 110 MW Sorong Geothermal Field and 64 MW Fakfak Hybrid Energy Complex." },
  { year: "2026+", title: "Next Growth Phase", text: "Planned commissioning of geothermal and hybrid assets, with Bintuni Wind (150 MW) and Ayamaru Hydro (132 MW) in development." },
];

export const leadership = [
  { name: "Ir. Bambang Sutrisno", role: "President Director", image: img("photo-1560250097-0b93528c311a", 800), bio: "30 years in Indonesian power sector; former PLN executive." },
  { name: "Dr. Maria Yarangga", role: "Director of Operations", image: img("photo-1573496359142-b8d87734a5a2", 800), bio: "Renewable energy engineer; led Klassen River HPP delivery." },
  { name: "Andi Prasetyo, M.Sc.", role: "Chief Financial Officer", image: img("photo-1519085360753-af0119f7cbe7", 800), bio: "Infrastructure finance specialist; structured the green bond issuance." },
  { name: "Yohanes Krey", role: "Director of Community Development", image: img("photo-1507003211169-0a1dd7228f2d", 800), bio: "Sorong-born development practitioner; leads Moi tribe partnerships." },
];

export const faqs = [
  { q: "How can I submit a project proposal or partnership inquiry?", a: "Please use the contact form on this page or email business@sorongenergi.co.id. Our Project Development team reviews all proposals within 10 business days and will respond with next steps." },
  { q: "Does Sorong Energi sell electricity directly to consumers?", a: "No. As an independent power producer, we sell electricity to PT PLN (Persero) under long-term power purchase agreements. Retail electricity supply in Indonesia is provided by PLN." },
  { q: "How can investors access information about the Company?", a: "As a publicly listed company (IDX: SORO), we publish quarterly financial reports, annual reports, and corporate disclosures on our Investor Relations page and through the Indonesia Stock Exchange." },
  { q: "Are there career opportunities with Sorong Energi?", a: "Yes. We regularly recruit engineers, technicians, and community development staff. Visit our Careers section or send your CV to hrd@sorongenergi.co.id." },
  { q: "How does the Company engage with local communities?", a: "Community partnership is core to our model. Every project includes benefit-sharing agreements, local employment targets, and community development funds managed jointly with customary landowners." },
];

export const companyInfo = {
  name: "PT. Sorong Energi Tbk.",
  ticker: "IDX: SORO",
  address: "Jl. Ahmad Yani No. 88, Sorong, Southwest Papua 98414, Indonesia",
  jakartaOffice: "Menara Energi, Lt. 24, Jl. Jend. Sudirman Kav. 53, Jakarta 12190, Indonesia",
  phone: "+62 (951) 321-880",
  fax: "+62 (951) 321-881",
  email: "info@sorongenergi.co.id",
  businessEmail: "business@sorongenergi.co.id",
  investorEmail: "ir@sorongenergi.co.id",
  hours: "Monday – Friday, 08:00 – 17:00 WIB",
};
