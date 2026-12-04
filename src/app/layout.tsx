import type { Metadata } from "next";
import { Toaster } from "sonner";
import { LanguageProvider } from "@/context/LanguageContext";
import LanguagePopup from "@/components/LanguagePopup";
import "@/app/globals.css";

export const metadata: Metadata = {
    title: "LabourConnect – Find Trusted Local Professionals",
    description: "Connect with verified, background-checked skilled workers near you. Plumbers, electricians, carpenters and more. Book in minutes on LabourConnect.",
    keywords: "hire workers, find electrician, find plumber, local professionals, LabourConnect, skilled workers India",
    manifest: "/manifest.json",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <link
                    rel="stylesheet"
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap"
                />
            </head>
            <body className="font-sans antialiased min-h-screen" suppressHydrationWarning>
                <LanguageProvider>
                    <LanguagePopup />
                    {children}
                    <Toaster richColors position="top-center" theme="system" />
                </LanguageProvider>
            </body>
        </html>
    );
}



