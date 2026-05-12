import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Browser Compatibility Defender",
  description: "Test site compatibility across non-mainstream browsers including Pale Moon, older Chrome/Firefox, and accessibility tools."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e2fe7d5e-a8c2-4100-9fdc-aa19f2afa5dc"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
