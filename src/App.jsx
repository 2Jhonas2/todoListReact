import TareaItem from "./TareaItem";
import { useState } from "react";
import "./App.css";

export default function App() {
  const [tareas, setTareas] = useState([]);
  const [input, setInput] = useState("");

  const agregarTarea = () => {
    if (input.trim()) {
      setTareas([
        ...tareas,
        { id: Date.now(), texto: input.trim(), completed: false },
      ]);
      setInput("");
    }
  };

  const toggleCompletada = (id) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id ? { ...tarea, completed: !tarea.completed } : tarea
      )
    );
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter((tarea) => tarea.id !== id));
  };

  const editarTarea = (id, nuevoTexto) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id ? { ...tarea, texto: nuevoTexto } : tarea
      )
    );
  };

  return (
    <div id="root">
      <h1>LISTA DE TAREAS</h1>
      <div className="card">
        <input
          type="text"
          className="input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Añadir Tarea"
        />
        <button onClick={agregarTarea}>Añadir tareas</button>
      </div>
      <div>
        {tareas.map((tarea) => (
          <TareaItem
            key={tarea.id}
            tarea={tarea}
            toggleCompleted={toggleCompletada}
            eliminarTarea={eliminarTarea}
            editarTarea={editarTarea}
          />
        ))}
      </div>
    </div>
  );
}
