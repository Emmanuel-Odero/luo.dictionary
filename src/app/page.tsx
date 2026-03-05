"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HomePage from "@/components/pages/HomePage";
import ContributorsPage from "@/components/pages/ContributorsPage";
import WalletPage from "@/components/pages/WalletPage";
import VotingPage from "@/components/pages/VotingPage";
import ContributePage from "@/components/pages/ContributePage";

export default function Home() {
  const [activePage, setActivePage] = useState("home");
  const [luoFont, setLuoFont] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderPage = () => {
    switch (activePage) {
      case "home":
        return <HomePage />;
      case "contributors":
        return <ContributorsPage />;
      case "wallet":
        return <WalletPage />;
      case "voting":
        return <VotingPage />;
      case "contribute":
        return <ContributePage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div
      className={`flex min-h-screen ${luoFont ? "font-indie" : "font-sans"}`}
    >
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <main className="flex-1 p-6 lg:p-8 bg-gray-100">
        <Header luoFont={luoFont} onFontToggle={() => setLuoFont(!luoFont)} />
        {renderPage()}
        <Footer />
      </main>
    </div>
  );
}
