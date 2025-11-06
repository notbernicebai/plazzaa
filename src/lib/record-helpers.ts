export function prop<Key extends string>(key: Key) {
  return function <Value>(obj: Readonly<Record<Key, Value>>): Value {
    return obj[key];
  };
}
