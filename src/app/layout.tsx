import type { Metadata } from "next";
import "./globals.css";
import { CourseShell } from "@/components/CourseShell";
export const metadata: Metadata = { title: "ITV301 | Data Management & Visualization", description: "A beginner-friendly bilingual course in data management and visualization." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body><CourseShell>{children}</CourseShell></body></html>; }
