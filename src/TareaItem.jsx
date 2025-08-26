import React from "react";
export default function TareaItem({ tarea, toggleCompleted, eliminarTarea }) {
    return (
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1em', justifyContent: 'space-between' }}>
            <span className={tarea.completed ? "line-through" : ""}>{tarea.texto}</span>
            <input
                type="checkbox"
                checked={tarea.completed}
                onChange={() => toggleCompleted(tarea.id)}
            />
            <button onClick={() => eliminarTarea(tarea.id)} title="Eliminar tarea" >
            Eliminar Tarea</button>
        </div>
    );
}