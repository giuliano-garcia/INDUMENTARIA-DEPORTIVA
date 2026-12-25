import type { ReactNode } from "react";
import Footer from "../Footer/Footer";
import Navbar from "../Navbar/Navbar";

function PageShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-stride-black text-stride-bone">
      <Navbar />
      {children}
      <Footer />
    </main>
  );
}

export default PageShell;
