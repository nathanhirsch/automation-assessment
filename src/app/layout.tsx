import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Automation Opportunity Assessment",
  description:
    "Answer a few questions about your workflows and get an AI-generated analysis of your top automation opportunity.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 antialiased">
        <main className="mx-auto max-w-2xl px-4 py-12">{children}</main>
      </body>
    </html>
  );
}
