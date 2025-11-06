export function preferentialSort<T, U>(
  xs: readonly T[],
  ordering: readonly U[],
  eq: (item: T, orderingItem: U) => boolean,
) {
  return xs.toSorted((a, b) => {
    const idxA = ordering.findIndex((o) => eq(a, o));
    const idxB = ordering.findIndex((o) => eq(b, o));

    const bothAbsent = Math.max(idxA, idxB) < 0;
    const bothPresent = -1 < Math.min(idxA, idxB);

    return bothPresent || bothAbsent ? idxA - idxB : idxB - idxA;
  });
}

export function preferentialSortByName<T extends { name: string }>(
  xs: readonly T[],
  ordering: readonly string[],
) {
  return preferentialSort(xs, ordering, (x, o) => o === x.name);
}

export function group<T>(
  items: readonly T[],
  groups: readonly string[],
  belongs: (item: T, group: string) => boolean,
) {
  const map: Map<string, T[]> = new Map(groups.map((g) => [g, []]));

  for (const group of groups) {
    for (const item of items) {
      if (belongs(item, group)) map.get(group)?.push(item);
    }
  }

  return map;
}

export function getBy<Key extends string>(key: Key) {
  return function <Value, T extends Record<Key, Value>>(
    xs: readonly T[],
    value: Value,
  ): T {
    const x = xs.find((t) => t[key] === value);

    if (x === undefined) {
      throw new Error(`[PROPERTY NOT FOUND]: ${key}, ${value}`);
    }

    return x;
  };
}
