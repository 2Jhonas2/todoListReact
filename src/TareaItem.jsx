import React, { useState } from "react";
import { FaTrash, FaEdit } from "react-icons/fa";

export default function TareaItem({ tarea, toggleCompleted, eliminarTarea, editarTarea }) {
  const [modoEdicion, setModoEdicion] = useState(false);
  const [nuevoTexto, setNuevoTexto] = useState(tarea.texto);

  const guardarEdicion = () => {
    if (nuevoTexto.trim()) {
      editarTarea(tarea.id, nuevoTexto);
      setModoEdicion(false);
    }
  };

  return (
    <div
      className="card"
      style={{
        display: "flex",
        alignItems: "center",
        gap: "1em",
        justifyContent: "space-between",
      }}
    >
      {modoEdicion ? (
        <input
          type="text"
          value={nuevoTexto}
          onChange={(e) => setNuevoTexto(e.target.value)}
          onBlur={guardarEdicion}
          autoFocus
        />
      ) : (
        <span
          style={{
            textDecoration: tarea.completed ? "line-through" : "none",
          }}
        >
          {tarea.texto}
        </span>
      )}

      <input
        type="checkbox"
        checked={tarea.completed}
        onChange={() => toggleCompleted(tarea.id)}
      />

      <div style={{ display: "flex", gap: "0.5em" }}>
        <button onClick={() => setModoEdicion(true)} title="Editar tarea">
          <FaEdit />
        </button>
        <button onClick={() => eliminarTarea(tarea.id)} title="Eliminar tarea">
          <FaTrash />
        </button>
      </div>
    </div>
  );
}
