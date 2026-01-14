export type Serialized = readonly Readonly<Record<"key" | "value", string>>[]
export type Deserialized = Readonly<Record<string, string>>

export function serialize(record: Deserialized): Serialized {
  return Object.entries(record).map(([key, value]) => ({ key, value }))
}

export function deserialize(kv: Serialized): Partial<Deserialized> {
  return kv.reduce((prev, { key, value }) => {
    return { ...prev, [key]: value }
  }, {})
}
