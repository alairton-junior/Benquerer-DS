export function toggleMembership<T>(source: ReadonlySet<T>, item: T) {
  const next = new Set(source);
  if (!next.delete(item)) next.add(item);
  return next;
}
