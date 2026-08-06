import { NavLink } from "react-router";

const navLinkClass = ({ isActive }) =>
  `px-3 py-2 rounded-lg font-semibold transition-colors ${
    isActive
      ? "bg-yellow-400 text-blue-900"
      : "text-white/80 hover:text-white hover:bg-white/10"
  }`;

const Navbar = () => {
  return (
    <header className="bg-blue-600 shadow-md sticky top-0 z-10">
      <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <NavLink to="/" className="text-2xl font-black text-yellow-400 tracking-tight">
          Pokédex
        </NavLink>
        <div className="flex gap-2">
          <NavLink to="/" className={navLinkClass} end>
            Inicio
          </NavLink>
          <NavLink to="/pokemon" className={navLinkClass}>
            Pokémon
          </NavLink>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
