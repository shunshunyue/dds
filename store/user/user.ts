import { atom } from "jotai";

export type userInfoType = {
  avatar: string,
  created_at: number,
  email: string,
  id: number,
  mobile: number,
  updated_at: number,
  valid_date: string
}



export const userInfoAtom = atom<userInfoType | null>(null)

