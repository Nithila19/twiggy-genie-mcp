import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Twiggy Genie MCP",
  description: "MCP endpoint at /mcp",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
