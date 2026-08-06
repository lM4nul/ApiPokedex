import { useNavigate } from "react-router";

const List = ({
    pokemonList,
    nextUrl,
    previousUrl,
    changePageHandler = () => {}
}) => {
    return (
        <>
            <section className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {pokemonList?.map((pk) => (
                    <ListItem name={pk.name} url={pk.url} key={pk.name} />
                ))}
            </section>

            <section className="flex justify-center gap-4">
                {previousUrl && (
                    <button
                        onClick={() => changePageHandler(previousUrl)}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-full transition-colors"
                    >
                        Atrás
                    </button>
                )}
                {nextUrl && (
                    <button
                        onClick={() => changePageHandler(nextUrl)}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-full transition-colors"
                    >
                        Siguiente
                    </button>
                )}
            </section>
        </>
    );
};

const ListItem = ({ name, url }) => {
    const navigateTo = useNavigate();
    return (
        <div
            onClick={() => {
                const id = url.split('/').at(-2);
                navigateTo(`/pokemon/${id}`);
            }}
            className="bg-white rounded-xl p-4 text-center cursor-pointer shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all"
        >
            <span className="font-bold capitalize text-slate-800">{name}</span>
        </div>
    );
};

export default List;
