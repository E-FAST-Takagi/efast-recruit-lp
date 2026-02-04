import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "E-FAST｜学生向け",
    description:
        "学生主体で運営される実践型ビジネスコミュニティ E-FAST。大学では触れられない本物のビジネスの現場に立ち、学生のまま、価値を生み出す力をつける。",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ja">
            <body className="font-sans antialiased">{children}</body>
        </html>
    );
}

