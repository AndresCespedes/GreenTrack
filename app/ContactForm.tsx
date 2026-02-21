"use client";

export default function ContactForm() {
  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => e.preventDefault()}
    >
      <input
        type="text"
        placeholder="Nombre de la empresa"
        className="p-3 rounded-xl border border-gray-300"
        aria-label="Nombre de la empresa"
      />
      <input
        type="email"
        placeholder="Correo electrónico"
        className="p-3 rounded-xl border border-gray-300"
        aria-label="Correo electrónico"
      />
      <textarea
        placeholder="Cuéntanos sobre tu empresa"
        className="p-3 rounded-xl border border-gray-300"
        rows={4}
        aria-label="Mensaje"
      />
      <button
        type="submit"
        className="bg-green-700 text-white py-3 rounded-2xl font-semibold hover:scale-105 transition"
      >
        Enviar Información
      </button>
    </form>
  );
}
