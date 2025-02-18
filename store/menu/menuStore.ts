import { atom } from 'jotai'
import { atomWithStorage } from 'jotai/utils'

export type historical = {
  id: string
  lable: string

}
export const historicalRecordsStora = atomWithStorage<historical[]>('historicalRecords', [
  {
    id: '1',
    lable: '测试sfsfsfsegsgsgsgsggdsfsffsfffsfss'
  },
  {
    id: '1',
    lable: '测试sfsfsfsegsgsgsgsggdsfsffsfffsfss'
  }, {
    id: '1',
    lable: '测试sfsfsfsegsgsgsgsggdsfsffsfffsfss'
  }, {
    id: '1',
    lable: '测试sfsfsfsegsgsgsgsggdsfsffsfffsfss'
  }, {
    id: '1',
    lable: '测试sfsfsfsegsgsgsgsggdsfsffsfffsfss'
  }, {
    id: '1',
    lable: '测试sfsfsfsegsgsgsgsggdsfsffsfffsfss'
  }, {
    id: '1',
    lable: '测试sfsfsfsegsgsgsgsggdsfsffsfffsfss'
  }, {
    id: '1',
    lable: '测试sfsfsfsegsgsgsgsggdsfsffsfffsfss'
  }, {
    id: '1',
    lable: '测试sfsfsfsegsgsgsgsggdsfsffsfffsfss'
  }, {
    id: '1',
    lable: '测试sfsfsfsegsgsgsgsggdsfsffsfffsfss'
  }, {
    id: '1',
    lable: '测试sfsfsfsegsgsgsgsggdsfsffsfffsfss'
  }, {
    id: '1',
    lable: '测试sfsfsfsegsgsgsgsggdsfsffsfffsfss'
  }, {
    id: '1',
    lable: '测试sfsfsfsegsgsgsgsggdsfsffsfffsfss'
  }, {
    id: '1',
    lable: '测试sfsfsfsegsgsgsgsggdsfsffsfffsfss'
  },

])
export const sidebarIsExpandAtom = atom(true)

