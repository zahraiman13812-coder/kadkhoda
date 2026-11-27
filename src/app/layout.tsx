import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "کدخدا | فروشگاه پوشاک",
  description: "خرید آنلاین مانتو، پالتو، بارانی، کت و شلوار و پوشاک زنانه از کدخدا",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa" dir="rtl"><body>{children}</body></html>;
}
