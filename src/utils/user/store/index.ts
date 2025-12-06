import { type Store } from "@/types/user/store"

export function fromRecord(record: Readonly<Record<string, string>>): Store {
  return record
}
