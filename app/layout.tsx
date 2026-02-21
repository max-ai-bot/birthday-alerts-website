import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Birthday Alerts & Countdown - Never Forget a Birthday",
  description: "Smart birthday reminders with countdowns, notifications, and contacts import. Simple, fast, and reliable.",
  keywords: "birthday reminders, countdown, iOS app, birthday alerts",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
