import type { ReactNode } from "react";
import "./globals.css";
import "./styles/prism.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/700.css";
import "@fontsource/fira-code";
import Sidebar from "../components/Sidebar";

export const metadata = {
  title: "Bootstrap UI Docs",
  description: "Documentation for Bootstrap UI Library",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang='en'>
      <body style={{ display: "flex" }}>
        <Sidebar />
        <main
          style={{
            flex: 1,
            padding: "1rem",
            maxHeight: "100vh",
            overflowY: "auto",
            overflowX: "hidden",
          }}
        >
          {children}
        </main>
      </body>
    </html>
  );
}
