"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-black/70 backdrop-blur-lg border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-pink-500 bg-clip-text text-transparent">
          NEXYRA
        </h1>

        {/* Menu */}
        <div className="hidden md:flex gap-6 text-gray-300">
          <a href="#">Servicios</a>
          <a href="#">Casos</a>
          <a href="#">Proceso</a>
          <a href="#">Contacto</a>
        </div>

        {/* CTA */}
        <button className="hidden md:block bg-gradient-to-r from-blue-500 to-pink-500 px-4 py-2 rounded-lg">
          Cotizar
        </button>

        {/* Mobile */}
        <button onClick={() => setOpen(!open)} className="md:hidden">
          ☰
        </button>
      </div>
    </nav>
  );
}