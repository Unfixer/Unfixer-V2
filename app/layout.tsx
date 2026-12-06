import "@/app/_styles/globals.css";
import type { Metadata } from "next";
import { Bebas_Neue, Oswald, Raleway } from "next/font/google";
import { ThemeProvider } from "./_components/ThemeProvider";
import { BernkastelProvider } from "./_components/BernkastelContext";
import AmbientBackground from "./_components/AmbientBackground";
import Preloader from "./_components/Preloader";

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin", "cyrillic"],
  variable: "--font-oswald",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "Saghnik - %s",
    default: "Saghnik Banerjee — Vice City × Los Santos Engineering Portfolio",
  },
  description:
    "Saghnik Banerjee — Machine Learning Engineer, AI Security Researcher, and GPU & Systems Developer. B.Tech Electronics & Computer Science at KIIT University.",
  openGraph: {
    title: "Saghnik Banerjee — Vice City × Los Santos Engineering Portfolio",
    description:
      "Saghnik Banerjee — Machine Learning Engineer, AI Security Researcher, and GPU & Systems Developer. B.Tech Electronics & Computer Science at KIIT University.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saghnik Banerjee — Vice City × Los Santos Engineering Portfolio",
    description:
      "Saghnik Banerjee — Machine Learning Engineer, AI Security Researcher, and GPU & Systems Developer. B.Tech Electronics & Computer Science at KIIT University.",
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('portfolio-theme');
    var theme = (saved === 'los-santos' || saved === 'vice-city') ? saved : 'vice-city';
    var root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.classList.add('dark');
    root.classList.remove('theme-vice-city', 'theme-los-santos');
    root.classList.add('theme-' + theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'vice-city');
    document.documentElement.classList.add('dark', 'theme-vice-city');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontVariables = [
    raleway.variable,
    bebasNeue.variable,
    oswald.variable,
  ].join(" ");

  return (
    <html
      lang="en"
      data-theme="vice-city"
      className="dark theme-vice-city"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        suppressHydrationWarning
        className={`${raleway.className} ${fontVariables} antialiased selection:bg-[var(--primary-accent)]/30 selection:text-[var(--text-primary)]`}
      >
        <ThemeProvider>
          <BernkastelProvider>
            <Preloader />
            <AmbientBackground />
            <div className="relative z-10">{children}</div>
          </BernkastelProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
