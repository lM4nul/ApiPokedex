import { Outlet } from "react-router";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-100 overflow-x-hidden">

      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 flex flex-col">
        <Outlet />
      </main>

      <Footer />
      
    </div>
  );
}

export default App;
