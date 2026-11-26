export function FilaEstudiante({ estudiante }) {
  const notaNumero = Number(estudiante.nota);
  const aprobado = notaNumero >= 3.0;

  return (
    <tr>
      <td>{estudiante.nombre}</td>
      <td>{notaNumero.toFixed(1)}</td>
      <td>{aprobado ? 'Aprobado' : 'Reprobado'}</td>
    </tr>
  );
}
