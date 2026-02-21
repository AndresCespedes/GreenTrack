import ContactForm from "./ContactForm";

export default function GreenTrackWebsite() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="bg-green-700 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">GreenTrack</h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto">
          Democratizamos la sostenibilidad para PYMES mediante herramientas
          digitales accesibles, diagnósticos ambientales claros y acompañamiento
          práctico.
        </p>
        <button
          type="button"
          className="mt-8 bg-white text-green-700 px-6 py-3 rounded-2xl shadow-lg font-semibold hover:scale-105 transition"
        >
          Solicitar Diagnóstico Gratuito
        </button>
      </section>

      {/* Sobre Nosotros */}
      <section className="py-16 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">¿Quiénes Somos?</h2>
          <p className="text-base leading-relaxed">
            GreenTrack es una empresa especializada en consultoría ambiental para
            pequeñas y medianas empresas. Ayudamos a medir, entender y reducir
            el impacto ambiental de los negocios a través de soluciones
            sencillas, económicas y digitales.
          </p>
        </div>
        <div className="bg-green-100 rounded-2xl p-8 shadow-md">
          <h3 className="text-xl font-semibold mb-4">Nuestra Misión</h3>
          <p>
            Impulsar la transición sostenible de las PYMES mediante herramientas
            innovadoras que reduzcan costos, optimicen recursos y contribuyan a
            la acción climática.
          </p>
        </div>
      </section>

      {/* Servicios */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Nuestros Servicios</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-100 p-6 rounded-2xl shadow-md hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-4">
                Medición de Huella de Carbono
              </h3>
              <p>
                Calculamos las emisiones de tu empresa con herramientas claras y
                reportes fáciles de entender.
              </p>
            </div>
            <div className="bg-gray-100 p-6 rounded-2xl shadow-md hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-4">
                Plan de Reducción Ambiental
              </h3>
              <p>
                Diseñamos estrategias prácticas para disminuir consumo de
                energía, agua y residuos.
              </p>
            </div>
            <div className="bg-gray-100 p-6 rounded-2xl shadow-md hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-4">
                Acompañamiento y Seguimiento
              </h3>
              <p>
                Monitoreamos avances y generamos reportes periódicos para
                fortalecer tu compromiso sostenible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section className="bg-green-50 py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Beneficios para tu Empresa</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="p-6 bg-white rounded-2xl shadow">
              <p className="font-semibold">Reducción de Costos</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow">
              <p className="font-semibold">Mejora de Imagen Corporativa</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow">
              <p className="font-semibold">Cumplimiento Normativo</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow">
              <p className="font-semibold">Ventaja Competitiva</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Contáctanos</h2>
          <p className="mb-8">
            Da el primer paso hacia una empresa más sostenible.
          </p>
          <ContactForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-700 text-white text-center py-6">
        <p>© 2026 GreenTrack. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
