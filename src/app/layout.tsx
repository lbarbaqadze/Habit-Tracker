import type { Metadata } from "next";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { AppShell } from "@/components/layout/AppShell";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Habit Tracker — Your Daily Habits",
    template: "%s · Habit Tracker",
  },
  description:
    "Track daily habits, to-dos, and streaks.",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title: "Habit Tracker — Your Daily Habits",
    description:
      "Track daily habits, to-dos, and streaks.",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Habit Tracker — daily habit tracking app",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Habit Tracker — Your Daily Habits",
    description:
      "Track daily habits, to-dos, and streaks.",
    images: ["/og.png"],
  },
};

const themeScript = `
(function () {
  try {
    var theme = localStorage.getItem("theme") || "light";
    document.documentElement.classList.toggle("dark", theme === "dark");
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
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <AppShell>{children}</AppShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
