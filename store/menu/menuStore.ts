import { atom } from 'jotai'

export type historical = {
  id: string
  lable: string
  created_at: string
}
export const historicalRecordsStora = atom<historical[]>([])
export const sidebarIsExpandAtom = atom(true)

