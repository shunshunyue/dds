import { atom } from "jotai";
import dayjs from "dayjs"; // 引入 dayjs

export type userInfoType = {
  avatar: string,
  created_at: number,
  email: string,
  id: number,
  mobile: number,
  updated_at: number,
  valid_date: string,
  token: string,
}

export const userInfoAtom = atom<userInfoType | null>(null)

export const progressAtom = atom((get) => {
  const anime = get(userInfoAtom)

  if (!anime) {
    return false
  }
  // 使用 dayjs 判断 valid_date 如果没有就返回false 再判断是否过期 如果过期返回 false 否则返回 true 
  if (!anime.valid_date) {
    return false;
  }
  const isExpired = dayjs().isAfter(dayjs(anime.valid_date));
  if (isExpired) {
    return false;
  } else {
    return true;
  }

})