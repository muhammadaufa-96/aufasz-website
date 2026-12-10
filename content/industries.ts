import { defineContent } from "@/lib/i18n";

export const INDUSTRIES = ["retail", "fnb", "office", "wellness"] as const;
export type Industry = (typeof INDUSTRIES)[number];

interface IndustryPage {
  metaTitle: string;
  metaDescription: string;
  title: string;
  lead: string;
  build: string[];
  questions: string[];
  styles?: { title: string; items: string[] };
}

export const industries = defineContent<{
  pages: Record<Industry, IndustryPage>;
  labels: { build: string; questions: string; estimate: string; contact: string; clinicCross: string; clinicCrossCta: string; others: string };
}>({
  en: {
    pages: {
      retail: {
        metaTitle: "Retail & boutique fit-out | Enoxin",
        metaDescription: "Shop and boutique design and build: display, fitting rooms, cashier and a fit-out that carries your brand.",
        title: "Retail and boutique fit-out",
        lead: "A shop has seconds to tell people what it sells and why it costs what it does. We design display, light and circulation so the product does the talking.",
        build: ["Display racks, shelving and feature walls", "Fitting rooms", "Cashier and wrapping counter", "Lighting for product and mood", "Shopfront and signage", "Storage behind the scenes"],
        questions: ["Is this a mall unit or a shoplot?", "What does your brand look like today?", "How much stock is on display versus in storage?", "Does the mall have fit-out guidelines and a handover date?"],
      },
      fnb: {
        metaTitle: "Café & F&B renovation | Enoxin",
        metaDescription: "Café and restaurant design and build: seating, bar, kitchen and the utilities that keep them running.",
        title: "Café and F&B renovation",
        lead: "In F&B, the kitchen sets the limits and the dining room sells the experience. We plan utilities first so the room you see works on a busy night.",
        build: ["Seating plan and banquettes", "Bar and service counter", "Kitchen layout and finishes", "Kitchen exhaust and hood", "Grease trap, water and drainage", "Lighting and acoustics"],
        questions: ["How many seats do you need?", "What will the kitchen cook, and with which equipment?", "Is there an existing kitchen exhaust route?", "Does the landlord allow wet works and gas?"],
      },
      office: {
        metaTitle: "Corporate office renovation | Enoxin",
        metaDescription: "Office design and build: reception, director office, meeting rooms, workstations and pantry, planned around your headcount.",
        title: "Corporate office renovation",
        lead: "Good offices start from headcount and how people work, not from a mood board. We plan reception, meeting rooms and workstations around your team.",
        build: ["Reception and waiting", "Director office", "Meeting rooms", "Workstations", "Pantry", "Access control and data cabling"],
        questions: ["How many employees now, and in two years?", "Is the premise bare, or does an old fit-out need to come out?", "How many meeting rooms, and what sizes?", "Do you need furniture in the scope?", "Where is the office, and when do you need to move in?"],
        styles: { title: "Visual styles we often discuss", items: ["Luxury corporate", "Minimalist", "Industrial", "Biophilic"] },
      },
      wellness: {
        metaTitle: "Gym, wellness & other commercial fit-out | Enoxin",
        metaDescription: "Design and build for gyms, studios, wellness centres, showrooms and other commercial spaces.",
        title: "Gym, wellness and other commercial spaces",
        lead: "Gyms, studios, showrooms and wellness centres each have their own loads, noise and wet areas. Tell us what happens in the room and we plan from there.",
        build: ["Studio and training floors", "Changing rooms and showers", "Treatment and therapy rooms", "Showroom display", "Acoustic treatment", "Ventilation and aircond"],
        questions: ["What activities happen in the space?", "Do you need showers or wet areas?", "Is there heavy equipment or impact on the floor?", "What are the opening hours and noise limits?"],
      },
    },
    labels: {
      build: "What we build",
      questions: "Questions we will ask you",
      estimate: "Get an indicative estimate",
      contact: "Talk to us",
      clinicCross: "Building a clinic?",
      clinicCrossCta: "Go to ezclinic",
      others: "Other industries",
    },
  },
  ms: {
    pages: {
      retail: {
        metaTitle: "Fit-out kedai & butik | Enoxin",
        metaDescription: "Reka bentuk dan bina kedai dan butik: paparan, bilik persalinan, kaunter bayaran dan fit-out yang membawa jenama anda.",
        title: "Fit-out kedai dan butik",
        lead: "Kedai cuma ada beberapa saat untuk beritahu orang apa yang dijual dan kenapa harganya begitu. Kami reka paparan, lampu dan laluan supaya produk yang bercakap.",
        build: ["Rak paparan, shelving dan dinding feature", "Bilik persalinan", "Kaunter bayaran dan bungkusan", "Lampu untuk produk dan suasana", "Shopfront dan signage", "Ruang simpanan di belakang"],
        questions: ["Unit mall atau kedai lot?", "Macam mana rupa jenama anda sekarang?", "Berapa banyak stok dipamer berbanding disimpan?", "Mall ada garis panduan fit-out dan tarikh serahan?"],
      },
      fnb: {
        metaTitle: "Renovasi kafe & F&B | Enoxin",
        metaDescription: "Reka bentuk dan bina kafe dan restoran: tempat duduk, bar, dapur dan utiliti yang menyokongnya.",
        title: "Renovasi kafe dan F&B",
        lead: "Dalam F&B, dapur yang tentukan had dan ruang makan yang jual pengalaman. Kami rancang utiliti dulu supaya ruang yang pelanggan nampak tetap berfungsi pada malam yang sibuk.",
        build: ["Pelan tempat duduk dan banquette", "Bar dan kaunter servis", "Susun atur dan kemasan dapur", "Exhaust dan hood dapur", "Grease trap, air dan saliran", "Lampu dan akustik"],
        questions: ["Berapa tempat duduk yang anda perlukan?", "Dapur akan masak apa, dengan peralatan apa?", "Ada laluan exhaust dapur sedia ada?", "Tuan rumah benarkan kerja basah dan gas?"],
      },
      office: {
        metaTitle: "Renovasi pejabat korporat | Enoxin",
        metaDescription: "Reka bentuk dan bina pejabat: ruang menunggu, bilik pengarah, bilik mesyuarat, stesen kerja dan pantri, dirancang ikut bilangan staf.",
        title: "Renovasi pejabat korporat",
        lead: "Pejabat yang baik bermula dari bilangan staf dan cara mereka bekerja, bukan dari mood board. Kami rancang ruang menunggu, bilik mesyuarat dan stesen kerja ikut pasukan anda.",
        build: ["Kaunter dan ruang menunggu", "Bilik pengarah", "Bilik mesyuarat", "Stesen kerja", "Pantri", "Kawalan akses dan kabel data"],
        questions: ["Berapa staf sekarang, dan dalam dua tahun?", "Premis kosong, atau fit-out lama perlu dibuka dulu?", "Berapa bilik mesyuarat, dan saiz apa?", "Perabot termasuk dalam skop?", "Pejabat di mana, dan bila perlu masuk?"],
        styles: { title: "Gaya visual yang selalu kami bincang", items: ["Korporat mewah", "Minimalis", "Industrial", "Biophilic"] },
      },
      wellness: {
        metaTitle: "Fit-out gim, wellness & komersial lain | Enoxin",
        metaDescription: "Reka bentuk dan bina gim, studio, pusat wellness, bilik pameran dan ruang komersial lain.",
        title: "Gim, wellness dan ruang komersial lain",
        lead: "Gim, studio, bilik pameran dan pusat wellness masing-masing ada beban, bunyi dan kawasan basah sendiri. Beritahu kami apa yang berlaku dalam ruang itu, dan kami rancang dari situ.",
        build: ["Lantai studio dan latihan", "Bilik persalinan dan pancuran", "Bilik rawatan dan terapi", "Paparan bilik pameran", "Rawatan akustik", "Pengudaraan dan aircond"],
        questions: ["Aktiviti apa yang berlaku dalam ruang ini?", "Perlu pancuran atau kawasan basah?", "Ada peralatan berat atau hentakan pada lantai?", "Waktu operasi dan had bunyi macam mana?"],
      },
    },
    labels: {
      build: "Apa yang kami bina",
      questions: "Soalan yang kami akan tanya",
      estimate: "Dapatkan anggaran indikatif",
      contact: "Bincang dengan kami",
      clinicCross: "Nak bina klinik?",
      clinicCrossCta: "Pergi ke ezclinic",
      others: "Industri lain",
    },
  },
});
