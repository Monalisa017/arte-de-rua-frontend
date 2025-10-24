import { BrowserRouter as Router, Routes, Route } from "react-router";
import Header from "./components/Header/Header";
//import Footer from "./components/Footer/Footer";
import Home from "./pages/Home/Home";
import Documentario from "./pages/Documentario/Documentario";
import Sobre from "./pages/Sobre/Sobre";
import Contato from "./pages/Contato/Contato";


export default function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/documentario" element={<Documentario />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/contato" element={<Contato />} />
      </Routes>
      {/*<Footer />*/}
    </Router>
  );
}
