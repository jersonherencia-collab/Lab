import { useState } from "react";
import TablaProductos from "./TablaProductos.jsx";

export default function Vitrina({ productosIniciales }) {
  const [productos, setProductos] = useState(productosIniciales);
  const [texto, setTexto] = useState("");

  function borrar(id) {
    setProductos(productos.filter((producto) => producto.id !== id));
  }

  const buscado = texto.trim().toLowerCase();
  const visibles = productos.filter(
    (producto) =>
      producto.nombre.toLowerCase().includes(buscado) ||
      producto.descripcion.toLowerCase().includes(buscado),
  );

  return (
    <section aria-labelledby="titulo-vitrina">
      <h2 id="titulo-vitrina" className="h4">Vitrina</h2>
      <div className="mb-3">
        <label htmlFor="buscar" className="form-label">Buscar</label>
        <input
          id="buscar"
          type="search"
          className="form-control"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
      </div>
      <p role="status">Mostrando {visibles.length} de {productos.length} productos</p>
      <TablaProductos productos={visibles} onBorrar={borrar} />
    </section>
  );
}