export default function Services() {
  return (
    <section className="bg-black text-white py-24 px-6">
      <h2 className="text-4xl font-bold text-center mb-16">
        Lo que hacemos
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

        <div className="p-6 border border-gray-800 rounded-xl hover:border-pink-500 transition">
          <h3 className="text-xl font-semibold mb-4">Automatización Inteligente</h3>
          <p className="text-gray-400">
            Eliminamos tareas manuales y optimizamos tu operación con sistemas automatizados.
          </p>
        </div>

        <div className="p-6 border border-gray-800 rounded-xl hover:border-blue-500 transition">
          <h3 className="text-xl font-semibold mb-4">Software a Medida</h3>
          <p className="text-gray-400">
            Creamos plataformas personalizadas listas para escalar contigo.
          </p>
        </div>

        <div className="p-6 border border-gray-800 rounded-xl hover:border-green-400 transition">
          <h3 className="text-xl font-semibold mb-4">Inteligencia Artificial</h3>
          <p className="text-gray-400">
            Implementamos IA real en procesos empresariales.
          </p>
        </div>

      </div>
    </section>
  );
}