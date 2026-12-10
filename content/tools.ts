import { defineContent } from "@/lib/i18n";
import type { EstimateErrorKey } from "@/lib/estimator";
import type { AdjustKey, ConditionKey, IncludedKey, IndustryKey, SectionKey, SpecKey } from "@/lib/pricing/keys";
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
    adjust: string;
    adjustHint: string;
    adjustNames: Record<AdjustKey, string>;
    yes: string;
    result: string;
    perSqft: string;
    breakdown: string;
    sections: Record<SectionKey, string>;
    breakdownNote: string;
    includedFree: string;
    includedNames: Record<IncludedKey, string>;
    included: string;
    excluded: string;
    uncertainty: string;
    scope: { healthcare: string[]; commercial: string[] };
    exclusions: { healthcare: string[]; commercial: string[] };
    uncertaintyText: string;
    source: string;
    adaptedNote: string;
    sampleNote: string;
    version: string;
    loading: string;
    rateNotice: { tag: string; title: string; text: string };
    next: string;
    toBrief: string;
    askWhatsapp: string;
    waMessage: string;
    errors: Record<EstimateErrorKey | "network", string>;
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
      lead: "Answer a few questions and see an indicative range for your clinic, with what is included and what is not.",
      commercialTitle: "Get an indicative estimate",
      commercialLead: "Pick your industry and answer a few questions. You see the range, scope and exclusions before we ask for any contact details.",
      healthcareRedirect: "Building a clinic? EZ Estimate asks clinic-specific questions.",
      industry: "Type of space",
      industries: { gp: "GP clinic", dental: "Dental clinic", aesthetic: "Aesthetic clinic", specialist: "Specialist clinic", retail: "Retail & boutique", fnb: "Café & F&B", office: "Corporate office", wellness: "Gym, wellness & other" },
      area: "Floor area (sqft)",
      areaHint: "Between 200 and 20,000 sqft. A rough figure is fine.",
      spec: "Finish level",
      specs: {
        essential: { label: "Basic", hint: "Simpler partitions, flooring, ceiling and joinery" },
        signature: { label: "Standard", hint: "Our usual finish" },
        premium: { label: "Premium", hint: "Higher-grade finishes, feature walls and joinery" },
      },
      condition: "What has to come out first?",
      conditions: {
        none: { label: "Nothing", hint: "Empty shell" },
        light: { label: "Some walls or fittings", hint: "Light hacking and removal" },
        heavy: { label: "A full old fit-out", hint: "Heavy strip-out first" },
      },
      rooms: "Enclosed rooms",
      roomsHint: "Consultation, treatment, office or fitting rooms. We suggest a number from your floor area.",
      adjust: "Other items",
      adjustHint: "Suggested from your floor area. Change them if you already know.",
      adjustNames: {
        toilets: "Toilets to refurbish",
        signage_outdoor: "Outdoor 3D signboards",
        three_phase: "Upgrade to three-phase power",
        dental_chairs: "Dental chairs (water, suction and air piping)",
        xray_rooms: "X-ray rooms (lead-lined)",
        kitchen_hood: "Kitchen hood and exhaust",
      },
      yes: "Yes",
      result: "Indicative range",
      perSqft: "per sqft",
      breakdown: "Where the money goes",
      sections: {
        prelim: "Design and demolition",
        wall: "Partitions, wet works and toilets",
        door: "Doors and glass entrance",
        mne: "Electrical, lighting and air-con",
        floor: "Flooring and ceiling",
        carpentry: "Counters, cabinets and signage",
        other: "Other works",
      },
      breakdownNote: "Middle of the range, by work section.",
      includedFree: "Included at no charge",
      includedNames: {
        ckaps: "CKAPS submission management",
        ramp: "Portable access ramp",
        cctv: "CCTV, 4 channels",
        accessDoor: "Access door system",
        xraySubDb: "Isolator and sub-DB for the X-ray room",
        relocate: "Moving items from your old premises",
        other: "Other items listed in the BQ",
      },
      included: "Usually included",
      excluded: "Not included",
      uncertainty: "Why it is a range",
      scope: {
        healthcare: ["2D layout and 3D design", "Demolition and disposal", "Gypsum partitions for the rooms", "Feature wall with LED", "Room doors (CKAPS width where needed) and glass entrance", "Air-con, lighting and power points", "Plaster ceiling and SPC flooring", "Reception counter, dispensary and cabinets", "Outdoor signboard"],
        commercial: ["2D layout and 3D design", "Demolition and disposal", "Partitions and feature wall", "Doors and glass entrance", "Air-con, lighting and power points", "Plaster ceiling and SPC flooring", "Counters and built-in cabinets", "Signage"],
      },
      exclusions: {
        healthcare: ["Medical, aesthetic and IT equipment", "Loose furniture (quoted separately at supplier cost)", "CKAPS, council, Bomba and landlord fees or deposits", "Architect or engineer endorsement unless appointed", "Structural works, roof and major plumbing", "Hidden defects found once work starts"],
        commercial: ["Loose furniture and equipment", "Authority, landlord and mall fees or deposits", "Architect or engineer endorsement unless appointed", "Structural works and major plumbing", "Hidden defects found once work starts"],
      },
      uncertaintyText: "The figure comes from Enoxin's rate card, which is built from the BQs of our past clinic, office and F&B projects. Quantities are worked out from your floor area, so your real layout moves the price. The range runs from 15% below to 10% above the rate-card figure, which is where our past standard projects landed. Mixed-use, multi-lot or outstation jobs can fall outside it.",
      source: "Rates: Enoxin rate card, including SST.",
      adaptedNote: "We price this type of space with our nearest template (GP clinic for specialist clinics, office for gyms and wellness). We confirm it at the site visit.",
      sampleNote: "Some items here (kitchen exhaust, grease trap, display racks) use sample rates we are still confirming.",
      version: "Rate card",
      loading: "Working out your range…",
      rateNotice: {
        tag: "Real rates",
        title: "Where these figures come from",
        text: "Enoxin's own rate card, built from the BQs of past projects. It stays on our server: you see the range and the split by work section.",
      },
      next: "This is not a quotation. Send it as a project brief and we will arrange a free initial assessment.",
      toBrief: "Send as project brief",
      askWhatsapp: "Ask about this estimate on WhatsApp",
      waMessage: "Hi Enoxin, I used the estimator on your website:",
      errors: {
        industry: "Choose a type of space.",
        area: "Enter a floor area between 200 and 20,000 sqft.",
        spec: "Choose a finish level.",
        condition: "Choose what has to come out first.",
        rooms: "Enter a whole number of rooms between 0 and 60.",
        adjustments: "One of the other items is out of range.",
        unavailable: "The estimator is not set up on this server yet. Send us your brief and we will price it by hand.",
        network: "Could not reach the estimator. Check your connection and try again.",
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
      lead: "Jawab beberapa soalan dan lihat julat indikatif untuk klinik anda, berserta apa yang termasuk dan apa yang tidak.",
      commercialTitle: "Dapatkan anggaran indikatif",
      commercialLead: "Pilih industri dan jawab beberapa soalan. Anda nampak julat, skop dan pengecualian sebelum kami minta butiran hubungan.",
      healthcareRedirect: "Nak buka klinik? EZ Estimate tanya soalan khusus untuk klinik.",
      industry: "Jenis ruang",
      industries: { gp: "Klinik GP", dental: "Klinik pergigian", aesthetic: "Klinik estetik", specialist: "Klinik pakar", retail: "Kedai & butik", fnb: "Kafe & F&B", office: "Pejabat korporat", wellness: "Gim, wellness & lain-lain" },
      area: "Keluasan lantai (kaki persegi)",
      areaHint: "Antara 200 dan 20,000 kaki persegi. Anggaran kasar pun cukup.",
      spec: "Tahap kemasan",
      specs: {
        essential: { label: "Asas", hint: "Partition, lantai, siling dan joinery lebih ringkas" },
        signature: { label: "Standard", hint: "Kemasan biasa kami" },
        premium: { label: "Premium", hint: "Kemasan gred tinggi, feature wall dan joinery" },
      },
      condition: "Apa yang perlu dibuang dulu?",
      conditions: {
        none: { label: "Tiada", hint: "Premis kosong" },
        light: { label: "Sebahagian dinding atau kelengkapan", hint: "Roboh dan buang ringan" },
        heavy: { label: "Fit-out lama sepenuhnya", hint: "Roboh berat dulu" },
      },
      rooms: "Bilik tertutup",
      roomsHint: "Bilik konsultasi, rawatan, pejabat atau persalinan. Kami cadangkan nombor ikut keluasan.",
      adjust: "Item lain",
      adjustHint: "Dicadangkan ikut keluasan. Ubah kalau anda sudah tahu.",
      adjustNames: {
        toilets: "Tandas untuk dibaik pulih",
        signage_outdoor: "Signboard 3D luar",
        three_phase: "Naik taraf ke bekalan 3 fasa",
        dental_chairs: "Kerusi pergigian (paip air, sedutan dan udara)",
        xray_rooms: "Bilik X-ray (berlapik plumbum)",
        kitchen_hood: "Hud dapur dan ekzos",
      },
      yes: "Ya",
      result: "Julat indikatif",
      perSqft: "sekaki persegi",
      breakdown: "Ke mana duit pergi",
      sections: {
        prelim: "Reka bentuk dan kerja roboh",
        wall: "Partition, kerja basah dan tandas",
        door: "Pintu dan pintu masuk kaca",
        mne: "Elektrik, lampu dan aircond",
        floor: "Lantai dan siling",
        carpentry: "Kaunter, kabinet dan signage",
        other: "Kerja lain",
      },
      breakdownNote: "Tengah julat, ikut seksyen kerja.",
      includedFree: "Termasuk tanpa caj",
      includedNames: {
        ckaps: "Pengurusan permohonan CKAPS",
        ramp: "Ramp akses mudah alih",
        cctv: "CCTV, 4 saluran",
        accessDoor: "Sistem access door",
        xraySubDb: "Isolator dan sub-DB untuk bilik X-ray",
        relocate: "Pindah barang dari premis lama",
        other: "Item lain yang disenaraikan dalam BQ",
      },
      included: "Biasanya termasuk",
      excluded: "Tidak termasuk",
      uncertainty: "Kenapa ia julat",
      scope: {
        healthcare: ["Layout 2D dan reka bentuk 3D", "Roboh dan buang", "Partition gypsum untuk bilik", "Feature wall dengan LED", "Pintu bilik (lebar CKAPS bila perlu) dan pintu masuk kaca", "Aircond, lampu dan soket", "Siling plaster dan lantai SPC", "Kaunter reception, dispensary dan kabinet", "Signboard luar"],
        commercial: ["Layout 2D dan reka bentuk 3D", "Roboh dan buang", "Partition dan feature wall", "Pintu dan pintu masuk kaca", "Aircond, lampu dan soket", "Siling plaster dan lantai SPC", "Kaunter dan kabinet terbina dalam", "Signage"],
      },
      exclusions: {
        healthcare: ["Peralatan perubatan, estetik dan IT", "Perabot lepas (sebut harga berasingan ikut kos supplier)", "Fi atau deposit CKAPS, majlis, Bomba dan tuan rumah", "Pengesahan arkitek atau jurutera kecuali dilantik", "Kerja struktur, bumbung dan paip besar", "Kecacatan tersembunyi yang ditemui semasa kerja"],
        commercial: ["Perabot dan peralatan lepas", "Fi atau deposit pihak berkuasa, tuan rumah dan mall", "Pengesahan arkitek atau jurutera kecuali dilantik", "Kerja struktur dan paip besar", "Kecacatan tersembunyi yang ditemui semasa kerja"],
      },
      uncertaintyText: "Angka ini dari rate card Enoxin, yang dibina daripada BQ projek klinik, pejabat dan F&B kami yang lepas. Kuantiti dikira ikut keluasan lantai, jadi layout sebenar anda akan mengubah harga. Julat ini dari 15% bawah hingga 10% atas angka rate card, iaitu di mana projek standard kami yang lepas berakhir. Projek campuran, berbilang lot atau luar kawasan boleh terkeluar dari julat ini.",
      source: "Kadar: rate card Enoxin, termasuk SST.",
      adaptedNote: "Jenis ruang ini dikira dengan templat terdekat kami (klinik GP untuk klinik pakar, pejabat untuk gim dan wellness). Kami sahkan semasa lawatan tapak.",
      sampleNote: "Sebahagian item di sini (ekzos dapur, grease trap, rak paparan) guna kadar contoh yang masih kami sahkan.",
      version: "Rate card",
      loading: "Sedang kira julat anda…",
      rateNotice: {
        tag: "Kadar sebenar",
        title: "Dari mana angka ini",
        text: "Rate card Enoxin sendiri, dibina daripada BQ projek lepas. Ia kekal di server kami: anda nampak julat dan pecahan ikut seksyen kerja.",
      },
      next: "Ini bukan sebut harga. Hantar sebagai ringkasan projek dan kami aturkan penilaian awal percuma.",
      toBrief: "Hantar sebagai ringkasan projek",
      askWhatsapp: "Tanya tentang anggaran ini di WhatsApp",
      waMessage: "Hai Enoxin, saya guna kalkulator di laman web anda:",
      errors: {
        industry: "Pilih jenis ruang.",
        area: "Masukkan keluasan antara 200 dan 20,000 kaki persegi.",
        spec: "Pilih tahap kemasan.",
        condition: "Pilih apa yang perlu dibuang dulu.",
        rooms: "Masukkan nombor bulat antara 0 dan 60.",
        adjustments: "Salah satu item lain di luar julat.",
        unavailable: "Kalkulator belum disediakan di server ini. Hantar ringkasan projek dan kami kira secara manual.",
        network: "Tak dapat sambung ke kalkulator. Semak sambungan dan cuba lagi.",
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
