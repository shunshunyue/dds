import { atom } from 'jotai'
import { createPersistedAtom } from 'utils/persistentAtom'

export type historical = {
  id: string
  lable: string

}
export const historicalRecordsStora = createPersistedAtom<historical[]>('historicalRecords', [])
export const sidebarIsExpandAtom = atom(true)

