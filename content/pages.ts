import { defineContent } from "@/lib/i18n";

export const pages = defineContent({
  en: {
    projects: {
      metaTitle: "Projects | Enoxin",
      metaDescription: "Clinics, shops, cafés, offices and homes finished by Enoxin across Malaysia, from Kuala Lumpur to Kedah and Terengganu.",
      title: "Projects",
      lead: "More than 100 projects finished, from Kulim to Terengganu. Clinics come first because that is most of our work, but the same team builds shops, cafés, offices and homes.",
      sectors: { healthcare: "Clinics and healthcare", commercial: "Shops, cafés and offices", residential: "Homes" },
      count: (n: number) => (n === 1 ? "1 project" : `${n} projects`),
      photos: (n: number) => (n === 1 ? "1 photo" : `${n} photos`),
      showPhoto: (n: number, of: number) => `Show photo ${n} of ${of}`,
      note: "Floor areas, costs and dates are not shown. Every project had its own scope, so ask us about one that looks like yours.",
      ask: "Ask about a similar project",
    },
    estimate: {
      metaTitle: "Get an indicative renovation estimate | Enoxin",
      metaDescription: "See an indicative cost range for your clinic, shop, café or office, with scope and exclusions, before you share any contact details.",
    },
    contact: {
      metaTitle: "Contact Enoxin | Send your project brief",
      metaDescription: "Send your project brief to Enoxin for a free initial assessment and a preliminary estimate.",
      direct: "Direct contact",
      phone: "Phone",
      email: "Email",
      address: "Office",
      hours: "We reply on working days.",
    },
    privacy: {
      metaTitle: "Privacy | Enoxin",
      metaDescription: "How Enoxin handles personal data.",
      title: "Privacy notice",
      pending: "Our full privacy notice under the Personal Data Protection Act 2010 is being prepared and needs approval before launch.",
      now: "What happens in this preview",
      nowItems: [
        "Forms and tools run in your browser only. Nothing you type is sent to us or stored.",
        "We do not use advertising or analytics cookies.",
        "When the enquiry system goes live, this page will explain what we collect, why, how long we keep it and how to ask for it to be deleted.",
      ],
    },
    notFound: {
      title: "That page doesn't exist",
      text: "The link may be old, or the page may have moved. These pages are a good place to start.",
      home: "Home",
    },
  },
  ms: {
    projects: {
      metaTitle: "Projek | Enoxin",
      metaDescription: "Klinik, kedai, kafe, pejabat dan rumah yang disiapkan Enoxin di seluruh Malaysia, dari Kuala Lumpur hingga Kedah dan Terengganu.",
      title: "Projek",
      lead: "Lebih 100 projek dah siap, dari Kulim hingga Terengganu. Klinik di depan sebab itulah kebanyakan kerja kami, tapi pasukan yang sama juga bina kedai, kafe, pejabat dan rumah.",
      sectors: { healthcare: "Klinik dan kesihatan", commercial: "Kedai, kafe dan pejabat", residential: "Rumah" },
      count: (n: number) => `${n} projek`,
      photos: (n: number) => `${n} gambar`,
      showPhoto: (n: number, of: number) => `Tunjuk gambar ${n} daripada ${of}`,
      note: "Keluasan, kos dan tarikh tidak dipaparkan. Setiap projek ada skop sendiri, jadi tanya kami tentang projek yang paling mirip dengan anda.",
      ask: "Tanya tentang projek yang serupa",
    },
    estimate: {
      metaTitle: "Dapatkan anggaran renovasi indikatif | Enoxin",
      metaDescription: "Lihat julat kos indikatif untuk klinik, kedai, kafe atau pejabat anda, berserta skop dan pengecualian, sebelum berkongsi maklumat hubungan.",
    },
    contact: {
      metaTitle: "Hubungi Enoxin | Hantar ringkasan projek",
      metaDescription: "Hantar ringkasan projek kepada Enoxin untuk penilaian awal percuma dan anggaran awal.",
      direct: "Hubungi terus",
      phone: "Telefon",
      email: "E-mel",
      address: "Pejabat",
      hours: "Kami balas pada hari bekerja.",
    },
    privacy: {
      metaTitle: "Privasi | Enoxin",
      metaDescription: "Cara Enoxin mengendalikan data peribadi.",
      title: "Notis privasi",
      pending: "Notis privasi penuh kami di bawah Akta Perlindungan Data Peribadi 2010 sedang disediakan dan perlu diluluskan sebelum dilancarkan.",
      now: "Apa yang berlaku dalam pratonton ini",
      nowItems: [
        "Borang dan alat berjalan dalam pelayar anda sahaja. Apa yang anda taip tidak dihantar kepada kami atau disimpan.",
        "Kami tidak guna cookie pengiklanan atau analitik.",
        "Bila sistem pertanyaan dilancarkan, halaman ini akan terangkan data apa yang kami kumpul, kenapa, berapa lama disimpan dan cara minta ia dipadam.",
      ],
    },
    notFound: {
      title: "Halaman itu tiada",
      text: "Pautan mungkin lama, atau halaman dah dipindahkan. Halaman ini tempat yang baik untuk mula.",
      home: "Utama",
    },
  },
});
