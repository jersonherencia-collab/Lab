import { useState } from "react";
import Descripcion from "./Descripcion.jsx";

export default function FilaProducto({ producto, onBorrar }) {
  const [revisado, setRevisado] = useState(false);

  return (
    <tr className={revisado ? "table-success" : undefined}>
      <td>
        <strong>{producto.nombre}</strong>
        <Descripcion texto={producto.descripcion} />
      </td>
      <td>{producto.categoria_nombre}</td>
      <td className="text-end">S/ {Number(producto.precio).toFixed(2)}</td>
      <td className="text-end">
        {producto.stock === 0 ? <span className="badge text-bg-danger">Agotado</span> : producto.stock}
      </td>
      <td className="text-center">
        <input
          type="checkbox"
          className="form-check-input"
          aria-label={`Revisado: ${producto.nombre}`}
          checked={revisado}
          onChange={(e) => setRevisado(e.target.checked)}
        />
      </td>
      <td className="text-center">
        <button
          type="button"
          className="btn btn-outline-danger btn-sm"
          aria-label={`Borrar ${producto.nombre}`}
          onClick={() => onBorrar(producto.id)}
        >
          Borrar
        </button>
      </td>
    </tr>
  );
}