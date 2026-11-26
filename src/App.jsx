import { useState } from 'react';
import { Boton } from './componentes/Boton';
import { FilaEstudiante } from './funcionalidades/notas/FilaEstudiante';
import './App.css';

export default function App() {
  const [estudiantes, setEstudiantes] = useState([
    { id: 1, nombre: 'Ana', nota: 4.5 },
    { id: 2, nombre: 'Luis', nota: 2.8 },
  ]);
  const [nombre, setNombre] = useState('');
  const [nota, setNota] = useState('');

  const totalAprobados = estudiantes.filter(
    (estudiante) => Number(estudiante.nota) >= 3.0
  ).length;

  function agregarEstudiante(evento) {
    evento.preventDefault();
    const notaNumero = parseFloat(nota);

    if (!nombre.trim() || Number.isNaN(notaNumero)) return;

    const nuevoEstudiante = {
      id: Date.now(),
      nombre: nombre.trim(),
      nota: notaNumero,
    };

    setEstudiantes([...estudiantes, nuevoEstudiante]);
    setNombre('');
    setNota('');
  }

  function limpiarFormulario() {
    setNombre('');
    setNota('');
  }

  function borrarLista() {
    setEstudiantes([]);
  }

  return (
    <main className="contenedor">
      <h1>Sistema Académico — Notas</h1>
      <p>Estudiantes aprobados: {totalAprobados}</p>

      <form onSubmit={agregarEstudiante} className="formulario">
        <input
          type="text"
          placeholder="Nombre del estudiante"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <input
          type="number"
          step="0.1"
          min="0"
          max="5"
          placeholder="Nota (0.0 - 5.0)"
          value={nota}
          onChange={(e) => setNota(e.target.value)}
        />

        <div className="acciones">
          <Boton alHacerClic={agregarEstudiante} variante="primario">
            Agregar
          </Boton>
          <Boton alHacerClic={limpiarFormulario} variante="secundario">
            Limpiar
          </Boton>
          <Boton alHacerClic={borrarLista} variante="peligro">
            Borrar todo
          </Boton>
        </div>
      </form>

      <table className="tabla">
        <thead>
          <tr>
            <th>Estudiante</th>
            <th>Nota</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {estudiantes.map((estudiante) => (
            <FilaEstudiante key={estudiante.id} estudiante={estudiante} />
          ))}
        </tbody>
      </table>
    </main>
  );
}