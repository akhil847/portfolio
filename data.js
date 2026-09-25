// All site content lives here. Edit this file to update the portfolio;
// the page renders itself from these values.

export const profile = {
  name: "Sai Akhil Yeluri",
  shortName: "Akhil",
  roles: [
    "Senior SAP BTP & Integration Engineer",
    "Event-Driven Architect",
    "Cloud Integration Lead",
    "Full-Stack & AI Builder",
  ],
  tagline:
    "I connect the systems that run global businesses. 9+ years integrating SAP S/4HANA with the world around it.",
  location: "Jersey City, NJ",
  focus: ["SAP Integration Suite", "SAP CAP", "Event-Driven Architecture", "Node.js", "S/4HANA"],
  photo: "", // e.g. "assets/me.jpg". Leave empty to show your initials.
  resume: "", // e.g. "assets/resume.pdf". Leave empty to hide the resume buttons.
  links: {
    email: "saiakhil3105@gmail.com",
    linkedin: "https://www.linkedin.com/in/akhil-y/",
    github: "https://github.com/akhil847",
  },
};

export const about = {
  paragraphs: [
    "I'm a Senior SAP BTP & Integration Engineer with 9+ years of delivering enterprise integrations for global leaders across automotive, pharma, CPG, energy and retail, including Ford, Pfizer, Reliance and KIND Snacks.",
    "My work lives where systems meet: S/4HANA migrations, clean-core extensibility with SAP CAP, event-driven architectures on Solace, Kafka and Event Mesh, and EDI frameworks that keep inventory and money in sync across supply chains. I've led migrations of hundreds of interfaces from legacy middleware to SAP Integration Suite.",
    "Outside the enterprise world I keep building with Node.js, JavaScript and AI tools, because the best integrations come from engineers who still love to code.",
  ],
  stats: [
    { value: "9+", label: "Years in integration" },
    { value: "300+", label: "Interfaces migrated" },
    { value: "6", label: "Global enterprise clients" },
  ],
};

export const experience = [
  {
    role: "Senior SAP BTP Lead Engineer",
    company: "KIND Snacks",
    period: "Aug 2025 — Present",
    location: "New York, NY",
    points: [
      "Lead the integration workstream for Project Propel, unifying three business units (KIND, Nature's Bakery, Trü Frü) onto one shared S/4HANA Public Cloud tenant.",
      "Directing the migration of 150+ interfaces from legacy JD Edwards to S/4HANA Public Cloud.",
      "Architected a high-scale EDI framework with TrueCommerce for retail (850/855/856/810) and logistics (940/945/947) flows with global 3PLs.",
      "Built a custom SAP CAP (Node.js) app with OData v4 APIs and a Fiori UI so business users can view, correct and reprocess failed EDI and O2C payloads.",
      "Designed an exception-handling framework with retries, alerts and dead-letter queues, and unified observability in Datadog.",
    ],
    tech: ["S/4HANA Public Cloud", "Integration Suite", "SAP CAP", "Solace PubSub+", "TrueCommerce", "Datadog"],
  },
  {
    role: "Senior SAP BTP Consultant",
    company: "Ford Motor Company",
    period: "Nov 2022 — Jul 2025",
    location: "USA",
    points: [
      "Designed hybrid integrations between S/4HANA and Google Cloud Platform over REST, OData and JDBC for real-time data exchange.",
      "Built event-driven patterns on SAP Event Mesh and Kafka for real-time inventory updates from manufacturing plants.",
      "Enabled real-time vehicle order tracking by integrating SAP SD/LE with Salesforce and web front-ends via REST APIs.",
      "Standardized global logging and exception templates with automated incident ticketing through ServiceNow.",
    ],
    tech: ["SAP BTP", "CPI", "GCP", "Kafka", "Event Mesh", "Apigee", "Groovy"],
  },
  {
    role: "Sr SAP Integration Consultant",
    company: "Pfizer",
    period: "Aug 2019 — Oct 2022",
    location: "USA",
    points: [
      "Redesigned file-based interfaces into OData and API patterns during the global ECC to S/4HANA migration.",
      "Built a B2B framework on CPI with AS2/SFTP to connect global logistics providers (DHL, FedEx, UPS).",
      "Integrated SAP ATTP with contract manufacturers for drug serialization compliance in a GxP environment.",
      "Ran the cutover of 60+ critical interfaces with zero downtime at S/4HANA go-live.",
    ],
    tech: ["S/4HANA", "SAP CPI", "SAP PO 7.5", "SAP ATTP", "SAP IBP", "Splunk"],
  },
  {
    role: "Sr. SAP Consultant",
    company: "Reliance Industries",
    period: "Jul 2018 — Apr 2019",
    location: "Mumbai, India",
    points: [
      "Built high-volume CPI iFlows syncing inventory and pricing for millions of SKUs between S/4HANA and JioMart.",
      "Migrated 100+ interfaces from SAP PO 7.5 to SAP BTP Integration Suite with minimal downtime.",
      "Secured partner and payment-gateway APIs with OAuth 2.0 and JWT policies in SAP API Management.",
    ],
    tech: ["SAP CPI", "API Management", "Enterprise Messaging", "CIG", "OAuth 2.0"],
  },
  {
    role: "SAP Consultant",
    company: "Ashok Leyland",
    period: "Mar 2017 — Jun 2018",
    location: "Chennai, India",
    points: [
      "Exposed real-time spare-parts inventory from SAP ECC to the Leykart mobile e-commerce platform through REST APIs.",
      "Built JSON-to-IDoc converters for mobile sales orders, cutting order processing time by 30%.",
      "Created alert interfaces that raise SAP service notifications when a truck's on-board unit reports critical faults.",
    ],
    tech: ["SAP PO 7.5", "SAP ECC", "REST/JSON", "IDoc", "Java"],
  },
  {
    role: "Associate Consultant",
    company: "Amway",
    period: "Aug 2016 — Mar 2017",
    location: "New Delhi, India",
    points: [
      "Integrated SAP ECC 6.0 with the SAP Hybris e-commerce platform using SAP PO 7.5.",
      "Helped migrate 50+ interfaces from SAP PI 7.1 to PO 7.5, and built Java and XSLT mappings for 3PL partners.",
    ],
    tech: ["SAP PO 7.5", "SAP Hybris", "XSLT", "Java Mapping", "SOAP"],
  },
];

export const projects = [
  {
    name: "Reprocessing Application",
    tag: "★ featured · enterprise · KIND Snacks",
    featured: true,
    highlights: [
      "OData v4 APIs over failed EDI and O2C payloads",
      "Fiori UI to view, correct and reprocess messages",
      "Secured with XSUAA, deployed as an MTA on SAP BTP",
    ],
    blurb:
      "A side-by-side SAP CAP app on BTP that lets business users find, correct and reprocess failed EDI and order-to-cash messages themselves, without waiting on IT.",
    tech: ["SAP CAP", "Node.js", "OData v4", "SAP Fiori", "HANA Cloud", "XSUAA"],
  },
  {
    name: "Project Propel",
    tag: "enterprise · KIND Snacks",
    blurb:
      "Three brands onto one S/4HANA Public Cloud tenant: 150+ interfaces moved off JD Edwards, plus a TrueCommerce EDI backbone for retailers and 3PL warehouses.",
    tech: ["S/4HANA Public Cloud", "Integration Suite", "TrueCommerce", "EDI X12"],
  },
  {
    name: "Real-time Plant Inventory Streams",
    tag: "enterprise · Ford",
    blurb:
      "Event-driven pipelines on Kafka and SAP Event Mesh that push inventory changes from manufacturing plants the moment they happen, replacing batch jobs.",
    tech: ["Kafka", "SAP Event Mesh", "CPI", "GCP", "Groovy"],
  },
  {
    name: "Supply Chain Command Center",
    tag: "enterprise · Pfizer",
    blurb:
      "A single SAP Build Work Zone launchpad bringing IBP planning views and manufacturing KPIs together, supporting global vaccine distribution planning.",
    tech: ["SAP Build Work Zone", "SAP IBP", "CPI", "Splunk"],
  },
  {
    name: "This portfolio",
    tag: "personal project",
    blurb:
      "The site you're looking at: a hand-built static site with a GPU shader-driven 3D scene, hosted on Render.",
    tech: ["Three.js", "GLSL", "JavaScript", "CSS"],
    code: "",
  },
];

export const skills = [
  { group: "Languages", items: ["JavaScript", "Python", "SQL", "Java", "Groovy"] },
  { group: "Frontend", items: ["HTML/CSS", "Three.js", "SAP Fiori"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs", "OData v4", "SAP CAP"] },
  { group: "Databases", items: ["PostgreSQL", "SAP HANA Cloud"] },
  { group: "AI", items: ["Claude API", "Claude Code", "Prompt engineering"] },
  { group: "SAP Integration", items: ["SAP Integration Suite / CPI", "SAP PO 7.5", "SAP BTP", "Cloud Connector", "S/4HANA Public & Private Cloud"] },
  { group: "Event Streaming", items: ["Solace PubSub+", "Apache Kafka", "SAP Advanced Event Mesh", "AMQP", "Webhooks"] },
  { group: "APIs & Security", items: ["SAP API Management", "Apigee", "OAuth 2.0", "JWT", "Certificates"] },
  { group: "Protocols & EDI", items: ["SOAP", "IDoc", "AS2", "SFTP", "EDI X12 / EDIFACT", "XSLT / XPath"] },
  { group: "Observability & DevOps", items: ["Datadog", "Splunk", "SAP Cloud ALM", "GitHub CI/CD", "cTMS", "Postman"] },
];

export const certifications = [
  { name: "SAP Certified Associate: Integration Developer", issuer: "SAP · Integration Suite" },
  { name: "SAP Certified Associate: SAP BTP", issuer: "SAP · Business Technology Platform" },
  { name: "Solace Certified Developer Practitioner", issuer: "Solace · Event-Driven Architecture" },
  { name: "Principles of SAP GRC in S/4HANA Public Cloud", issuer: "SAP · Governance, Risk & Compliance" },
];

export const education = "B.Tech, India";
