import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import './index.css'

import App from './App.jsx'
import Inicio from './pages/Inicio.jsx'
import PokemonList from './pages/PokemonList.jsx'
import PokemonDetail from './pages/PokemonDetail.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: Inicio },
      { path: "pokemon", Component: PokemonList },
      { path: "pokemon/:id", Component: PokemonDetail },
    ],

  },
],
  { basename: import.meta.env.BASE_URL }
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
