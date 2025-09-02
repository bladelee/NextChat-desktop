import { StateStorage } from "zustand/middleware";
import { get, set, del, clear } from "idb-keyval";
// 移除safeLocalStorage导入，使用内联函数

// 直接在这里创建localStorage包装器，避免服务器端问题
const getLocalStorage = () => {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
};

class IndexedDBStorage implements StateStorage {
  public async getItem(name: string): Promise<string | null> {
    try {
      const storage = getLocalStorage();
      const value = (await get(name)) || storage?.getItem(name) || null;
      return value;
    } catch (error) {
      const storage = getLocalStorage();
      return storage?.getItem(name) || null;
    }
  }

  public async setItem(name: string, value: string): Promise<void> {
    try {
      const _value = JSON.parse(value);
      if (!_value?.state?._hasHydrated) {
        console.warn("skip setItem", name);
        return;
      }
      await set(name, value);
    } catch (error) {
      const storage = getLocalStorage();
      if (storage) {
        storage.setItem(name, value);
      }
    }
  }

  public async removeItem(name: string): Promise<void> {
    try {
      await del(name);
    } catch (error) {
      const storage = getLocalStorage();
      if (storage) {
        storage.removeItem(name);
      }
    }
  }

  public async clear(): Promise<void> {
    try {
      await clear();
    } catch (error) {
      const storage = getLocalStorage();
      if (storage) {
        storage.clear();
      }
    }
  }
}

export const indexedDBStorage = new IndexedDBStorage();
