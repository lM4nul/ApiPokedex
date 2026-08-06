const typeColors = {
    grass: "bg-green-500",
    fire: "bg-red-500",
    water: "bg-blue-500",
    electric: "bg-yellow-400",
    ice: "bg-cyan-400",
    fighting: "bg-orange-800",
    poison: "bg-purple-500",
    ground: "bg-amber-700",
    flying: "bg-sky-400",
    psychic: "bg-pink-500",
    bug: "bg-lime-500",
    rock: "bg-stone-500",
    ghost: "bg-indigo-500",
    dark: "bg-zinc-800",
    dragon: "bg-indigo-600",
    steel: "bg-slate-400",
    fairy: "bg-pink-300",
    normal: "bg-gray-400",
};

const Detail = ({ pokemon }) => {
    if (!pokemon) return null;

    return (
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="flex items-center gap-6 p-6 bg-blue-100">
                <img
                    src={pokemon.sprites?.front_default}
                    alt={pokemon.name}
                    className="w-32 h-32"
                />
                <div className="flex flex-col gap-1">
                    <span className="font-bold text-slate-500">
                        #{String(pokemon.id).padStart(3, '0')}
                    </span>
                    <h2 className="text-3xl font-extrabold capitalize text-slate-800">
                        {pokemon.name}
                    </h2>
                    <div className="flex gap-2">
                        {pokemon.types?.map((t, i) => (
                            <span
                                key={i}
                                className={`px-3 py-1 rounded-full text-xs font-bold uppercase text-white ${typeColors[t.type.name] || "bg-slate-500"}`}
                            >
                                {t.type.name}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-6 p-6">
                <div>
                    <h3 className="font-extrabold text-slate-800 mb-3">Información</h3>
                    <div className="flex gap-6">
                        <div className="flex flex-col gap-0.5">
                            <span className="text-xs font-bold uppercase text-slate-500">Altura</span>
                            <span className="text-lg font-bold text-slate-800">{pokemon.height / 10} m</span>
                        </div>
                        <div className="flex flex-col gap-0.5">
                            <span className="text-xs font-bold uppercase text-slate-500">Peso</span>
                            <span className="text-lg font-bold text-slate-800">{pokemon.weight / 10} kg</span>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="font-extrabold text-slate-800 mb-3">Estadísticas</h3>
                    <div className="flex flex-col gap-2">
                        {pokemon.stats?.map((s, i) => (
                            <div key={i} className="grid grid-cols-[110px_1fr_40px] items-center gap-2">
                                <span className="font-semibold capitalize text-sm text-slate-600">
                                    {s.stat.name}
                                </span>
                                <div className="bg-slate-100 rounded-full h-2.5 overflow-hidden">
                                    <div
                                        className="h-full bg-yellow-400 rounded-full"
                                        style={{ width: `${Math.min(s.base_stat, 100)}%` }}
                                    />
                                </div>
                                <span className="font-bold text-right text-slate-800">
                                    {s.base_stat}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="font-extrabold text-slate-800 mb-3">Habilidades</h3>
                    <div className="flex flex-wrap gap-2">
                        {pokemon.abilities?.map((a, i) => (
                            <span
                                key={i}
                                className="bg-slate-100 border border-slate-200 px-4 py-1.5 rounded-full font-semibold capitalize text-slate-700"
                            >
                                {a.ability.name}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Detail;
