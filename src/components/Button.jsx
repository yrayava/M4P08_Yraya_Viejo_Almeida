function Button({ label, onClick, tipo }) {
  const claseExtra = tipo === 'espacio' ? 'tecla-espacio'
                   : tipo === 'borrar'  ? 'tecla-borrar'
                   : '';

  return (
    <button
      className={`tecla ${claseExtra}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

export default Button;