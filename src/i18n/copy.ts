import type { Locale } from "../content/types";

export type UiCopy = {
  skipToContent: string;
  metaPortfolio: string;
  nav: {
    ariaLabel: string;
    openMenu: string;
    closeMenu: string;
    backToHome: string;
    cta: string;
    links: { label: string; href: string }[];
  };
  language: {
    label: string;
  };
  theme: {
    toLight: string;
    toDark: string;
  };
  hero: {
    toolsLabel: string;
    elsewhere: string;
    primaryCta: string;
    secondaryCta: string;
  };
  sections: {
    about: string;
    projects: string;
    experience: string;
    contact: string;
  };
  projects: {
    heading: string;
    lead: string;
    readCaseStudy: string;
    coverAlt: string;
    caseStudyAria: string;
  };
  experience: {
    headingLead: string;
    headingAccent: string;
    lead: string;
  };
  contact: {
    headingLead: string;
    headingAccent: string;
    lead: string;
    emailLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    nameRequired: string;
    emailInvalid: string;
    messageTooShort: string;
    submit: string;
    sent: string;
    privacyNote: string;
    subject: string;
  };
  footer: {
    tagline: string;
    navLabel: string;
    builtWith: string;
    backToTop: string;
  };
  notFound: {
    docTitle: string;
    heading: string;
    body: string;
    backHome: string;
    browseProjects: string;
  };
  detail: {
    projectWord: string;
    breadcrumbHome: string;
    breadcrumbProjects: string;
    breadcrumbAria: string;
    technologiesLabel: string;
    roleLabel: string;
    timelineLabel: string;
    statusLabel: string;
    liveButton: string;
    repoButton: string;
    coverAlt: string;
    sections: {
      featuresEyebrow: string;
      featuresTitle: string;
      featuresLead: string;
      builtEyebrow: string;
      builtTitle: string;
      problemEyebrow: string;
      problemTitle: string;
      approachEyebrow: string;
      approachTitle: string;
      outcomeEyebrow: string;
      outcomeTitle: string;
      outcomeLead: string;
      lessonsEyebrow: string;
      lessonsTitle: string;
      previewEyebrow: string;
      previewTitle: string;
      previewLead: string;
    };
    navAria: string;
    previousLabel: string;
    nextLabel: string;
    previousAria: string;
    nextAria: string;
    closingHeading: string;
    closingBody: string;
    backToProjects: string;
    talkButton: string;
  };
};

const en: UiCopy = {
  skipToContent: "Skip to content",
  metaPortfolio: "Portfolio",
  nav: {
    ariaLabel: "Main",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    backToHome: "back to home",
    cta: "Start a conversation",
    links: [
      { label: "About", href: "#about" },
      { label: "Projects", href: "#projects" },
      { label: "Experience", href: "#experience" },
      { label: "Contact", href: "#contact" },
    ],
  },
  language: {
    label: "Language",
  },
  theme: {
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
  },
  hero: {
    toolsLabel: "Tools I reach for",
    elsewhere: "Elsewhere",
    primaryCta: "Start a conversation",
    secondaryCta: "See selected work",
  },
  sections: {
    about: "About",
    projects: "Projects",
    experience: "Experience",
    contact: "Contact",
  },
  projects: {
    heading: "Projects, documented",
    lead: "Three apps I designed and built end to end, from data model to interface. Pick one to see how it works behind the screens.",
    readCaseStudy: "Read the case study",
    coverAlt: "Screenshot of {title} inside a phone frame",
    caseStudyAria: "Read the {title} case study",
  },
  experience: {
    headingLead: "Experience that",
    headingAccent: "speaks volumes.",
    lead: "From an industrial internship as a full stack developer at CV Akses Digital to D4 studies now in semester 7. The line keeps moving.",
  },
  contact: {
    headingLead: "Have a project that needs",
    headingAccent: "care?",
    lead: "Tell me what you are building and where it is stuck. Freelance projects and junior roles are both fine to discuss. The form opens your mail client with the message ready to send.",
    emailLabel: "Email",
    nameLabel: "Your name",
    namePlaceholder: "Your Name",
    emailPlaceholder: "email@example.com",
    messageLabel: "Message",
    messagePlaceholder: "What are you building, and what do you need help with?",
    nameRequired: "Add your name so I know who I am replying to.",
    emailInvalid: "Add a valid email address.",
    messageTooShort: "Write at least 10 characters about what you need.",
    submit: "Open mail draft",
    sent: "Draft opened in your mail app. Send it from there.",
    privacyNote: "Your message is not stored on this site.",
    subject: "Portfolio inquiry from {name}",
  },
  footer: {
    tagline:
      "Mobile and web development, from data model to interface, verified before it ships.",
    navLabel: "Footer",
    builtWith: "Built with React and Tailwind CSS.",
    backToTop: "Back to top",
  },
  notFound: {
    docTitle: "Page not found | {name}",
    heading: "This page does not exist.",
    body: "The link may be old, or the project may have been renamed. Head back home, or browse the work instead.",
    backHome: "Back to home",
    browseProjects: "Browse projects",
  },
  detail: {
    projectWord: "Project",
    breadcrumbHome: "Home",
    breadcrumbProjects: "Projects",
    breadcrumbAria: "Breadcrumb",
    technologiesLabel: "Technologies used",
    roleLabel: "Role",
    timelineLabel: "Timeline",
    statusLabel: "Status",
    liveButton: "Visit live project",
    repoButton: "View repository",
    coverAlt: "Screenshot of {title} inside a phone frame",
    sections: {
      featuresEyebrow: "01 / What it does",
      featuresTitle: "What it does",
      featuresLead:
        "The main things a person can do here, in the order they meet them.",
      builtEyebrow: "02 / How it was built",
      builtTitle: "How it was built",
      problemEyebrow: "03 / The problem",
      problemTitle: "The problem",
      approachEyebrow: "04 / The approach",
      approachTitle: "The approach",
      outcomeEyebrow: "05 / What changed",
      outcomeTitle: "What changed",
      outcomeLead:
        "What is different now that this exists, stated plainly.",
      lessonsEyebrow: "06 / Lessons",
      lessonsTitle: "What I would do differently",
      previewEyebrow: "07 / Preview",
      previewTitle: "Preview",
      previewLead:
        "Real screens from the running apps, captured on a phone with sample data.",
    },
    navAria: "Project navigation",
    previousLabel: "Previous project",
    nextLabel: "Next project",
    previousAria: "Previous project: {title}",
    nextAria: "Next project: {title}",
    closingHeading: "Want to talk through this work?",
    closingBody:
      "I can walk through the decisions behind this project, and what I would change with real constraints and real users.",
    backToProjects: "Back to all projects",
    talkButton: "Talk about this work",
  },
};

const id: UiCopy = {
  skipToContent: "Lewati ke konten",
  metaPortfolio: "Portofolio",
  nav: {
    ariaLabel: "Utama",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    backToHome: "kembali ke beranda",
    cta: "Mulai percakapan",
    links: [
      { label: "Tentang", href: "#about" },
      { label: "Proyek", href: "#projects" },
      { label: "Pengalaman", href: "#experience" },
      { label: "Kontak", href: "#contact" },
    ],
  },
  language: {
    label: "Bahasa",
  },
  theme: {
    toLight: "Ganti ke tema terang",
    toDark: "Ganti ke tema gelap",
  },
  hero: {
    toolsLabel: "Alat yang saya pakai",
    elsewhere: "Di tempat lain",
    primaryCta: "Mulai percakapan",
    secondaryCta: "Lihat proyek pilihan",
  },
  sections: {
    about: "Tentang",
    projects: "Proyek",
    experience: "Pengalaman",
    contact: "Kontak",
  },
  projects: {
    heading: "Proyek, terdokumentasi",
    lead: "Tiga aplikasi yang saya rancang dan bangun dari awal sampai akhir, dari model data sampai antarmuka. Pilih satu untuk melihat cara kerjanya di balik layar.",
    readCaseStudy: "Baca studi kasus",
    coverAlt: "Tangkapan layar {title} di dalam frame HP",
    caseStudyAria: "Baca studi kasus {title}",
  },
  experience: {
    headingLead: "Pengalaman yang",
    headingAccent: "membuktikan dirinya.",
    lead: "Dari magang industri sebagai full stack developer di CV Akses Digital sampai studi D4 yang sekarang berjalan di semester 7. Garisnya terus bergerak.",
  },
  contact: {
    headingLead: "Punya proyek yang butuh",
    headingAccent: "perhatian?",
    lead: "Ceritakan apa yang sedang kamu bangun dan di bagian mana mentok. Proyek freelance maupun posisi junior sama-sama bisa dibicarakan. Formulir ini membuka aplikasi email dengan pesan siap kirim.",
    emailLabel: "Email",
    nameLabel: "Nama kamu",
    namePlaceholder: "Nama kamu",
    emailPlaceholder: "email@contoh.com",
    messageLabel: "Pesan",
    messagePlaceholder: "Apa yang sedang kamu bangun, dan bantuan apa yang kamu butuhkan?",
    nameRequired: "Isi nama kamu supaya saya tahu siapa yang membalas nanti.",
    emailInvalid: "Masukkan alamat email yang valid.",
    messageTooShort: "Tulis minimal 10 karakter tentang kebutuhanmu.",
    submit: "Buka draf email",
    sent: "Draf dibuka di aplikasi email kamu. Kirim dari sana.",
    privacyNote: "Pesan kamu tidak disimpan di situs ini.",
    subject: "Pertanyaan portofolio dari {name}",
  },
  footer: {
    tagline:
      "Pengembangan aplikasi mobile dan web, dari model data sampai antarmuka, terverifikasi sebelum rilis.",
    navLabel: "Kaki halaman",
    builtWith: "Dibangun dengan React dan Tailwind CSS.",
    backToTop: "Kembali ke atas",
  },
  notFound: {
    docTitle: "Halaman tidak ditemukan | {name}",
    heading: "Halaman ini tidak ada.",
    body: "Tautan mungkin sudah lama, atau proyeknya sudah diganti nama. Kembali ke beranda, atau jelajahi proyeknya.",
    backHome: "Kembali ke beranda",
    browseProjects: "Lihat proyek",
  },
  detail: {
    projectWord: "Proyek",
    breadcrumbHome: "Beranda",
    breadcrumbProjects: "Proyek",
    breadcrumbAria: "Jejak navigasi",
    technologiesLabel: "Teknologi yang dipakai",
    roleLabel: "Peran",
    timelineLabel: "Linimasa",
    statusLabel: "Status",
    liveButton: "Kunjungi proyek langsung",
    repoButton: "Lihat repository",
    coverAlt: "Tangkapan layar {title} di dalam frame HP",
    sections: {
      featuresEyebrow: "01 / Fungsi utama",
      featuresTitle: "Fungsi utama",
      featuresLead:
        "Hal utama yang bisa dilakukan pengguna, sesuai urutan mereka menemukannya.",
      builtEyebrow: "02 / Cara dibangun",
      builtTitle: "Cara dibangun",
      problemEyebrow: "03 / Masalahnya",
      problemTitle: "Masalahnya",
      approachEyebrow: "04 / Pendekatan",
      approachTitle: "Pendekatan",
      outcomeEyebrow: "05 / Perubahannya",
      outcomeTitle: "Perubahan yang terjadi",
      outcomeLead:
        "Apa yang berbeda sekarang karena aplikasi ini ada, disampaikan dengan jujur.",
      lessonsEyebrow: "06 / Pelajaran",
      lessonsTitle: "Yang akan saya lakukan berbeda",
      previewEyebrow: "07 / Pratinjau",
      previewTitle: "Pratinjau",
      previewLead:
        "Tangkapan layar asli dari aplikasi yang berjalan, diambil dari HP dengan data contoh.",
    },
    navAria: "Navigasi proyek",
    previousLabel: "Proyek sebelumnya",
    nextLabel: "Proyek berikutnya",
    previousAria: "Proyek sebelumnya: {title}",
    nextAria: "Proyek berikutnya: {title}",
    closingHeading: "Mau membahas proyek ini?",
    closingBody:
      "Saya bisa menjelaskan keputusan di balik proyek ini, dan apa yang akan saya ubah dengan batasan serta pengguna nyata.",
    backToProjects: "Kembali ke semua proyek",
    talkButton: "Diskusikan proyek ini",
  },
};

export const uiCopy: Record<Locale, UiCopy> = { en, id };

export function fill(template: string, values: Record<string, string>): string {
  return Object.entries(values).reduce(
    (text, [key, value]) => text.split(`{${key}}`).join(value),
    template,
  );
}
