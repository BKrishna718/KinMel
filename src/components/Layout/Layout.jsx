import { useState } from "react";
import { Outlet } from "react-router";
import Header from "./Header";
import Toolbar from "./Toolbar";
import Footer from "./Footer";

const Layout = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Header />
      <Toolbar setMenuToggle={setMenuOpen} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <main className="flex-1 overflow-y-auto">
        <Outlet context={{ menuOpen, setMenuOpen, searchQuery, setSearchQuery }} />
        <Footer />
      </main>
    </div>
  );
};

export default Layout;
