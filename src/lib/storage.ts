export interface StorageAdapter {
  get<T>(key: string): T | null
  set<T>(key: string, value: T): void
  remove(key: string): void
  clear(): void
}

export class LocalStorageAdapter implements StorageAdapter {
  get<T>(key: string): T | null {
    try {
      const raw = window.localStorage.getItem(key)
      if (raw == null) return null
      return JSON.parse(raw) as T
    } catch {
      return null
    }
  }

  set<T>(key: string, value: T): void {
    window.localStorage.setItem(key, JSON.stringify(value))
  }

  remove(key: string): void {
    window.localStorage.removeItem(key)
  }

  clear(): void {
    window.localStorage.clear()
  }
}

// IndexedDB 适配器：后续实现，与 LocalStorageAdapter 实现同一 StorageAdapter 接口，
// 用于题库/学习记录等结构化、可查询的大数据量场景。
export function createLocalStorageAdapter(): StorageAdapter {
  return new LocalStorageAdapter()
}
