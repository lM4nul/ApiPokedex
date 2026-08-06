import { useMemo } from 'react';
import usePokemonAPI from '../service/PokeApiService';
import ListOfPokemons from '../components/pokemon/List';

const PokemonList = () => {
    const { pokemonsLoaded, status, setOffsetAndLimit } = usePokemonAPI();
    const moveToPage = useMemo(() => (url) => {
        const [ ,queryParams] = url.split('?');
        const [offsetStr, limitStr] = queryParams.split('&');
        const [ ,offset] = offsetStr.split('=');
        const [ ,limit] = limitStr.split('=');
        setOffsetAndLimit(Number(offset), Number(limit));
    }, [setOffsetAndLimit]);

    return (
        <section className="flex flex-col gap-6">
            <h2 className="text-2xl font-extrabold text-slate-800">
                Pokemon List from API
            </h2>

            {(status == "loading") && (
                <div className="bg-white text-slate-600 font-semibold p-6 rounded-xl">
                    Cargando Pokemon List
                </div>
            )}

            {(status == "error") && (
                <div className="bg-red-100 text-red-700 font-semibold p-6 rounded-xl">
                    Error al Cargar Pokemon List
                </div>
            )}

            {(status == "idle") && pokemonsLoaded && (
                <ListOfPokemons
                    pokemonList={pokemonsLoaded?.results}
                    total={pokemonsLoaded?.count}
                    nextUrl={pokemonsLoaded?.next}
                    previousUrl={pokemonsLoaded?.previous}
                    changePageHandler={moveToPage}
                />
            )}
        </section>
    );
};

export default PokemonList;
