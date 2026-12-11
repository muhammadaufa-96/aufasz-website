import { defineContent } from "@/lib/i18n";
import type { ClinicType } from "@/lib/planner";

export const CLINIC_TYPES: readonly ClinicType[] = ["gp", "dental", "aesthetic", "specialist"];
export const TOOL_KEYS = ["calculator", "planner", "ckaps", "assistant"] as const;
export type ToolKey = (typeof TOOL_KEYS)[number];

interface ClinicPage {
  name: string;
  short: string;
  title: string;
  lead: string;
  spaces: string[];
  questions: string[];
  early: string[];
}

interface ToolInfo {
  name: string;
  does: string;
  doesNot: string;
  cta: string;
}

export const healthcare = defineContent<{
  meta: { title: string; description: string };
  subnav: { label: string; types: string; tools: string };
  hero: { brandBy: string; title: string; lead: string; choose: string };
  toolsTitle: string;
  toolsLead: string;
  tools: Record<ToolKey, ToolInfo>;
  flowTitle: string;
  flow: string[];
  built: { title: string; text: string; cta: string };
  ckaps: { title: string; text: string; source: string; limits: string };
  track: { title: string; text: string };
  clinics: Record<ClinicType, ClinicPage>;
  clinicPage: { spaces: string; questions: string; early: string; earlyNote: string; toolsTitle: string; other: string };
  backToHub: string;
}>({
  en: {
    meta: {
      title: "ezclinic by Enoxin: clinic design & build",
      description:
        "Plan, design and build your GP, dental, aesthetic or specialist clinic. Get an indicative cost range, a conceptual room plan and a readiness checklist online.",
    },
    subnav: { label: "ezclinic", types: "Clinic types", tools: "EZ tools" },
    hero: {
      brandBy: "by Enoxin",
      title: "Your clinic. Made easy.",
      lead: "Plan, design and build your clinic with specialist renovation support. Start with your clinic type, then use the EZ tools to prepare before we meet.",
      choose: "What kind of clinic?",
    },
    toolsTitle: "Four tools to prepare with",
    toolsLead: "Each tool tells you what it can do and what it can't. None of them replaces a site visit or professional review.",
    tools: {
      calculator: {
        name: "EZ Estimate",
        does: "Clinic type, area, finish, rooms and removal works give you an indicative range from our rate card, with scope and exclusions.",
        doesNot: "It is not a quotation. The final price comes after a site visit.",
        cta: "Estimate my clinic",
      },
      planner: {
        name: "EZ Planner",
        does: "Sketches conceptual zoning for reception, consultation, treatment, support and circulation, and lists what a professional still needs to check.",
        doesNot: "It is never construction-ready and never an approved drawing.",
        cta: "Sketch my layout",
      },
      ckaps: {
        name: "EZ Check",
        does: "Shows which planning information you already have and what is missing before a consultation.",
        doesNot: "It gives no regulatory pass or fail.",
        cta: "Check my readiness",
      },
      assistant: {
        name: "EZ Assistant",
        does: "Asks the questions we would ask first, then points you to the right tool or a person.",
        doesNot: "In this preview it follows a script. No AI is connected yet.",
        cta: "Start the questions",
      },
    },
    flowTitle: "From first click to final quotation",
    flow: [
      "Choose GP, dental, aesthetic or specialist",
      "Use EZ Estimate, Planner, Check or Assistant",
      "Send your project brief for a free initial assessment",
      "Receive a preliminary estimate",
      "Book a paid site visit",
      "Receive the final quotation",
    ],
    built: {
      title: "Clinics we have built",
      text: "Dental, medical, aesthetic and veterinary clinics, from Petaling Jaya to Kulim and Terengganu.",
      cta: "See all clinic projects",
    },
    ckaps: {
      title: "About CKAPS",
      text: "CKAPS (Cawangan Kawalan Amalan Perubatan Swasta) is the Ministry of Health unit for private medical practice. We plan your renovation with its registration process in mind.",
      source: "Official information: medicalprac.moh.gov.my",
      limits: "Our tools and our team can help you prepare. Neither can guarantee approval. That decision belongs to the authorities.",
    },
    track: {
      title: "Coming later: EZ Track",
      text: "A secure portal for clients during the build: milestones, site photos, documents and payments.",
    },
    clinics: {
      gp: {
        name: "GP clinic",
        short: "GP",
        title: "GP clinic design and build",
        lead: "A general practice runs on flow: patients in, consulted, treated, dispensed and out. We plan the rooms around that flow and your patient numbers.",
        spaces: ["Reception and waiting", "Consultation rooms", "Treatment or procedure room", "Dispensary", "Patient toilet", "Utility and store"],
        questions: ["How many doctors work at the same time?", "Is the premise vacant, and do you have a floor plan?", "Do you need a treatment room, and for what procedures?", "Will you dispense medicine on site?"],
        early: ["Where the existing plumbing runs, for sinks and toilets", "Power supply and aircond capacity", "Landlord approval for renovation and signage"],
      },
      dental: {
        name: "Dental clinic",
        short: "Dental",
        title: "Dental clinic design and build",
        lead: "Dental surgeries depend on services under the floor and in the walls: air, suction, water and drainage to every chair. We plan those routes before the finishes.",
        spaces: ["Reception and waiting", "Dental surgeries", "Sterilisation room", "X-ray room", "Patient toilet", "Plant space for compressor and suction"],
        questions: ["How many chairs now, and how many later?", "Will you have an X-ray room or OPG?", "Is the floor raised or can services run under it?", "Which chair and equipment supplier are you using?"],
        early: ["X-ray room shielding, assessed by a qualified professional", "Noise and ventilation for compressor and suction plant", "Drainage falls to each chair"],
      },
      aesthetic: {
        name: "Aesthetic clinic",
        short: "Aesthetic",
        title: "Aesthetic clinic design and build",
        lead: "Aesthetic patients judge the clinic the moment they walk in. We balance a calm, premium front of house with clinical rooms that are easy to keep clean.",
        spaces: ["Reception and lounge", "Consultation room", "Procedure rooms", "Laser or device room", "Sterilisation and clean utility", "Patient toilet"],
        questions: ["Which procedures and devices will you offer?", "How private should patient arrival and departure feel?", "Do any devices need special power or ventilation?", "What does your brand look like today?"],
        early: ["Power requirements for lasers and devices", "Lighting levels for treatment versus lounge", "Finishes that are easy to clean"],
      },
      specialist: {
        name: "Specialist clinic",
        short: "Specialist",
        title: "Specialist clinic design and build",
        lead: "ENT, paediatric, women's health and other specialist clinics each bring their own equipment and room needs. We start from your procedures and work outwards.",
        spaces: ["Reception and waiting", "Consultation rooms", "Examination or procedure rooms", "Equipment room", "Patient toilet", "Utility and store"],
        questions: ["Which specialty, and what procedures will you perform here?", "What equipment needs fixed services or a dedicated room?", "How many specialists consult at the same time?", "Do you need separate waiting areas?"],
        early: ["Equipment loads and dedicated power", "Acoustic privacy between rooms", "Accessibility from the car park to the consultation room"],
      },
    },
    clinicPage: {
      spaces: "Spaces we usually plan",
      questions: "Questions we will ask you",
      early: "Things to raise early",
      earlyNote: "These are planning points to discuss with us and your professional advisers. They are not a list of regulatory requirements.",
      toolsTitle: "Prepare with the EZ tools",
      other: "Other clinic types",
    },
    backToHub: "Back to ezclinic",
  },
  ms: {
    meta: {
      title: "ezclinic by Enoxin: reka bentuk & bina klinik",
      description:
        "Rancang, reka dan bina klinik GP, pergigian, estetik atau pakar anda. Dapatkan julat kos indikatif, pelan bilik konsep dan senarai semak kesediaan dalam talian.",
    },
    subnav: { label: "ezclinic", types: "Jenis klinik", tools: "Alat EZ" },
    hero: {
      brandBy: "by Enoxin",
      title: "Klinik anda. Kami mudahkan.",
      lead: "Rancang, reka dan bina klinik anda dengan sokongan pakar renovasi. Mula dengan jenis klinik, kemudian guna alat EZ untuk bersedia sebelum kita berjumpa.",
      choose: "Klinik jenis apa?",
    },
    toolsTitle: "Empat alat untuk bersedia",
    toolsLead: "Setiap alat terangkan apa yang ia boleh buat dan apa yang tak boleh. Tiada satu pun menggantikan lawatan tapak atau semakan profesional.",
    tools: {
      calculator: {
        name: "EZ Estimate",
        does: "Jenis klinik, keluasan, kemasan, bilik dan kerja roboh memberi julat indikatif dari rate card kami, berserta skop dan pengecualian.",
        doesNot: "Ini bukan sebut harga. Harga akhir diberi lepas lawatan tapak.",
        cta: "Anggar klinik saya",
      },
      planner: {
        name: "EZ Planner",
        does: "Melakar zon konsep untuk kaunter, konsultasi, rawatan, sokongan dan laluan, serta senaraikan perkara yang profesional masih perlu semak.",
        doesNot: "Ia bukan lukisan pembinaan dan bukan lukisan yang diluluskan.",
        cta: "Lakar layout saya",
      },
      ckaps: {
        name: "EZ Check",
        does: "Tunjuk maklumat perancangan yang anda dah ada dan apa yang masih kurang sebelum konsultasi.",
        doesNot: "Ia tidak memberi keputusan lulus atau gagal dari segi peraturan.",
        cta: "Semak kesediaan saya",
      },
      assistant: {
        name: "EZ Assistant",
        does: "Tanya soalan yang biasa kami tanya dulu, kemudian tunjuk alat yang sesuai atau sambung ke orang kami.",
        doesNot: "Dalam pratonton ini ia ikut skrip. AI belum disambungkan.",
        cta: "Mula soalan",
      },
    },
    flowTitle: "Dari klik pertama sampai sebut harga akhir",
    flow: [
      "Pilih GP, pergigian, estetik atau pakar",
      "Guna EZ Estimate, Planner, Check atau Assistant",
      "Hantar ringkasan projek untuk penilaian awal percuma",
      "Terima anggaran awal",
      "Tempah lawatan tapak berbayar",
      "Terima sebut harga akhir",
    ],
    built: {
      title: "Klinik yang kami bina",
      text: "Klinik pergigian, perubatan, estetik dan veterinar, dari Petaling Jaya hingga Kulim dan Terengganu.",
      cta: "Lihat semua projek klinik",
    },
    ckaps: {
      title: "Tentang CKAPS",
      text: "CKAPS (Cawangan Kawalan Amalan Perubatan Swasta) ialah unit Kementerian Kesihatan untuk amalan perubatan swasta. Kami rancang renovasi anda dengan proses pendaftarannya dalam fikiran.",
      source: "Maklumat rasmi: medicalprac.moh.gov.my",
      limits: "Alat dan pasukan kami boleh bantu anda bersedia. Tiada siapa antara kami boleh jamin kelulusan. Keputusan itu milik pihak berkuasa.",
    },
    track: {
      title: "Akan datang: EZ Track",
      text: "Portal selamat untuk klien semasa pembinaan: milestone, gambar tapak, dokumen dan bayaran.",
    },
    clinics: {
      gp: {
        name: "Klinik GP",
        short: "GP",
        title: "Reka bentuk dan bina klinik GP",
        lead: "Klinik am bergantung pada aliran: pesakit masuk, jumpa doktor, dirawat, ambil ubat dan keluar. Kami susun bilik ikut aliran itu dan jumlah pesakit anda.",
        spaces: ["Kaunter dan ruang menunggu", "Bilik konsultasi", "Bilik rawatan atau prosedur", "Dispensari", "Tandas pesakit", "Utiliti dan stor"],
        questions: ["Berapa doktor bertugas pada masa yang sama?", "Premis dah kosong, dan ada pelan lantai?", "Perlu bilik rawatan, untuk prosedur apa?", "Ubat akan didispens di klinik?"],
        early: ["Laluan paip sedia ada untuk sinki dan tandas", "Bekalan elektrik dan kapasiti aircond", "Kebenaran tuan rumah untuk renovasi dan signage"],
      },
      dental: {
        name: "Klinik pergigian",
        short: "Pergigian",
        title: "Reka bentuk dan bina klinik pergigian",
        lead: "Surgeri pergigian bergantung pada servis bawah lantai dan dalam dinding: udara, sedutan, air dan saliran ke setiap kerusi. Kami rancang laluan itu dulu sebelum kemasan.",
        spaces: ["Kaunter dan ruang menunggu", "Surgeri pergigian", "Bilik sterilisasi", "Bilik X-ray", "Tandas pesakit", "Ruang loji untuk compressor dan suction"],
        questions: ["Berapa kerusi sekarang, dan berapa nanti?", "Ada bilik X-ray atau OPG?", "Lantai dinaikkan, atau servis boleh lalu bawah lantai?", "Pembekal kerusi dan peralatan mana yang anda guna?"],
        early: ["Perisai bilik X-ray, dinilai oleh profesional bertauliah", "Bunyi dan pengudaraan untuk loji compressor dan suction", "Kecerunan saliran ke setiap kerusi"],
      },
      aesthetic: {
        name: "Klinik estetik",
        short: "Estetik",
        title: "Reka bentuk dan bina klinik estetik",
        lead: "Pesakit estetik menilai klinik sebaik saja melangkah masuk. Kami imbangkan ruang depan yang tenang dan premium dengan bilik klinikal yang senang dibersihkan.",
        spaces: ["Kaunter dan lounge", "Bilik konsultasi", "Bilik prosedur", "Bilik laser atau peranti", "Sterilisasi dan utiliti bersih", "Tandas pesakit"],
        questions: ["Prosedur dan peranti apa yang anda tawarkan?", "Sejauh mana privasi pesakit semasa datang dan keluar?", "Ada peranti yang perlukan elektrik atau pengudaraan khas?", "Macam mana rupa jenama anda sekarang?"],
        early: ["Keperluan elektrik untuk laser dan peranti", "Tahap pencahayaan bilik rawatan berbanding lounge", "Kemasan yang senang dibersihkan"],
      },
      specialist: {
        name: "Klinik pakar",
        short: "Pakar",
        title: "Reka bentuk dan bina klinik pakar",
        lead: "Klinik ENT, pediatrik, kesihatan wanita dan pakar lain ada peralatan dan keperluan bilik sendiri. Kami mula dari prosedur anda dan susun ke luar.",
        spaces: ["Kaunter dan ruang menunggu", "Bilik konsultasi", "Bilik pemeriksaan atau prosedur", "Bilik peralatan", "Tandas pesakit", "Utiliti dan stor"],
        questions: ["Kepakaran apa, dan prosedur apa yang akan dibuat di sini?", "Peralatan apa yang perlukan servis tetap atau bilik khas?", "Berapa pakar konsultasi pada masa yang sama?", "Perlu ruang menunggu berasingan?"],
        early: ["Beban peralatan dan bekalan elektrik khas", "Privasi bunyi antara bilik", "Akses OKU dari tempat letak kereta ke bilik konsultasi"],
      },
    },
    clinicPage: {
      spaces: "Ruang yang biasa kami rancang",
      questions: "Soalan yang kami akan tanya",
      early: "Perkara untuk dibincang awal",
      earlyNote: "Ini perkara perancangan untuk dibincang dengan kami dan penasihat profesional anda. Ini bukan senarai keperluan peraturan.",
      toolsTitle: "Bersedia dengan alat EZ",
      other: "Jenis klinik lain",
    },
    backToHub: "Kembali ke ezclinic",
  },
});
