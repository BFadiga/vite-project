import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import Index from "./pages/index/index";
import Sobre from "./pages/sobre/sobre";
import Jogos from "./pages/jogos/jogos";





export default function AppRoutes() {
    return (
        <BrowserRouter>
            <RouterRoutes>
                <Route index element={<Index />} />
                <Route path='/sobre' element={<Sobre />} />
                <Route path='/jogos' element={<Jogos />} />
            </RouterRoutes>
        </BrowserRouter>
    );
}