export function Boton({
  children,
  alHacerClic,
  variante = 'primario',
  cargando = false,
}) {
  return (
    <button
      type="button"
      className={`boton boton--${variante}`}
      onClick={alHacerClic}
      disabled={cargando}
    >
      {cargando ? 'Procesando...' : children}
    </button>
  );
}
