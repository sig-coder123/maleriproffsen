export default function CTASection() {
    return (
        <section id="kontakt" className="px-4 py-10 bg-white">
            <div className="bg-gradient-to-br from-primary to-blue-600 rounded-2xl p-6 text-center text-white shadow-xl shadow-blue-200">
                <h3 className="text-xl font-bold mb-2">Redo att förnya ditt hem?</h3>
                <p className="text-blue-100 text-sm mb-6">
                    Boka en kostnadsfri konsultation idag så hjälper vi dig att komma
                    igång.
                </p>
                <button className="w-full bg-white text-primary font-bold py-3 rounded-lg shadow-sm hover:bg-gray-50 transition-colors cursor-pointer">
                    Kontakta Oss
                </button>
            </div>
        </section>
    );
}
