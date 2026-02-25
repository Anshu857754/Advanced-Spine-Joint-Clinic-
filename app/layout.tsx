import type { Metadata } from "next";
import { Lora, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const titleFont = Lora({
  variable: "--font-title",
  subsets: ["latin"],
});

const bodyFont = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Advanced Spine & Joint Clinic Pune | Chiropractor & Physiotherapy",
  description:
    "Advanced Spine & Joint Clinic in Pune. Contact for chiropractor and physiotherapy appointments by phone, WhatsApp, or directions.",
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('clinic-theme');
    var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var shouldUseDark = saved ? saved === 'dark' : systemDark;
    if (shouldUseDark) document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${titleFont.variable} ${bodyFont.variable} antialiased`}>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {children}
      </body>
    </html>
  );
}
