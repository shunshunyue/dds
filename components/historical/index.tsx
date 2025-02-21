import { useAtomValue } from 'jotai'
import styles from './index.module.less'
import { sidebarIsExpandAtom } from 'store/menu/menuStore'
import { ProblemBox } from './path/problem'
import { Retract } from './path/retract'




export const Historical = () => {
  const sidebarIsExpand = useAtomValue(sidebarIsExpandAtom)
  return <div style={{ width: sidebarIsExpand ? 310 : 68 }} className={styles['root']}>
    {sidebarIsExpand && <ProblemBox />}
    {!sidebarIsExpand && <Retract />}
  </div>

}