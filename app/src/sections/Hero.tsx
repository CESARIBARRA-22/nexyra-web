"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center text-center bg-black text-white px-6">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Desarrollamos software inteligente que automatiza, escala y transforma tu negocio
        </h1>

        <p className="text-gray-400 max-w-2xl mx-auto mb-8">
          Creamos soluciones con IA que optimizan procesos y aumentan la productividad.
        </p>

        <div className="flex justify-center gap-4">
          <button className="bg-gradient-to-r from-blue-500 to-pink-500 px-6 py-3 rounded-xl">
            Cotizar proyecto
          </button>

          <button className="border border-gray-600 px-6 py-3 rounded-xl">
            Ver servicios
          </button>
        </div>
      </motion.div>
    </section>
  );
}