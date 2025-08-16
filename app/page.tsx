"use client";

import Navbar from "@/components/Navbar";
import Body from "@/components/Body";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col h-screen overflow-hidden bg-gray-100">
      <Navbar />
      <div className="flex-1 overflow-hidden">
        <Body />
      </div>
      <Footer />
    </main>
  );
}
