import { useParams, useNavigate } from "react-router"
import { usePokemonDetail } from "../service/PokeApiService"
import PokemonDetailComponent from "../components/pokemon/Detail"

const PokemonDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { pokemon, status, error } = usePokemonDetail(id);

    return (
        <section className="flex flex-col">
            <button
                className="self-start mb-6 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-full transition-colors"
                onClick={() => navigate("/pokemon")}
            >
                ← Volver a la lista
            </button>

            {status === "loading" && (
                <div className="bg-white text-slate-600 font-semibold p-6 rounded-xl">
                    Cargando datos del Pokemon...
                </div>
            )}

            {status === "error" && (
                <div className="bg-red-100 text-red-700 font-semibold p-6 rounded-xl">
                    Error: {error}
                </div>
            )}

            {status === "idle" && pokemon && (
                <PokemonDetailComponent pokemon={pokemon} />
            )}
        </section>
    );
};

export default PokemonDetail;
