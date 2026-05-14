import React from "react";
import { NavLink } from "react-router-dom";

export const Navbar = () => {
  return (
    <div>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/SobreMi">Sobre mi</NavLink>
        <NavLink to="/Habilidades">Habilidades</NavLink>
        <NavLink to="/Proyectos">Proyectos</NavLink>
        <NavLink to="/Contacto">Contacto</NavLink>
      </nav>
    </div>
  );
};
