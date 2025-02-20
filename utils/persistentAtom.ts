import { atomWithStorage } from "jotai/utils";
import localforage from "localforage";

/**
 * 创建一个支持 localforage 持久化的 Jotai 原子
 * @param {string} key - 存储的键名
 * @param {T} initialValue - 初始值
 * @returns {import('jotai').WritableAtom<T, T, void>} - 返回一个持久化的 Jotai 原子
 */
export function createPersistedAtom<T>(key: string, initialValue: T) {
  return atomWithStorage(
    key,
    initialValue,
    {
      getItem: async (key) => {
        const value = await localforage.getItem(key);
        return value !== null ? value as any : initialValue; // 如果 localforage 中没有值，返回初始值
      },
      setItem: (key, value) => localforage.setItem(key, value),
      removeItem: (key) => localforage.removeItem(key),
    }
  ) as any;
}

