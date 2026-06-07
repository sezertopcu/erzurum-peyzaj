import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://erzurumpeyzaj.com"),

  title:
    "Erzurum Peyzaj | Profesyonel Mezar Temizliği, Bahçe Bakımı ve Ağaç Dikimi",

  description:
    "Erzurum ve çevresinde profesyonel mezar temizliği, mezar bakımı, mezar çiçeklendirme, ağaç dikimi, bahçe düzenleme, çim biçme, ağaç budama ve depo temizliği hizmetleri.",

  keywords: [
    "Erzurum mezar temizliği",
    "Erzurum mezar bakımı",
    "mezar temizliği",
    "mezar çiçeklendirme",
    "mezar çevresi düzenleme",
    "Erzurum peyzaj",
    "bahçe bakımı Erzurum",
    "ağaç dikimi Erzurum",
    "çim biçme Erzurum",
    "ağaç budama Erzurum",
    "depo temizliği Erzurum",
    "bahçe temizliği Erzurum",
  ],

  authors: [
    {
      name: "Erzurum Peyzaj",
    },
  ],

  creator: "Erzurum Peyzaj",

  publisher: "Erzurum Peyzaj",

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: "https://erzurumpeyzaj.com",
  },

  openGraph: {
    title:
      "Erzurum Peyzaj | Mezar Bakımı, Bahçe Düzenleme ve Temizlik Hizmetleri",

    description:
      "Sevdiklerinizin hatırasına özenle bakıyoruz. Erzurum ve çevresinde mezar temizliği, çiçeklendirme, ağaç dikimi ve peyzaj hizmetleri.",

    url: "https://erzurumpeyzaj.com",

    type: "website",

    locale: "tr_TR",

    siteName: "Erzurum Peyzaj",

    images: [
      {
        url: "https://erzurumpeyzaj.com/erzurum-peyzaj-og.jpg",
        width: 1200,
        height: 630,
        alt: "Erzurum Peyzaj",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Erzurum Peyzaj | Profesyonel Bakım ve Temizlik Hizmetleri",
    description:
      "Mezar bakımı, bahçe düzenleme, ağaç dikimi ve temizlik hizmetleri.",
    images: ["https://erzurumpeyzaj.com/erzurum-peyzaj-og.jpg"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="tr">
      <body>
        {children}
      </body>
    </html>
  );
}
