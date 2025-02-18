import { useAtom, useAtomValue } from 'jotai'
import styles from './index.module.less'
import { sidebarIsExpandAtom } from 'store/menu/menuStore'
import { ProblemBox } from './path/problem'




export const Historical = () => {
  const sidebarIsExpand = useAtomValue(sidebarIsExpandAtom)
  return <div style={{ width: sidebarIsExpand ? 260 : 68 }} className={styles['root']}>
    {sidebarIsExpand && <ProblemBox />}
  </div>

}