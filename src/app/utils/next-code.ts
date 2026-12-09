/**
 * Siguiente código correlativo libre (p. ej. CTR-211) a partir de los códigos que ya existen.
 *
 * Antes se calculaba con la cantidad de registros (base + total + 1): al eliminar uno, o al
 * importar códigos por carga masiva, el nuevo repetía un código existente y la base lo rechazaba
 * (código único), así que el registro quedaba sin guardar y no admitía cambios.
 */
export function nextCode(prefix: string, codes: Iterable<string | null | undefined>, base: number): string {
  const p = prefix.toUpperCase();
  const used = new Set<string>();
  let max = base;
  for (const raw of codes) {
    const c = String(raw ?? '').trim().toUpperCase();
    if (!c) continue;
    used.add(c);
    if (!c.startsWith(p)) continue;
    const n = Number(c.slice(p.length).replace(/\D/g, ''));
    if (Number.isFinite(n) && n > max) max = n;
  }
  let n = max + 1;
  while (used.has(`${p}${n}`)) n++;
  return `${prefix}${n}`;
}
