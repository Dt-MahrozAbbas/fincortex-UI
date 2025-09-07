import "../../src/globals.css";
import type { Metadata } from "next";
import NavBar from "../../components/navbar";
import Footer from "../../components/footer";

export const metadata: Metadata = {
  title: "Fincortex Reimburse System",
  description: "Modern reimbursement system UI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <NavBar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
