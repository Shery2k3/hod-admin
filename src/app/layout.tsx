import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Bebas_Neue } from "next/font/google";
import { ConfigProvider, theme } from "antd";
import { QueryProvider } from "@/components/providers/query-provider";
import { AuthProvider } from "@/components/providers/auth-provider";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Toaster } from "sonner";
import "antd/dist/reset.css";
import "./globals.css";
import "./antd.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-accent",
});

export const metadata: Metadata = {
  title: "HOD Admin",
  description: "Admin dashboard for HOD",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${bebasNeue.variable} antialiased`}
      >
        <QueryProvider>
          <AuthProvider>
            <ConfigProvider
              theme={{
                token: {
                  colorPrimary: "#f30128",
                  colorText: "#ffffff",
                  colorTextDescription: "#ffffff",
                  colorTextPlaceholder: "#8c8c8c",
                  colorIcon: "#fff",
                  colorBgContainer: "#1e1e1f",
                  colorFillSecondary: "#1e1e1f",
                  colorFillTertiary: "#1e1e1f",
                  colorFillQuaternary: "#1e1e1f",
                  colorTextLightSolid: "#2e2d2d",
                  fontFamily: "var(--font-poppins)",
                  fontFamilyCode: "var(--font-poppins)",
                },
                components: {
                  Input: {
                    colorBgContainer: "#1e1e1f",
                  },
                  Select: {
                    colorBgContainer: "#1e1e1f",
                    colorBgElevated: "#1e1e1f",
                    colorIcon: "#fff",
                    optionSelectedBg: "#2e2d2d",
                    optionActiveBg: "#2e2d2d75",
                    controlItemBgHover: "#2e2d2d75",
                  },
                  DatePicker: {
                    colorBgContainer: "#1e1e1f",
                    colorBgElevated: "#1e1e1f",
                    colorIcon: "#fff",
                    activeBg: "#2e2d2d",
                  },
                  Table: {
                    headerBg: "#2F2F2F",
                    headerColor: "#ffffff",
                  },
                  Segmented: {
                    itemSelectedBg: "#f30128",
                    borderRadius: 12,
                    borderRadiusLG: 12,
                    borderRadiusSM: 12,
                    borderRadiusXS: 12,
                    itemSelectedColor: "rgba(0,0,0,0.88)",
                    itemColor: "rgba(255,255,255,0.65)",
                  },
                  Message: {
                    contentBg: "#1e1e1f",
                    colorError: "#f34545",
                    colorInfo: "#579cfd",
                    colorText: "#ffffff",
                    colorSuccess: "#cdf345 61.20%)",
                  },
                  Button: {
                    primaryColor: "#000",
                    textTextColor: "#000",
                    colorTextDisabled: "#8c8c8c",
                  },
                },
                algorithm: theme.darkAlgorithm,
              }}
            >
              <AuthGuard>{children}</AuthGuard>
              <Toaster richColors position="bottom-right" />
            </ConfigProvider>
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
