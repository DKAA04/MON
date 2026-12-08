import type { Metadata, Viewport } from "next";
import { RevealController } from "./components/editorial/Reveal";
import { StickyCta } from "./components/StickyCta";
import { modeScript, THEME_COLOR } from "./components/mode/mode";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/chrome.css";
import "./styles/home.css";
import "./styles/pages.css";
import "./styles/artblossom.css";
import "./styles/longform.css";
import "./styles/motion.css";

const description =
  "A youth-led creative wellbeing community in Brussels and Luxembourg. Create, connect, move and grow with people who get it.";

export const metadata: Metadata = {
  title: {
    default: "Mind Over Numb | Find Your Spark",
    template: "%s | Mind Over Numb",
  },
  description,
  openGraph: {
    title: "Mind Over Numb | Find Your Spark",
    description,
    siteName: "Mind Over Numb",
    type: "website",
    images: [{ url: "/brand/mon-stacked.png", width: 330, height: 220, alt: "Mind Over Numb" }],
  },
  twitter: {
    card: "summary",
    title: "Mind Over Numb | Find Your Spark",
    description,
  },
  icons: {
    icon: "/brand/mon-spark.png",
    shortcut: "/brand/mon-spark.png",
  },
};

export const viewport: Viewport = {
  themeColor: THEME_COLOR.calm,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // data-mode is set before paint by modeScript; the server always renders Calm.
    <html lang="en" data-mode="calm" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://use.typekit.net/frd4tgm.css" />
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: modeScript }} />
        {children}
        <StickyCta />
        <RevealController />
      </body>
    </html>
  );
}
