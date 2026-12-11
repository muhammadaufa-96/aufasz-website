import type { Lang } from "@/lib/i18n";

/**
 * Finished Enoxin projects, as already published by Enoxin on enoxin.my (project portfolio, April 2026),
 * plus recent handovers from Enoxin's own "Project yang dh siap" photo folder (December 2026).
 * Names and places are the ones Enoxin published, the client's own signage shows, or Aufa confirmed;
 * `place` is optional and left out where Enoxin has not confirmed it. Photos are the original uploads, not the
 * AI-enhanced "featured" versions, re-saved without EXIF/GPS data. No prices, floor areas or dates
 * are shown because enoxin.my does not publish them. Add those only from Enoxin's own records.
 */
export type Sector = "healthcare" | "commercial" | "residential";
type T = Record<Lang, string>;
export type ProjectPhoto = { src: string; w: number; h: number; alt: T };
export type Project = { slug: string; name: string; sector: Sector; place?: string; kind: T; photos: ProjectPhoto[] };

const p = (slug: string, n: number, w: number, h: number, en: string, ms: string): ProjectPhoto => ({
  src: `/projects/${slug}/${n}.jpg`,
  w,
  h,
  alt: { en, ms },
});

export const PROJECTS: Project[] = [
  // Healthcare
  {
    slug: "luma-clinic",
    name: "Luma Clinic",
    sector: "healthcare",
    place: "Petaling Jaya",
    kind: { en: "Aesthetic clinic", ms: "Klinik estetik" },
    photos: [
      p("luma-clinic", 1, 960, 1280, "Reception counter under a curved, cove-lit ceiling", "Kaunter penyambut tetamu di bawah siling melengkung berlampu tersembunyi"),
      p("luma-clinic", 2, 960, 1280, "Lounge with a curved sofa against a navy feature wall", "Ruang rehat dengan sofa melengkung di depan dinding ciri biru gelap"),
      p("luma-clinic", 3, 960, 1280, "Waiting area on a timber floor inlay", "Ruang menunggu di atas lantai kayu berbentuk"),
      p("luma-clinic", 4, 960, 1280, "Rounded, lit archway into the treatment corridor", "Gerbang melengkung berlampu ke koridor rawatan"),
      p("luma-clinic", 5, 960, 1280, "Treatment room with an arched, backlit headwall", "Bilik rawatan dengan dinding kepala gerbang berlampu belakang"),
      p("luma-clinic", 6, 960, 1280, "Corridor of timber doors with cove lighting", "Koridor pintu kayu dengan lampu tersembunyi"),
      p("luma-clinic", 7, 960, 1280, "Frosted glass partition beside the lounge", "Partition kaca kabur di sebelah ruang rehat"),
    ],
  },
  {
    slug: "mediq-clinics-kl-city-clinic",
    name: "MediQ Clinics, KL City Clinic",
    sector: "healthcare",
    place: "Gombak",
    kind: { en: "Medical clinic", ms: "Klinik perubatan" },
    photos: [
      p("mediq-clinics-kl-city-clinic", 1, 960, 1280, "Waiting area with arch feature wall and terrazzo floor", "Ruang menunggu dengan dinding ciri gerbang dan lantai terrazzo"),
      p("mediq-clinics-kl-city-clinic", 2, 960, 1280, "Reception counter with timber slat wall and lit signage", "Kaunter penyambut tetamu dengan dinding bilah kayu dan papan tanda berlampu"),
      p("mediq-clinics-kl-city-clinic", 3, 960, 1280, "Treatment room with sink cabinet and examination couch", "Bilik rawatan dengan kabinet sinki dan katil pemeriksaan"),
    ],
  },
  {
    slug: "pearl-care-dental",
    name: "Klinik Pergigian Pearl Care Dental",
    sector: "healthcare",
    place: "Kulim",
    kind: { en: "Dental clinic", ms: "Klinik pergigian" },
    photos: [
      p("pearl-care-dental", 1, 960, 1280, "Curved reception counter under a lit tooth logo", "Kaunter penyambut tetamu melengkung di bawah logo gigi berlampu"),
      p("pearl-care-dental", 2, 960, 1280, "Surgery cabinets with stone-look worktop", "Kabinet bilik rawatan dengan permukaan kemasan batu"),
      p("pearl-care-dental", 3, 960, 1280, "L-shaped sterilisation counter with twin sinks", "Kaunter sterilisasi bentuk L dengan sinki berkembar"),
    ],
  },
  {
    slug: "klinik-rasa-sihat",
    name: "Klinik Rasa Sihat",
    sector: "healthcare",
    place: "Desa Coalfields",
    kind: { en: "Medical clinic", ms: "Klinik perubatan" },
    photos: [
      p("klinik-rasa-sihat", 1, 960, 1280, "Curved reception counter against sage-green wall panels", "Kaunter penyambut tetamu melengkung dengan panel dinding hijau sage"),
      p("klinik-rasa-sihat", 2, 960, 1280, "Pantry cabinets with green herringbone tiles", "Kabinet pantri dengan jubin hijau corak herringbone"),
      p("klinik-rasa-sihat", 3, 960, 1280, "Dispensary shelving in timber and white", "Rak dispensari kayu dan putih"),
    ],
  },
  {
    slug: "osel-clinic",
    name: "Osel Clinic",
    sector: "healthcare",
    place: "Kuala Lumpur",
    kind: { en: "Clinic", ms: "Klinik" },
    photos: [
      p("osel-clinic", 1, 960, 1280, "Corridor of arched doors leading to an arched city-view window", "Koridor pintu gerbang menuju tingkap gerbang berpemandangan bandar"),
    ],
  },
  {
    slug: "klinik-pergigian-sinaran",
    name: "Klinik Pergigian Sinaran",
    sector: "healthcare",
    place: "Petaling Jaya",
    kind: { en: "Dental clinic", ms: "Klinik pergigian" },
    photos: [
      p("klinik-pergigian-sinaran", 1, 479, 384, "Waiting area and curved reception counter", "Ruang menunggu dan kaunter penyambut tetamu melengkung"),
      p("klinik-pergigian-sinaran", 2, 576, 730, "Marble-look reception counter with LED strip", "Kaunter penyambut tetamu kemasan marmar dengan jalur LED"),
      p("klinik-pergigian-sinaran", 3, 480, 388, "Glass shopfront and entrance", "Hadapan kedai dan pintu masuk kaca"),
      p("klinik-pergigian-sinaran", 4, 576, 730, "Corridor to the treatment rooms", "Koridor ke bilik rawatan"),
    ],
  },
  {
    slug: "aesthetic-royal-clinic",
    name: "Aesthetic Royal Clinic",
    sector: "healthcare",
    place: "Melawati",
    kind: { en: "Aesthetic clinic", ms: "Klinik estetik" },
    photos: [
      p("aesthetic-royal-clinic", 3, 398, 321, "Reception with curved feature wall", "Kaunter penyambut tetamu dengan dinding ciri melengkung"),
      p("aesthetic-royal-clinic", 1, 480, 388, "Corridor with arched timber door", "Koridor dengan pintu kayu berbentuk gerbang"),
      p("aesthetic-royal-clinic", 2, 576, 730, "Lounge counter with bar stools", "Kaunter lounge dengan kerusi tinggi"),
      p("aesthetic-royal-clinic", 4, 576, 730, "Room with built-in display shelves", "Bilik dengan rak paparan terbina dalam"),
    ],
  },
  {
    slug: "nova-clinic",
    name: "Nova Clinic",
    sector: "healthcare",
    place: "Petaling Jaya & Seri Kembangan",
    kind: { en: "Medical clinic", ms: "Klinik perubatan" },
    photos: [
      p("nova-clinic", 1, 535, 675, "Reception under a cove-lit ceiling", "Kaunter penyambut tetamu di bawah siling berlampu tersembunyi"),
      p("nova-clinic", 3, 576, 730, "Reception counter with LED base", "Kaunter penyambut tetamu dengan LED di tapak"),
      p("nova-clinic", 2, 480, 387, "Treatment room with sink and cabinets", "Bilik rawatan dengan sinki dan kabinet"),
      p("nova-clinic", 4, 480, 388, "Treatment room with couch and curtain track", "Bilik rawatan dengan katil dan rel langsir"),
    ],
  },
  {
    slug: "klinik-pergigian-dr-jeffrey",
    name: "Klinik Pergigian Dr Jeffrey",
    sector: "healthcare",
    place: "Telok Panglima Garang",
    kind: { en: "Dental clinic", ms: "Klinik pergigian" },
    photos: [
      p("klinik-pergigian-dr-jeffrey", 3, 576, 730, "Reception counter and waiting area", "Kaunter penyambut tetamu dan ruang menunggu"),
      p("klinik-pergigian-dr-jeffrey", 4, 479, 384, "Dental surgery with chair", "Bilik rawatan pergigian dengan kerusi"),
      p("klinik-pergigian-dr-jeffrey", 2, 576, 730, "Room door with marble-look wall", "Pintu bilik dengan dinding kemasan marmar"),
      p("klinik-pergigian-dr-jeffrey", 1, 372, 300, "Shopfront with clinic signboard", "Hadapan kedai dengan papan tanda klinik"),
    ],
  },
  {
    slug: "my-dental-care",
    name: "My Dental Care",
    sector: "healthcare",
    place: "Petaling Jaya, Cheras, Ampang & Perak",
    kind: { en: "Dental clinics, several branches", ms: "Klinik pergigian, beberapa cawangan" },
    photos: [
      p("my-dental-care", 2, 576, 730, "Reception counter with lit logo", "Kaunter penyambut tetamu dengan logo bercahaya"),
      p("my-dental-care", 3, 576, 730, "Glass entrance into the clinic", "Pintu masuk kaca ke klinik"),
      p("my-dental-care", 1, 960, 776, "Shopfront with clinic signboard", "Hadapan kedai dengan papan tanda klinik"),
    ],
  },
  {
    slug: "klinik-perubatan-nor",
    name: "Klinik Perubatan Nor",
    sector: "healthcare",
    place: "Terengganu",
    kind: { en: "Medical clinic", ms: "Klinik perubatan" },
    photos: [
      p("klinik-perubatan-nor", 2, 576, 730, "Curved reception counter", "Kaunter penyambut tetamu melengkung"),
      p("klinik-perubatan-nor", 3, 480, 388, "Room with timber door and sink", "Bilik dengan pintu kayu dan sinki"),
      p("klinik-perubatan-nor", 4, 576, 730, "Dispensary shelving", "Rak dispensari"),
      p("klinik-perubatan-nor", 1, 480, 388, "Shopfront with clinic signboard", "Hadapan kedai dengan papan tanda klinik"),
    ],
  },
  {
    slug: "estetika-medispa",
    name: "Estetika Medispa",
    sector: "healthcare",
    place: "Kulim, Kedah",
    kind: { en: "Medispa", ms: "Medispa" },
    photos: [
      p("estetika-medispa", 3, 748, 946, "Reception counter against a pink wall", "Kaunter penyambut tetamu dengan dinding merah jambu"),
      p("estetika-medispa", 2, 818, 1035, "Lounge with arched opening", "Lounge dengan bukaan berbentuk gerbang"),
      p("estetika-medispa", 4, 594, 479, "Treatment room with lit arch niche", "Bilik rawatan dengan ceruk gerbang berlampu"),
      p("estetika-medispa", 1, 673, 541, "Shopfront signboard", "Papan tanda hadapan kedai"),
    ],
  },
  {
    slug: "perdana-veterinary",
    name: "Perdana Veterinary Centre",
    sector: "healthcare",
    place: "Damansara Perdana",
    kind: { en: "Veterinary clinic", ms: "Klinik veterinar" },
    photos: [
      p("perdana-veterinary", 2, 908, 1150, "Reception counter with timber panels", "Kaunter penyambut tetamu dengan panel kayu"),
      p("perdana-veterinary", 3, 754, 605, "Waiting area with wave feature wall", "Ruang menunggu dengan dinding ciri beralun"),
      p("perdana-veterinary", 4, 486, 616, "Animal holding kennels", "Kandang haiwan"),
      p("perdana-veterinary", 1, 908, 732, "Shopfront with clinic signboard", "Hadapan kedai dengan papan tanda klinik"),
    ],
  },
  // Commercial
  {
    slug: "butik-hijannah",
    name: "Butik Hijannah",
    sector: "commercial",
    place: "MyTown, Kuala Lumpur",
    kind: { en: "Boutique", ms: "Butik" },
    photos: [
      p("butik-hijannah", 3, 467, 375, "Shop floor with display island", "Lantai kedai dengan pulau paparan"),
      p("butik-hijannah", 1, 504, 639, "Shopfront and entrance", "Hadapan kedai dan pintu masuk"),
      p("butik-hijannah", 2, 525, 666, "Cashier counter", "Kaunter juruwang"),
      p("butik-hijannah", 4, 467, 375, "Fitting room area with arched mirror", "Ruang bilik persalinan dengan cermin gerbang"),
    ],
  },
  {
    slug: "cafe-melaka",
    name: "Café and restaurant",
    sector: "commercial",
    place: "Melaka",
    kind: { en: "Café", ms: "Kafe" },
    photos: [
      p("cafe-melaka", 1, 446, 360, "Dining area with booth seating", "Ruang makan dengan tempat duduk booth"),
      p("cafe-melaka", 2, 461, 581, "Service counter with hanging planters", "Kaunter servis dengan pasu gantung"),
    ],
  },
  {
    slug: "massa-office",
    name: "MASSA office",
    sector: "commercial",
    place: "Bandar Saujana Putra",
    kind: { en: "Association office", ms: "Pejabat persatuan" },
    photos: [
      p("massa-office", 1, 480, 388, "Meeting room with feature ceiling lines", "Bilik mesyuarat dengan garis siling ciri"),
      p("massa-office", 2, 908, 1150, "Glass meeting room and open office", "Bilik mesyuarat kaca dan pejabat terbuka"),
      p("massa-office", 3, 908, 1150, "Corridor with curved feature wall", "Koridor dengan dinding ciri melengkung"),
      p("massa-office", 4, 480, 388, "Full-height cabinet wall with LED", "Dinding kabinet penuh dengan LED"),
    ],
  },
  {
    slug: "law-firm-sepang",
    name: "Law firm",
    sector: "commercial",
    place: "Sepang",
    kind: { en: "Office", ms: "Pejabat" },
    photos: [
      p("law-firm-sepang", 1, 576, 730, "Reception counter and logo wall", "Kaunter penyambut tetamu dan dinding logo"),
      p("law-firm-sepang", 3, 576, 730, "Room with ring lights", "Bilik dengan lampu cincin"),
      p("law-firm-sepang", 4, 480, 388, "Lit arch feature wall", "Dinding ciri gerbang berlampu"),
      p("law-firm-sepang", 2, 446, 359, "Firm signage", "Papan tanda firma"),
    ],
  },
  {
    slug: "sma-puncak-alam",
    name: "Sekolah Menengah Agama",
    sector: "commercial",
    place: "Puncak Alam",
    kind: { en: "School office", ms: "Pejabat sekolah" },
    photos: [
      p("sma-puncak-alam", 1, 430, 345, "Office with desks and track lights", "Pejabat dengan meja dan lampu trek"),
      p("sma-puncak-alam", 3, 409, 330, "Meeting tables", "Meja mesyuarat"),
      p("sma-puncak-alam", 2, 454, 366, "Glass entrance with screen panel", "Pintu masuk kaca dengan panel skrin"),
    ],
  },
  {
    slug: "warehouse-bangi",
    name: "Warehouse and factory",
    sector: "commercial",
    place: "Bangi",
    kind: { en: "Warehouse", ms: "Gudang" },
    photos: [p("warehouse-bangi", 1, 710, 681, "Mezzanine with steel staircase", "Mezanin dengan tangga keluli")],
  },
  // Residential
  {
    slug: "landed-putrajaya",
    name: "Landed home",
    sector: "residential",
    place: "Putrajaya",
    kind: { en: "House", ms: "Rumah" },
    photos: [
      p("landed-putrajaya", 1, 479, 384, "Living area with slat wall and arched door", "Ruang tamu dengan dinding bilah kayu dan pintu gerbang"),
      p("landed-putrajaya", 2, 576, 730, "Lit arch TV wall", "Dinding TV gerbang berlampu"),
      p("landed-putrajaya", 3, 576, 730, "Arched glass door", "Pintu kaca gerbang"),
      p("landed-putrajaya", 4, 479, 384, "Ceiling with cove light and fan", "Siling dengan lampu tersembunyi dan kipas"),
    ],
  },
  {
    slug: "condo-telok-panglima-garang",
    name: "Condominium",
    sector: "residential",
    place: "Telok Panglima Garang",
    kind: { en: "Apartment", ms: "Kondominium" },
    photos: [
      p("condo-telok-panglima-garang", 1, 458, 578, "Double-height living room", "Ruang tamu dua tingkat"),
      p("condo-telok-panglima-garang", 3, 492, 621, "Corridor with wall moulding", "Koridor dengan bingkai dinding"),
      p("condo-telok-panglima-garang", 2, 413, 334, "Entrance door and shoe cabinet", "Pintu masuk dan kabinet kasut"),
    ],
  },
  {
    slug: "spnb-house-kedah",
    name: "SPNB house",
    sector: "residential",
    place: "Kedah",
    kind: { en: "New-build house", ms: "Rumah binaan baharu" },
    photos: [
      p("spnb-house-kedah", 1, 436, 351, "Finished house", "Rumah yang siap"),
      p("spnb-house-kedah", 2, 461, 581, "Light steel wall frame during construction", "Rangka dinding keluli ringan semasa pembinaan"),
      p("spnb-house-kedah", 3, 442, 357, "Roof frame going up", "Rangka bumbung sedang dipasang"),
      p("spnb-house-kedah", 4, 462, 583, "Finished house from the side", "Rumah yang siap dari sisi"),
    ],
  },
];

export const SECTORS: Sector[] = ["healthcare", "commercial", "residential"];

/** Homepage selection: healthcare-led (3 of 5), retail and F&B one look away. */
export const FEATURED: { slug: string; photo: number }[] = [
  { slug: "luma-clinic", photo: 0 },
  { slug: "klinik-pergigian-sinaran", photo: 0 },
  { slug: "mediq-clinics-kl-city-clinic", photo: 0 },
  { slug: "butik-hijannah", photo: 0 },
  { slug: "cafe-melaka", photo: 0 },
];
