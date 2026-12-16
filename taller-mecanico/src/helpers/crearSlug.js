export function crearSlug(texto) {
  if (!texto) return "";
  return texto
    .toString()
    .toLowerCase() // Convierte todo a minúsculas
    .normalize("NFD") // Separa las tildes de las letras
    .replace(/[\u0300-\u036f]/g, "") // Elimina las tildes
    .trim()
    .replace(/[^a-z0-9]+/g, "-") // Cambia espacios y símbolos por guiones (-)
    .replace(/^-+|-+$/g, ""); // Quita guiones sobrantes al inicio o final
}
// npm run dev
// unicorn main:app --reload