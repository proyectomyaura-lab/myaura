
export function validarCorreo(value: string): string | null {
  if (!value.trim()) {
    return "El correo electrónico es obligatorio.";
  }

  const formatoCorreo =
    /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)*\.[a-zA-Z]{2,}$/;

  if (!formatoCorreo.test(value)) {
    return "Ingresa un correo electrónico válido.";
  }

  return null;
}
