import type { Metadata } from "next";
import { Recursive, Sora } from "next/font/google";
import "./globals.css";

// next/font hämtar bara wght om inget annat begärs. Utan MONO är
// font-variation-settings i .font-proof en tyst no-op.
const recursive = Recursive({
  subsets: ["latin"],
  axes: ["MONO"],
  display: "swap",
});

const sora = Sora({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ChangeEagle",
  description:
    "Se exakt vad som ändrats — med bevis. Rita en ruta, vi bevakar den.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="sv"
      className={`${recursive.className} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
