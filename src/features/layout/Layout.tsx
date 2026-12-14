import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./components/navbar";

export default function Layout() {
  const { hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [hash, key]);

  return (
    <div id="top" className="min-h-svh bg-[#141513]">
      <Navbar />
      <Outlet />
    </div>
  );
}
