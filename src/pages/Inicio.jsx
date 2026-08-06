import { Link } from "react-router";

const Inicio = () => {
    return (
        <section className="relative flex-1 -my-6 w-screen left-1/2 -translate-x-1/2 flex flex-col items-center justify-center text-center gap-6 bg-[url('/img/fondoInicio.webp')] bg-cover bg-center">
            <div className="absolute inset-0 bg-slate-900/50" aria-hidden="true" />

            <div className="relative z-10 flex flex-col items-center gap-6 px-4">
                <h1 className="text-4xl sm:text-5xl font-black text-white">
                    Bienvenido a la{" "}
                    <span className="text-yellow-400">Pokédex</span>
                </h1>
                <p className="max-w-xl text-slate-100 text-lg">
                    Explora el mundo Pokémon: busca tus favoritos, consulta sus
                    estadísticas, habilidades y tipos con datos reales de la
                    PokeAPI.
                </p>

                <Link
                    to="/pokemon"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-full shadow-lg transition-colors"
                >
                    Ver lista de Pokémon
                </Link>
            </div>
        </section>
    );
};

export default Inicio;
