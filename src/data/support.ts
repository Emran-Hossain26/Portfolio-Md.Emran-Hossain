// Donation / sponsorship settings for /support.
// These are only the DEFAULTS. The live values are edited in Admin -> Support page
// (stored in site_settings.support_page) and merged over these by getSupportSettings().
// QR images are only fetched after the visitor clicks "Show QR".

export type SupportSettings = {
  enabled: boolean;
  showFooterLink: boolean;
  repoUrl: string;
  bkash: {
    number: string;
    type: { en: string; bn: string };
    qrImage: string;
    qrWidth: number;
    qrHeight: number;
  };
  bank: {
    bankName: string;
    accountName: string;
    /** Masked number exactly as printed on the Bangla QR card. */
    accountNumberMasked: string;
    /** Full number: when set, shown instead of the masked one and enables the Copy button. */
    accountNumberFull: string;
    branch: string;
    routing: string;
    qrImage: string;
    qrWidth: number;
    qrHeight: number;
  };
  githubSponsorsUrl: string;
  buyMeACoffeeUrl: string;
};

export const supportDefaults: SupportSettings = {
  enabled: true,
  showFooterLink: true,
  repoUrl: "https://github.com/Emran-Hossain26/DigiPrint-SMART-OFFICE-PRINTING-SYSTEM-",
  bkash: {
    number: "01924-437817",
    type: { en: "Personal", bn: "পার্সোনাল" },
    qrImage: "/images/bkash-qr.jpg",
    qrWidth: 807,
    qrHeight: 1280,
  },
  bank: {
    bankName: "Eastern Bank PLC",
    accountName: "MD EMRAN HOSSAIN",
    accountNumberMasked: "1071*****9111",
    accountNumberFull: "",
    branch: "",
    routing: "",
    qrImage: "/images/bangla-qr.jpg",
    qrWidth: 774,
    qrHeight: 1280,
  },
  githubSponsorsUrl: "",
  buyMeACoffeeUrl: "",
};
