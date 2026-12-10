import { defineContent } from "@/lib/i18n";
import type { ConditionKey, IndustryKey, ServiceKey, SpecKey } from "@/lib/rates";
import type { PlannerFlag, RoomKind, Zone } from "@/lib/planner";
import type { ReadinessKey, ReadinessLevel } from "@/lib/readiness";

type Opt = { label: string; hint: string };

export const tools = defineContent<{
  mockBanner: { title: string; text: string };
  estimate: {
    title: string;
    lead: string;
    commercialTitle: string;
    commercialLead: string;
    healthcareRedirect: string;
    industry: string;
    industries: Record<IndustryKey, string>;
    area: string;
    areaHint: string;
    spec: string;
    specs: Record<SpecKey, Opt>;
    condition: string;
    conditions: Record<ConditionKey, Opt>;
    rooms: string;
    roomsHint: string;
    services: string;
    serviceNames: Record<ServiceKey, string>;
    qty: string;
    result: string;
    perSqft: string;
    breakdown: string;
    specMakeover: string;
    lines: Record<"base" | "makeover" | "design" | "ckaps" | "condition" | "rooms", string>;
    placeholderTag: string;
    notes: { roomsAboveReference: string };
    sst: { included: string; toConfirm: string };
    makeoverScope: string[];
    makeoverCkapsScope: string;
    makeoverExclusions: string[];
    makeoverUncertainty: string;
    rateNotice: { title: string; text: string };
    included: string;
    excluded: string;
    uncertainty: string;
    scope: { healthcare: string[]; commercial: string[] };
    exclusions: { healthcare: string[]; commercial: string[] };
    uncertaintyText: string;
    source: Record<"enoxin-project" | "enoxin-project-adapted" | "blueprint-illustrative" | "mock", string>;
    version: string;
    next: string;
    toBrief: string;
    askWhatsapp: string;
    waMessage: string;
    errors: Record<"industry" | "area" | "spec" | "condition" | "rooms", string>;
  };
  planner: {
    title: string;
    lead: string;
    type: string;
    area: string;
    mainRooms: Record<"gp" | "dental" | "aesthetic" | "specialist", string>;
    treatment: string;
    toilets: string;
    extras: string;
    dispensary: string;
    sterilisation: string;
    xray: string;
    staff: string;
    diagramTitle: string;
    diagramNote: string;
    entrance: string;
    rooms: Record<RoomKind, string>;
    zones: Record<Zone, string>;
    programme: string;
    premise: string;
    spare: string;
    over: string;
    flagsTitle: string;
    flags: Record<PlannerFlag, string>;
    disclaimer: string;
    next: string;
    errors: { area: string; rooms: string };
  };
  check: {
    title: string;
    lead: string;
    answers: { yes: string; no: string; unsure: string };
    items: Record<ReadinessKey, { q: string; why: string }>;
    progress: string;
    score: string;
    levels: Record<ReadinessLevel, { title: string; text: string }>;
    missing: string;
    unsure: string;
    none: string;
    disclaimer: string;
    next: string;
  };
  assistant: {
    title: string;
    lead: string;
    notice: string;
    you: string;
    bot: string;
    restart: string;
    escalate: string;
    script: {
      hello: string;
      typeQ: string;
      vacantQ: string;
      vacantOpts: [string, string, string];
      planQ: string;
      planOpts: [string, string];
      areaQ: string;
      areaOpts: [string, string, string, string];
      summary: string;
      suggestEstimate: string;
      suggestPlanner: string;
      suggestCheck: string;
      noPlan: string;
      notVacant: string;
      human: string;
    };
    typeNames: Record<"gp" | "dental" | "aesthetic" | "specialist", string>;
  };
  contact: {
    title: string;
    lead: string;
    name: string;
    phone: string;
    phoneHint: string;
    email: string;
    optional: string;
    industry: string;
    location: string;
    locations: { klangValley: string; outside: string; unsure: string };
    area: string;
    message: string;
    messageHint: string;
    consent: string;
    submit: string;
    fromTool: string;
    errors: { name: string; phone: string; email: string; industry: string; consent: string; summary: string };
    successTitle: string;
    successText: string;
    whatsapp: string;
    whatsappPending: string;
    edit: string;
  };
}>({
  en: {
    mockBanner: {
      title: "Prototype with mock data",
      text: "The numbers and room sizes here are placeholders for testing. Approved rates and rules replace them before launch.",
    },
    estimate: {
      title: "EZ Estimate",
      lead: "Answer six questions and see an indicative range for your clinic, with what is included and what is not.",
      commercialTitle: "Get an indicative estimate",
      commercialLead: "Pick your industry and answer a few questions. You see the range, scope and exclusions before we ask for any contact details.",
      healthcareRedirect: "Building a clinic? EZ Estimate asks clinic-specific questions.",
      industry: "Type of space",
      industries: { gp: "GP clinic", dental: "Dental clinic", aesthetic: "Aesthetic clinic", specialist: "Specialist clinic", retail: "Retail & boutique", fnb: "Café & F&B", office: "Corporate office", wellness: "Gym, wellness & other" },
      area: "Floor area (sqft)",
      areaHint: "Between 200 and 20,000 sqft. A rough figure is fine.",
      spec: "Finish level",
      specs: {
        essential: { label: "Essential", hint: "Clean, durable, standard materials" },
        signature: { label: "Signature", hint: "Our usual standard, with feature details" },
        premium: { label: "Premium", hint: "Custom joinery and premium materials" },
      },
      condition: "What kind of job is it?",
      conditions: {
        bare: { label: "New fit-out, empty shell", hint: "Nothing inside yet" },
        existing: { label: "New fit-out, old one removed", hint: "Demolition comes first" },
        makeover: { label: "Makeover of an existing space", hint: "Keep the ceiling, wiring and air-con that still work" },
      },
      rooms: "Enclosed rooms",
      roomsHint: "Consultation, treatment, office or fitting rooms. Leave the suggested number if unsure.",
      services: "M&E and services",
      serviceNames: {
        aircond: "New air-conditioning",
        electrical: "Electrical upgrade (new DB or more load)",
        wetPoints: "Sinks and wet points",
        dentalServices: "Dental chair services (air, suction, water)",
        kitchenExhaust: "Kitchen exhaust and hood",
        dataNetwork: "Data and network cabling",
      },
      qty: "Quantity",
      result: "Indicative range",
      perSqft: "per sqft",
      breakdown: "How the range is built",
      specMakeover: "A makeover uses standard commercial-grade materials, as in the project the rate comes from. Finish upgrades are priced at the site visit.",
      lines: {
        base: "Fit-out at the selected finish",
        makeover: "Makeover works",
        design: "2D layout and 3D design references",
        ckaps: "CKAPS submission management",
        condition: "Strip-out of the old fit-out",
        rooms: "Room count adjustment",
      },
      placeholderTag: "placeholder",
      notes: {
        roomsAboveReference: "You have more rooms than the project this rate comes from. Extra partitions, lighting and air-con are priced at the site visit, so expect the final figure to sit higher.",
      },
      sst: { included: "Including SST.", toConfirm: "SST treatment confirmed in the quotation." },
      makeoverScope: [
        "2D layout and 3D design references",
        "Demolition of selected walls and new partitions",
        "Ceiling, lighting and electrical works, reusing what still works",
        "Air-con: existing units kept, new units where the layout needs them",
        "Flooring, wall finishes, glass entrance and signage",
        "Reception counter and built-in cabinets",
      ],
      makeoverCkapsScope: "CKAPS amendment submission and follow-up until CKAPS gives its decision",
      makeoverExclusions: [
        "Toilet refurbishment and new sanitary ware",
        "Medical, aesthetic and IT equipment",
        "CCTV, alarm, access control and data cabling",
        "Full rewiring, new DB or a bigger TNB supply",
        "CKAPS, council, Bomba and other authority fees",
        "Hidden defects found once work starts",
      ],
      makeoverUncertainty: "This rate comes from one completed Enoxin makeover of about 1,400 sqft. The low end is what that client paid after discount; the high end is the full BQ value. Your size, room count and how much of the existing services can be reused all move the final price. We confirm them at the site visit.",
      rateNotice: {
        title: "How these rates are sourced",
        text: "Makeover rates come from a completed Enoxin project. Full fit-out rates are mostly placeholders until management approves a rate card. Each result says which one it uses.",
      },
      included: "Usually included",
      excluded: "Not included",
      uncertainty: "Why it is a range",
      scope: {
        healthcare: ["Partitions, ceilings and flooring", "Doors, ironmongery and basic signage", "Lighting and power points", "Built-in counters and cabinetry", "Painting and finishes"],
        commercial: ["Partitions, ceilings and flooring", "Lighting and power points", "Built-in counters and cabinetry", "Painting and finishes", "Basic signage"],
      },
      exclusions: {
        healthcare: ["Medical equipment and furniture", "Authority, CKAPS and professional fees", "Landlord deposits and approvals", "Structural works", "Specialist shielding unless selected and assessed"],
        commercial: ["Loose furniture and equipment", "Authority and professional fees", "Landlord or mall deposits", "Structural works", "Signage approval fees"],
      },
      uncertaintyText: "Site conditions, existing services, landlord rules, location and material choices all move the final price. We confirm them at the site visit.",
      source: {
        "enoxin-project": "Rate: from a completed 2026 Enoxin clinic makeover (about 1,400 sqft).",
        "enoxin-project-adapted": "Rate: from a completed 2026 Enoxin clinic makeover, applied to a non-clinic space without CKAPS work. Not yet confirmed for this industry.",
        "blueprint-illustrative": "Rate: illustrative figure from the Enoxin blueprint, not yet approved for pricing.",
        mock: "Rate: placeholder for this preview, not a real price.",
      },
      version: "Rate table",
      next: "This is not a quotation. Send it as a project brief and we will arrange a free initial assessment.",
      toBrief: "Send as project brief",
      askWhatsapp: "Ask about this estimate on WhatsApp",
      waMessage: "Hi Enoxin, I used the estimator on your website:",
      errors: {
        industry: "Choose a type of space.",
        area: "Enter a floor area between 200 and 20,000 sqft.",
        spec: "Choose a finish level.",
        condition: "Choose the kind of job.",
        rooms: "Enter a whole number of rooms between 0 and 60.",
      },
    },
    planner: {
      title: "EZ Planner",
      lead: "Tell us the clinic type, area and rooms. You get a conceptual zoning sketch and a list of what a professional still needs to check.",
      type: "Clinic type",
      area: "Total area (sqft)",
      mainRooms: { gp: "Consultation rooms", dental: "Dental surgeries", aesthetic: "Procedure rooms", specialist: "Consultation rooms" },
      treatment: "Treatment rooms",
      toilets: "Toilets",
      extras: "Other spaces",
      dispensary: "Dispensary",
      sterilisation: "Sterilisation room",
      xray: "X-ray room",
      staff: "Staff room",
      diagramTitle: "Conceptual zoning",
      diagramNote: "Not to scale. Assumes a 3:2 rectangular unit with the entrance at the front.",
      entrance: "Entrance",
      rooms: {
        reception: "Reception & waiting",
        consult: "Consult",
        treatment: "Treatment",
        dentalSurgery: "Surgery",
        procedure: "Procedure",
        dispensary: "Dispensary",
        sterilisation: "Sterilisation",
        xray: "X-ray",
        toilet: "WC",
        utility: "Utility",
        staff: "Staff",
        corridor: "Circulation",
      },
      zones: { public: "Public", clinical: "Clinical", support: "Support", circulation: "Circulation" },
      programme: "Planned spaces",
      premise: "Your premise",
      spare: "Left for flexibility",
      over: "Over your area by",
      flagsTitle: "Check these with a professional",
      flags: {
        overArea: "The rooms you asked for need more space than you have. Reduce rooms or look at a larger unit.",
        dimensions: "Actual dimensions, columns and window positions. The sketch assumes a simple rectangle.",
        accessibility: "Accessibility: entrance, door widths, ramps and an accessible toilet.",
        toilets: "Toilet location against the existing plumbing and sewer points.",
        noToilet: "No toilet planned. Confirm whether the building provides one you can use.",
        mAndE: "Power load, aircond, ventilation and exhaust for each room.",
        xrayShielding: "X-ray room shielding must be assessed by a qualified professional.",
        sterileFlow: "Clean-to-dirty flow through the sterilisation room.",
        dispensaryControl: "Secure storage and access control for the dispensary.",
      },
      disclaimer: "Concept only. Room sizes are nominal planning allowances, not regulatory minimums. This is not a construction drawing or an approved plan.",
      next: "Want a real layout? Send this as a project brief and we will review it with your floor plan.",
      errors: { area: "Enter an area between 400 and 6,000 sqft.", rooms: "Use whole numbers up to 12, with at least one main room." },
    },
    check: {
      title: "EZ Check",
      lead: "Eleven quick questions about the information you have. You will see what is ready and what to gather before a consultation.",
      answers: { yes: "Yes", no: "No", unsure: "Not sure" },
      items: {
        clinicType: { q: "Have you decided the clinic type and main services?", why: "It sets the rooms, equipment and services we plan for." },
        premise: { q: "Have you found a premise?", why: "Almost every planning decision depends on the actual unit." },
        tenancy: { q: "Is the tenancy or purchase agreed?", why: "We avoid design spend before the unit is secured." },
        access: { q: "Can we access the premise for a site visit?", why: "Measurements and existing services are checked on site." },
        floorPlan: { q: "Do you have a floor plan with dimensions?", why: "Without it, any layout is only a concept." },
        landlord: { q: "Does the landlord allow renovation and signage?", why: "Some buildings restrict wet works, signage or working hours." },
        roomList: { q: "Do you know how many rooms you need?", why: "Room count drives both layout and cost." },
        budget: { q: "Do you have a budget range in mind?", why: "It lets us match the finish level to what you can spend." },
        timeline: { q: "Do you have a target opening date?", why: "We plan the build and submissions backwards from it." },
        utilities: { q: "Do you know the existing power, water and aircond?", why: "Upgrades here are the most common surprise." },
        ckapsStarted: { q: "Have you looked into the CKAPS registration process?", why: "Knowing the steps early avoids redoing work later." },
      },
      progress: "answered",
      score: "Information readiness",
      levels: {
        early: { title: "Early stage", text: "That's normal at the start. EZ Assistant or a free initial assessment can help you decide what to gather first." },
        gettingReady: { title: "Getting ready", text: "You have the basics. Fill the gaps below and a consultation will be much more useful." },
        ready: { title: "Ready for a consultation", text: "You have most of what we need. Send your brief and we can talk specifics." },
      },
      missing: "Still missing",
      unsure: "Worth confirming",
      none: "Nothing missing.",
      disclaimer: "This measures how complete your planning information is. It is not a regulatory assessment and does not tell you whether a premise will pass CKAPS.",
      next: "Send your answers with a project brief",
    },
    assistant: {
      title: "EZ Assistant",
      lead: "A short guided conversation. It asks what we would ask first, then points you to the right next step.",
      notice: "Preview: scripted replies only. No AI is connected and nothing is sent.",
      you: "You",
      bot: "EZ Assistant",
      restart: "Start again",
      escalate: "Talk to a person instead",
      script: {
        hello: "Hi. I'll ask four quick questions about your clinic so I can point you to the right next step.",
        typeQ: "What kind of clinic are you planning?",
        vacantQ: "Is the premise vacant?",
        vacantOpts: ["Yes, it's empty", "No, there's an old fit-out", "I haven't found one yet"],
        planQ: "Do you have a floor plan with dimensions?",
        planOpts: ["Yes", "Not yet"],
        areaQ: "Roughly how big is it?",
        areaOpts: ["Under 1,000 sqft", "1,000 to 1,500 sqft", "1,500 to 2,500 sqft", "Not sure"],
        summary: "Thanks. Here's what you told me:",
        suggestEstimate: "See a cost range in EZ Estimate",
        suggestPlanner: "Sketch the zoning in EZ Planner",
        suggestCheck: "Check what information is missing in EZ Check",
        noPlan: "Without a floor plan, any layout stays conceptual. Ask your landlord or agent for one, or we can measure at a site visit.",
        notVacant: "An old fit-out usually needs to be removed first, which adds cost and time. EZ Estimate includes this.",
        human: "If anything here is unclear, a person from our team can answer it. I won't guess.",
      },
      typeNames: { gp: "GP", dental: "Dental", aesthetic: "Aesthetic", specialist: "Specialist" },
    },
    contact: {
      title: "Send your project brief",
      lead: "Tell us about your space. We reply with a free initial assessment and, if you want, a preliminary estimate.",
      name: "Your name",
      phone: "Mobile number",
      phoneHint: "Malaysian number, e.g. 012-345 6789",
      email: "Email",
      optional: "optional",
      industry: "Type of space",
      location: "Location",
      locations: { klangValley: "Klang Valley", outside: "Outside KL and Selangor", unsure: "Not decided yet" },
      area: "Approximate area (sqft)",
      message: "Anything else we should know?",
      messageHint: "Premise status, timeline, special equipment.",
      consent: "I agree that Enoxin Development Sdn. Bhd. may contact me about this enquiry.",
      submit: "Prepare my brief",
      fromTool: "Brought over from the tool you used:",
      errors: {
        name: "Enter your name.",
        phone: "Enter a Malaysian mobile number, e.g. 012-345 6789.",
        email: "Enter a valid email or leave it empty.",
        industry: "Choose a type of space.",
        consent: "Tick the box so we can contact you.",
        summary: "Some fields need attention.",
      },
      successTitle: "Your brief is ready",
      successText: "In this preview nothing has been sent. When the CRM is connected (Phase 3), this brief goes straight to our team.",
      whatsapp: "Send on WhatsApp",
      whatsappPending: "WhatsApp number pending approval",
      edit: "Edit brief",
    },
  },
  ms: {
    mockBanner: {
      title: "Prototaip dengan data contoh",
      text: "Angka dan saiz bilik di sini ialah pemegang tempat untuk ujian. Kadar dan peraturan yang diluluskan akan menggantikannya sebelum dilancarkan.",
    },
    estimate: {
      title: "EZ Estimate",
      lead: "Jawab enam soalan dan lihat julat indikatif untuk klinik anda, berserta apa yang termasuk dan apa yang tidak.",
      commercialTitle: "Dapatkan anggaran indikatif",
      commercialLead: "Pilih industri dan jawab beberapa soalan. Anda nampak julat, skop dan pengecualian sebelum kami minta maklumat hubungan.",
      healthcareRedirect: "Nak bina klinik? EZ Estimate tanya soalan khusus untuk klinik.",
      industry: "Jenis ruang",
      industries: { gp: "Klinik GP", dental: "Klinik pergigian", aesthetic: "Klinik estetik", specialist: "Klinik pakar", retail: "Kedai & butik", fnb: "Kafe & F&B", office: "Pejabat korporat", wellness: "Gim, wellness & lain-lain" },
      area: "Keluasan lantai (kaki persegi)",
      areaHint: "Antara 200 dan 20,000 kaki persegi. Anggaran kasar pun cukup.",
      spec: "Tahap kemasan",
      specs: {
        essential: { label: "Essential", hint: "Kemas, tahan lama, bahan standard" },
        signature: { label: "Signature", hint: "Standard biasa kami, dengan butiran feature" },
        premium: { label: "Premium", hint: "Joinery tempahan dan bahan premium" },
      },
      condition: "Jenis kerja",
      conditions: {
        bare: { label: "Fit-out baharu, premis kosong", hint: "Belum ada apa-apa di dalam" },
        existing: { label: "Fit-out baharu, buang yang lama", hint: "Perlu dirobohkan dulu" },
        makeover: { label: "Makeover ruang sedia ada", hint: "Kekalkan siling, pendawaian dan aircond yang masih elok" },
      },
      rooms: "Bilik tertutup",
      roomsHint: "Bilik konsultasi, rawatan, pejabat atau persalinan. Biarkan nombor cadangan kalau tak pasti.",
      services: "M&E dan servis",
      serviceNames: {
        aircond: "Aircond baharu",
        electrical: "Naik taraf elektrik (DB baharu atau tambah beban)",
        wetPoints: "Sinki dan titik air",
        dentalServices: "Servis kerusi pergigian (udara, sedutan, air)",
        kitchenExhaust: "Exhaust dan hood dapur",
        dataNetwork: "Kabel data dan rangkaian",
      },
      qty: "Kuantiti",
      result: "Julat indikatif",
      perSqft: "sekaki persegi",
      breakdown: "Macam mana julat ini dikira",
      specMakeover: "Makeover guna bahan gred komersial standard, sama seperti projek asal kadar ini. Naik taraf kemasan dikira semasa lawatan tapak.",
      lines: {
        base: "Fit-out pada kemasan dipilih",
        makeover: "Kerja makeover",
        design: "Layout 2D dan rujukan reka bentuk 3D",
        ckaps: "Pengurusan permohonan CKAPS",
        condition: "Buang fit-out lama",
        rooms: "Pelarasan bilangan bilik",
      },
      placeholderTag: "pemegang tempat",
      notes: {
        roomsAboveReference: "Bilik anda lebih banyak daripada projek asal kadar ini. Partition, lampu dan aircond tambahan dikira semasa lawatan tapak, jadi harga akhir dijangka lebih tinggi.",
      },
      sst: { included: "Termasuk SST.", toConfirm: "Layanan SST disahkan dalam sebut harga." },
      makeoverScope: [
        "Layout 2D dan rujukan reka bentuk 3D",
        "Roboh dinding terpilih dan partition baharu",
        "Kerja siling, lampu dan elektrik, guna semula yang masih elok",
        "Aircond: unit sedia ada dikekalkan, unit baharu mengikut keperluan layout",
        "Lantai, kemasan dinding, pintu masuk kaca dan signage",
        "Kaunter penyambut tetamu dan kabinet terbina dalam",
      ],
      makeoverCkapsScope: "Permohonan pindaan CKAPS dan susulan sehingga CKAPS beri keputusan",
      makeoverExclusions: [
        "Baik pulih tandas dan kelengkapan sanitari baharu",
        "Peralatan perubatan, estetik dan IT",
        "CCTV, penggera, kawalan akses dan kabel data",
        "Pendawaian semula penuh, DB baharu atau bekalan TNB lebih besar",
        "Fi CKAPS, majlis, Bomba dan pihak berkuasa lain",
        "Kecacatan tersembunyi yang ditemui semasa kerja",
      ],
      makeoverUncertainty: "Kadar ini dari satu projek makeover Enoxin yang sudah siap, kira-kira 1,400 kaki persegi. Hujung rendah ialah harga klien selepas diskaun; hujung tinggi ialah nilai penuh BQ. Saiz, bilangan bilik dan berapa banyak servis sedia ada boleh diguna semula akan mengubah harga akhir. Kami sahkan semasa lawatan tapak.",
      rateNotice: {
        title: "Dari mana kadar ini",
        text: "Kadar makeover dari projek Enoxin yang sudah siap. Kadar fit-out penuh kebanyakannya pemegang tempat sehingga pengurusan luluskan kad kadar. Setiap keputusan nyatakan kadar mana yang digunakan.",
      },
      included: "Biasanya termasuk",
      excluded: "Tidak termasuk",
      uncertainty: "Kenapa ia julat",
      scope: {
        healthcare: ["Partition, siling dan lantai", "Pintu, ironmongery dan signage asas", "Lampu dan titik kuasa", "Kaunter dan kabinet terbina dalam", "Cat dan kemasan"],
        commercial: ["Partition, siling dan lantai", "Lampu dan titik kuasa", "Kaunter dan kabinet terbina dalam", "Cat dan kemasan", "Signage asas"],
      },
      exclusions: {
        healthcare: ["Peralatan dan perabot perubatan", "Fi pihak berkuasa, CKAPS dan profesional", "Deposit dan kelulusan tuan rumah", "Kerja struktur", "Perisai khas kecuali dipilih dan dinilai"],
        commercial: ["Perabot dan peralatan lepas", "Fi pihak berkuasa dan profesional", "Deposit tuan rumah atau mall", "Kerja struktur", "Fi kelulusan signage"],
      },
      uncertaintyText: "Keadaan tapak, servis sedia ada, peraturan tuan rumah, lokasi dan pilihan bahan semuanya mengubah harga akhir. Kami sahkan semua ini semasa lawatan tapak.",
      source: {
        "enoxin-project": "Kadar: dari projek makeover klinik Enoxin 2026 yang sudah siap (kira-kira 1,400 kaki persegi).",
        "enoxin-project-adapted": "Kadar: dari projek makeover klinik Enoxin 2026, digunakan untuk ruang bukan klinik tanpa kerja CKAPS. Belum disahkan untuk industri ini.",
        "blueprint-illustrative": "Kadar: angka ilustrasi dari blueprint Enoxin, belum diluluskan untuk harga.",
        mock: "Kadar: pemegang tempat untuk pratonton ini, bukan harga sebenar.",
      },
      version: "Jadual kadar",
      next: "Ini bukan sebut harga. Hantar sebagai ringkasan projek dan kami aturkan penilaian awal percuma.",
      toBrief: "Hantar sebagai ringkasan projek",
      askWhatsapp: "Tanya tentang anggaran ini di WhatsApp",
      waMessage: "Hai Enoxin, saya guna kalkulator di laman web anda:",
      errors: {
        industry: "Pilih jenis ruang.",
        area: "Masukkan keluasan antara 200 dan 20,000 kaki persegi.",
        spec: "Pilih tahap kemasan.",
        condition: "Pilih jenis kerja.",
        rooms: "Masukkan nombor bulat antara 0 dan 60.",
      },
    },
    planner: {
      title: "EZ Planner",
      lead: "Beritahu jenis klinik, keluasan dan bilik. Anda dapat lakaran zon konsep dan senarai perkara yang profesional masih perlu semak.",
      type: "Jenis klinik",
      area: "Jumlah keluasan (kaki persegi)",
      mainRooms: { gp: "Bilik konsultasi", dental: "Surgeri pergigian", aesthetic: "Bilik prosedur", specialist: "Bilik konsultasi" },
      treatment: "Bilik rawatan",
      toilets: "Tandas",
      extras: "Ruang lain",
      dispensary: "Dispensari",
      sterilisation: "Bilik sterilisasi",
      xray: "Bilik X-ray",
      staff: "Bilik staf",
      diagramTitle: "Zon konsep",
      diagramNote: "Bukan ikut skala. Anggap unit segi empat 3:2 dengan pintu masuk di depan.",
      entrance: "Pintu masuk",
      rooms: {
        reception: "Kaunter & menunggu",
        consult: "Konsultasi",
        treatment: "Rawatan",
        dentalSurgery: "Surgeri",
        procedure: "Prosedur",
        dispensary: "Dispensari",
        sterilisation: "Sterilisasi",
        xray: "X-ray",
        toilet: "Tandas",
        utility: "Utiliti",
        staff: "Staf",
        corridor: "Laluan",
      },
      zones: { public: "Awam", clinical: "Klinikal", support: "Sokongan", circulation: "Laluan" },
      programme: "Ruang dirancang",
      premise: "Premis anda",
      spare: "Baki untuk fleksibiliti",
      over: "Melebihi keluasan sebanyak",
      flagsTitle: "Semak perkara ini dengan profesional",
      flags: {
        overArea: "Bilik yang anda minta perlukan ruang lebih besar dari premis. Kurangkan bilik atau cari unit lebih besar.",
        dimensions: "Ukuran sebenar, kedudukan tiang dan tingkap. Lakaran ini anggap segi empat ringkas.",
        accessibility: "Akses OKU: pintu masuk, lebar pintu, ramp dan tandas OKU.",
        toilets: "Kedudukan tandas berbanding paip dan titik pembetung sedia ada.",
        noToilet: "Tiada tandas dirancang. Sahkan sama ada bangunan sediakan tandas yang boleh digunakan.",
        mAndE: "Beban elektrik, aircond, pengudaraan dan exhaust untuk setiap bilik.",
        xrayShielding: "Perisai bilik X-ray mesti dinilai oleh profesional bertauliah.",
        sterileFlow: "Aliran bersih ke kotor melalui bilik sterilisasi.",
        dispensaryControl: "Simpanan selamat dan kawalan akses untuk dispensari.",
      },
      disclaimer: "Konsep sahaja. Saiz bilik ialah peruntukan perancangan nominal, bukan saiz minimum peraturan. Ini bukan lukisan pembinaan atau pelan yang diluluskan.",
      next: "Nak layout sebenar? Hantar ini sebagai ringkasan projek dan kami semak bersama pelan lantai anda.",
      errors: { area: "Masukkan keluasan antara 400 dan 6,000 kaki persegi.", rooms: "Guna nombor bulat sampai 12, dengan sekurang-kurangnya satu bilik utama." },
    },
    check: {
      title: "EZ Check",
      lead: "Sebelas soalan ringkas tentang maklumat yang anda ada. Anda akan nampak apa yang dah sedia dan apa yang perlu dikumpul sebelum konsultasi.",
      answers: { yes: "Ya", no: "Tidak", unsure: "Tak pasti" },
      items: {
        clinicType: { q: "Dah putuskan jenis klinik dan servis utama?", why: "Ia tentukan bilik, peralatan dan servis yang kami rancang." },
        premise: { q: "Dah jumpa premis?", why: "Hampir semua keputusan perancangan bergantung pada unit sebenar." },
        tenancy: { q: "Sewaan atau pembelian dah dipersetujui?", why: "Kami elak belanja reka bentuk sebelum unit dah pasti." },
        access: { q: "Kami boleh masuk premis untuk lawatan tapak?", why: "Ukuran dan servis sedia ada disemak di tapak." },
        floorPlan: { q: "Ada pelan lantai dengan ukuran?", why: "Tanpanya, sebarang layout cuma konsep." },
        landlord: { q: "Tuan rumah benarkan renovasi dan signage?", why: "Sesetengah bangunan hadkan kerja basah, signage atau waktu kerja." },
        roomList: { q: "Dah tahu berapa bilik yang diperlukan?", why: "Bilangan bilik menentukan layout dan kos." },
        budget: { q: "Ada julat bajet dalam fikiran?", why: "Kami boleh padankan tahap kemasan dengan bajet anda." },
        timeline: { q: "Ada tarikh sasaran untuk mula beroperasi?", why: "Kami rancang pembinaan dan submission secara undur dari tarikh itu." },
        utilities: { q: "Tahu bekalan elektrik, air dan aircond sedia ada?", why: "Naik taraf di sini ialah kejutan paling biasa." },
        ckapsStarted: { q: "Dah tengok proses pendaftaran CKAPS?", why: "Tahu langkahnya awal mengelakkan kerja diulang." },
      },
      progress: "dijawab",
      score: "Kesediaan maklumat",
      levels: {
        early: { title: "Peringkat awal", text: "Itu biasa pada permulaan. EZ Assistant atau penilaian awal percuma boleh bantu anda tentukan apa yang perlu dikumpul dulu." },
        gettingReady: { title: "Hampir bersedia", text: "Asasnya dah ada. Lengkapkan yang kurang di bawah dan konsultasi akan jadi lebih berguna." },
        ready: { title: "Sedia untuk konsultasi", text: "Anda dah ada kebanyakan yang kami perlukan. Hantar ringkasan dan kita boleh bincang perincian." },
      },
      missing: "Masih kurang",
      unsure: "Elok disahkan",
      none: "Tiada yang kurang.",
      disclaimer: "Ini mengukur kelengkapan maklumat perancangan anda. Ini bukan penilaian peraturan dan tidak memberitahu sama ada premis akan lulus CKAPS.",
      next: "Hantar jawapan bersama ringkasan projek",
    },
    assistant: {
      title: "EZ Assistant",
      lead: "Perbualan berpandu yang ringkas. Ia tanya apa yang kami biasa tanya dulu, kemudian tunjuk langkah seterusnya.",
      notice: "Pratonton: jawapan berskrip sahaja. AI belum disambungkan dan tiada apa dihantar.",
      you: "Anda",
      bot: "EZ Assistant",
      restart: "Mula semula",
      escalate: "Bercakap dengan orang kami",
      script: {
        hello: "Hai. Saya akan tanya empat soalan ringkas tentang klinik anda supaya boleh tunjuk langkah seterusnya.",
        typeQ: "Klinik jenis apa yang anda rancang?",
        vacantQ: "Premis dah kosong?",
        vacantOpts: ["Ya, dah kosong", "Belum, ada fit-out lama", "Belum jumpa premis"],
        planQ: "Ada pelan lantai dengan ukuran?",
        planOpts: ["Ada", "Belum"],
        areaQ: "Lebih kurang berapa besar?",
        areaOpts: ["Bawah 1,000 kaki persegi", "1,000 hingga 1,500 kaki persegi", "1,500 hingga 2,500 kaki persegi", "Tak pasti"],
        summary: "Terima kasih. Ini yang anda beritahu:",
        suggestEstimate: "Lihat julat kos dalam EZ Estimate",
        suggestPlanner: "Lakar zon dalam EZ Planner",
        suggestCheck: "Semak maklumat yang kurang dalam EZ Check",
        noPlan: "Tanpa pelan lantai, sebarang layout kekal konsep. Minta dari tuan rumah atau ejen, atau kami ukur semasa lawatan tapak.",
        notVacant: "Fit-out lama biasanya perlu dibuka dulu, jadi kos dan masa bertambah. EZ Estimate ambil kira perkara ini.",
        human: "Kalau ada yang tak jelas, orang dari pasukan kami boleh jawab. Saya tak akan meneka.",
      },
      typeNames: { gp: "GP", dental: "Pergigian", aesthetic: "Estetik", specialist: "Pakar" },
    },
    contact: {
      title: "Hantar ringkasan projek anda",
      lead: "Ceritakan tentang ruang anda. Kami balas dengan penilaian awal percuma dan, kalau anda mahu, anggaran awal.",
      name: "Nama anda",
      phone: "Nombor telefon bimbit",
      phoneHint: "Nombor Malaysia, contoh 012-345 6789",
      email: "E-mel",
      optional: "tidak wajib",
      industry: "Jenis ruang",
      location: "Lokasi",
      locations: { klangValley: "Lembah Klang", outside: "Luar KL dan Selangor", unsure: "Belum pasti" },
      area: "Anggaran keluasan (kaki persegi)",
      message: "Ada apa-apa lagi yang kami patut tahu?",
      messageHint: "Status premis, jadual, peralatan khas.",
      consent: "Saya bersetuju Enoxin Development Sdn. Bhd. menghubungi saya tentang pertanyaan ini.",
      submit: "Sediakan ringkasan saya",
      fromTool: "Dibawa dari alat yang anda guna:",
      errors: {
        name: "Masukkan nama anda.",
        phone: "Masukkan nombor telefon bimbit Malaysia, contoh 012-345 6789.",
        email: "Masukkan e-mel yang sah atau biarkan kosong.",
        industry: "Pilih jenis ruang.",
        consent: "Tandakan kotak supaya kami boleh hubungi anda.",
        summary: "Ada medan yang perlu dibetulkan.",
      },
      successTitle: "Ringkasan anda dah sedia",
      successText: "Dalam pratonton ini tiada apa yang dihantar. Bila CRM disambungkan (Fasa 3), ringkasan ini terus sampai ke pasukan kami.",
      whatsapp: "Hantar melalui WhatsApp",
      whatsappPending: "Nombor WhatsApp menunggu kelulusan",
      edit: "Ubah ringkasan",
    },
  },
});
