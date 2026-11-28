/**
 * Default site content.
 *
 * This object has EXACTLY the same shape as the JSON returned by the
 * Django endpoint  GET /api/site-content/  (snake_case keys, image URLs).
 * While the backend is not connected the site renders from this file;
 * once VITE_API_URL is set, SiteDataProvider fetches the live data and
 * every component keeps working without changes.
 */

const img = (name) => `/images/${name}`;

const siteData = {
  settings: {
    company_name: "Adhithya Enterprises",
    short_name: "Adhithya",
    logo: img("logo.png"),
    tagline: "Complete fencing solution, material plus installation, for a safe tomorrow.",
    address_line1: "9/446 Thuthikulam Road,",
    address_line2: "Kuruvankottai, Alangulam – 627853",
    address_line3: "Tamil Nadu, India",
    full_address: "9/446 Thuthikulam Road, Kuruvankottai, Alangulam – 627853, Tamil Nadu, India",
    mobile: "+91 93630 85408",
    mobile_display: "93630 85408",
    whatsapp: "+91 75980 85408",
    whatsapp_display: "75980 85408",
    whatsapp_number: "917598085408",
    email: "newadhithyaenterprises@gmail.com",
    gst_number: "33MWSPS6083B2ZV",
    google_maps_url: "https://maps.google.com/?q=Kuruvankottai,+Alangulam,+Tamil+Nadu+627853",
    map_label: "Kuruvankottai, Alangulam",
    footer_areas: "Alangulam | Tirunelveli | Thoothukudi | Madurai | Virudhunagar and across Tamil Nadu",
    copyright_year: 2026,
    social_links: [
      { platform: "whatsapp", label: "WA", url: "https://wa.me/917598085408" },
      { platform: "phone", label: "Call", url: "tel:+919363085408" },
      { platform: "email", label: "Mail", url: "mailto:newadhithyaenterprises@gmail.com" },
    ],
  },

  cta: {
    eyebrow: "Free Site Visit",
    title: "Need a fence for your site?",
    text: "Call or WhatsApp us with your location and approximate length. We'll visit and give you a clear quotation.",
  },

  home: {
    hero: {
      title_line1: "Fencing That",
      title_line2: "Secures Your Land",
      subtitle: "Complete fencing solution, material plus installation. Strong fencing, stronger security, a better tomorrow.",
      button_text: "Explore Services",
      image: img("hero-home.jpg"),
      stats: [
        { value: 12, suffix: "+", label: "Fencing services" },
        { value: 4, suffix: "+", label: "Industrial clients" },
        { value: null, text: "TN & AP", label: "Service area" },
      ],
    },
    who_we_are: {
      eyebrow: "Who We Are",
      title: "From Precast Poles to Final Installation",
      side_text: "One team for material, labour and supervision, so your project is done right the first time.",
      card_label: "Adhithya Enterprises",
      card_text: "Based in Kuruvankottai, Alangulam, we supply and install complete fencing for solar plants, factories, farms and government projects across Tamil Nadu and Andhra Pradesh.",
      image: img("about-wall.jpg"),
      commitment_title: "Our Commitment",
      commitment_text: "Quality materials, skilled labour and site supervision on every job, whether it's a small farm or a large solar plant.",
    },
    services_header: {
      eyebrow: "Our Services",
      title: "Fencing Solutions",
      side_text: "Everything from precast poles to final installation, for every type of site.",
    },
    industries_header: {
      eyebrow: "Industries We Serve",
      title: "Tailored Fencing for Every Site",
      side_text: "Every site has different security needs. We plan the right fence type, height and post spacing for your sector.",
    },
    why_header: {
      eyebrow: "Why Choose Us",
      title: "Strong Fencing, Stronger Security",
      side_text: "We use our own material, skilled labour and on-site supervision to deliver your project right.",
      image: img("why-choose.jpg"),
    },
  },

  services: [
    { id: 1, slug: "chain-link-fencing", footer_title: "Chain Link Fencing", title: "Chain Link Fencing", home_summary: "GI and PVC-coated chain link mesh on precast or angle posts.", description: "GI and PVC-coated chain link mesh on precast, stone or angle posts.", points: ["Any height and mesh size", "Farm, factory & solar use", "Barbed wire top option"], image: img("service-01.jpg"), show_on_home: true, home_order: 1 },
    { id: 2, slug: "barbed-wire-fencing", footer_title: "Barbed Wire Fencing", title: "Barbed Wire Fencing", home_summary: "Cost-effective protection for farms and open land.", description: "Economical boundary fencing for agricultural and open land.", points: ["Low cost per running metre", "Quick installation", "Stone or precast posts"], image: img("service-02.jpg"), show_on_home: true, home_order: 4 },
    { id: 3, slug: "concertina-coil-fencing", footer_title: "Concertina Coil", title: "Concertina Coil Fencing", home_summary: "High-security razor coil on Y-angle posts for plants and critical sites.", description: "Razor-wire coil on Y-angle posts for high-security sites.", points: ["Maximum intrusion control", "Industrial & solar plants", "Pairs with chain link"], image: img("service-03.jpg"), show_on_home: true, home_order: 2 },
    { id: 4, slug: "y-angle-fencing", title: "Y Angle Fencing", home_summary: "", description: "Y-shaped GI/MS angle posts carrying barbed wire or concertina coil.", points: ["Strong, rust-resistant posts", "Ideal for perimeter tops", "Fabricated to size"], image: img("service-04.jpg"), show_on_home: false },
    { id: 5, slug: "stone-pillar-fencing", title: "Stone Pillar Fencing", home_summary: "Stone posts with barbed wire for long life.", description: "Natural stone posts with barbed wire or chain link.", points: ["Very long life", "Suits rocky & farm land", "Low maintenance"], image: img("service-05.jpg"), show_on_home: true, home_order: 5 },
    { id: 6, slug: "precast-boundary-wall", footer_title: "Precast Boundary Wall", title: "Precast Boundary Wall", home_summary: "Strong compound walls built fast with precast panels.", description: "Precast concrete panel compound walls for fast, solid boundaries.", points: ["Faster than brick walls", "Strong and neat finish", "Plots, factories & godowns"], image: img("service-06.jpg"), show_on_home: true, home_order: 3 },
    { id: 7, slug: "precast-pole-manufacturing", title: "Precast Pole Manufacturing", home_summary: "", description: "Precast concrete fencing poles made in-house to the right size.", points: ["Quality-controlled casting", "Bulk supply available", "Delivered to site"], image: img("service-07.jpg"), show_on_home: false },
    { id: 8, slug: "gi-ms-angle-works", title: "GI & MS Angle Works", home_summary: "", description: "GI and MS angle fabrication for posts, frames and supports.", points: ["L & Y angle posts", "HDG / painted finish", "Custom fabrication"], image: img("service-08.jpg"), show_on_home: false },
    { id: 9, slug: "fencing-gates-allied-works", title: "Fencing Gates & Allied Works", home_summary: "", description: "Entry gates and fittings that match your fence.", points: ["Swing & sliding gates", "Solar site entry gates", "Allied fencing works"], image: img("service-09.jpg"), show_on_home: false },
    { id: 10, slug: "solar-plant-fencing", footer_title: "Solar Plant Fencing", title: "Solar Plant Fencing", home_summary: "", description: "Perimeter fencing that protects panels and supports safe operations.", points: ["GI & HDG options", "Accurate alignment", "Large-site experience"], image: img("service-10.jpg"), show_on_home: false },
    { id: 11, slug: "industrial-factory-fencing", title: "Industrial & Factory Fencing", home_summary: "", description: "Security fencing for plants, warehouses and factories.", points: ["High-security designs", "Chain link + coil combos", "On-time delivery"], image: img("service-11.jpg"), show_on_home: false },
    { id: 12, slug: "labour-supply-installation", title: "Labour Supply & Installation", home_summary: "", description: "Skilled labour and complete installation with site supervision.", points: ["Experienced team", "Best labour rates", "Site office / room work"], image: img("service-12.jpg"), show_on_home: false },
  ],

  industries: [
    { id: 1, title: "Solar Plants", icon: "sun", description: "Perimeter fencing and gates that protect panels and support safe operations.", image: img("industry-1.jpg") },
    { id: 2, title: "Industrial & Factory", icon: "factory", description: "Chain link and concertina coil fencing for plants, warehouses and godowns.", image: img("industry-2.jpg") },
    { id: 3, title: "Farm House & Nursery", icon: "sprout", description: "Barbed wire and stone pillar fencing that keeps animals and intruders out.", image: img("industry-3.jpg") },
    { id: 4, title: "Government & Highway", icon: "bank", description: "Long-run fencing for highway projects and government and private sites.", image: img("industry-4.jpg") },
  ],

  home_features: [
    { id: 1, title: "Quality Work with Safety", text: "Quality materials and safe work practices on every site.", link_text: "Learn More", link: "/about" },
    { id: 2, title: "On-Time Completion", text: "Small and large projects delivered on schedule.", link_text: "Learn More", link: "/about" },
    { id: 3, title: "Site Supervision", text: "Professional execution with a supervisor on site.", link_text: "Learn More", link: "/services" },
    { id: 4, title: "Best Labour Rates", text: "Labour supply and complete installation at fair rates.", link_text: "Get a Quote", link: "/contact" },
  ],

  clients: [
    { id: 1, name: "Adani Power", logo: img("client-adani.jpg") },
    { id: 2, name: "Amara Raja", logo: img("client-amararaja.jpg") },
    { id: 3, name: "JSW", logo: img("client-jsw.jpg") },
    { id: 4, name: "Waaree", logo: img("client-waaree.jpg") },
  ],

  about: {
    hero_image: img("hero-about.jpg"),
    blocks: [
      { id: 1, number: 1, title: "Who We Are", text: "Adhithya Enterprises is a complete fencing contractor based at Thuthikulam Road, Kuruvankottai, Alangulam. We handle every stage of a fencing project: material, manufacturing, labour and installation.", style: "dark" },
      { id: 2, number: 2, title: "What We Do", text: "Chain link, barbed wire, concertina coil, Y-angle and stone pillar fencing, precast boundary walls, GI & MS angle works, gates and site office work. We also manufacture precast poles and supply labour for complete installation.", style: "light" },
      { id: 3, number: 3, title: "Our Way", text: "Every project gets a site visit, a clear quotation, quality material and a supervisor on site. Small farm or large solar plant, we follow the same process and finish on time.", style: "accent" },
    ],
    block_image: img("about-chainlink.jpg"),
    band_title: ["Strong fencing.", "Stronger security.", "Better tomorrow."],
    band_text: "We have delivered fencing work for leading industrial and solar companies including Adani Power, Amara Raja, JSW and Waaree, and for farms, nurseries and land owners across Tamil Nadu and Andhra Pradesh.",
    mission: "To protect every property we work on with strong, long-lasting fencing, delivered with quality material, skilled labour and fair rates.",
    vision: "To be the most trusted complete fencing partner in South India for industries, solar plants, government projects and land owners.",
    mission_image: img("mission.jpg"),
  },

  about_features: [
    { id: 1, icon: "shield", title: "Quality Work with Safety", text: "Durable, low-maintenance and cost-effective fencing built safely." },
    { id: 2, icon: "clock", title: "On-Time Completion", text: "Projects planned and completed on schedule." },
    { id: 3, icon: "user", title: "Experienced Team", text: "Skilled labour with site supervision and professional execution." },
    { id: 4, icon: "rupee", title: "Best Rates", text: "Competitive labour and installation rates." },
  ],

  service_areas: [
    { id: 1, name: "Alangulam", highlighted: true },
    { id: 2, name: "Tirunelveli", highlighted: false },
    { id: 3, name: "Thoothukudi", highlighted: false },
    { id: 4, name: "Madurai", highlighted: false },
    { id: 5, name: "Virudhunagar", highlighted: false },
    { id: 6, name: "Across Tamil Nadu", highlighted: false },
    { id: 7, name: "Andhra Pradesh", highlighted: true },
  ],

  services_page: {
    hero_image: img("hero-services.jpg"),
    eyebrow: "Complete Fencing Solution",
    title: "Material + Installation",
    intro: "Choose the fence that fits your site. We supply the material, make the precast poles and install everything with our own supervised team.",
  },

  process_steps: [
    { id: 1, number: "01", title: "Site Visit", text: "We visit, measure and understand your security needs." },
    { id: 2, number: "02", title: "Clear Quotation", text: "The right fence type and material with transparent pricing." },
    { id: 3, number: "03", title: "Material Supply", text: "Precast poles and quality material delivered to site." },
    { id: 4, number: "04", title: "Installation", text: "Supervised installation, completed and handed over on time." },
  ],

  site_types: [
    { id: 1, name: "Industrial Plants", icon: "factory" },
    { id: 2, name: "Solar Plants", icon: "sun" },
    { id: 3, name: "Warehouses & Godowns", icon: "warehouse" },
    { id: 4, name: "Highway Projects", icon: "road" },
    { id: 5, name: "Farm House Fencing", icon: "home" },
    { id: 6, name: "Nursery Fencing", icon: "sprout" },
    { id: 7, name: "Government Projects", icon: "bank" },
    { id: 8, name: "Private Projects", icon: "file" },
  ],

  contact_page: {
    hero_image: img("hero-contact.jpg"),
    side_image: img("contact-gate.jpg"),
    form_eyebrow: "Request a Quote",
    form_title: "Tell Us About Your Site",
    form_text: "Share a few details and we'll call you back with a site visit date and quotation.",
    service_areas_text: "Alangulam, Tirunelveli, Thoothukudi, Madurai, Virudhunagar, Tamil Nadu & Andhra Pradesh",
  },
};

export default siteData;
