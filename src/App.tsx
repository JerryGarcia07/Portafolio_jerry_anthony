import { Route, Routes } from "react-router-dom";
import "./App.css";
import { NotFount } from "./page/NotFount";
import { Home } from "./page/Home";
import { AboutMe } from "./page/AboutMe";
import { Knowing } from "./page/Knowing";
import { Proyect } from "./page/Proyect";
import { Contact } from "./page/Contact";
import { Navbar } from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar></Navbar>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/SobreMi" element={<AboutMe />} />
        <Route path="/Habilidades" element={<Knowing />} />
        <Route path="/Proyectos" element={<Proyect />} />
        <Route path="/Contacto" element={<Contact />} />
        <Route path="*" element={<NotFount />} />
      </Routes>
    </>
  );
}

export default App;
