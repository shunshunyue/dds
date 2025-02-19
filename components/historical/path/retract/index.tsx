import { MenuUnfoldOutlined } from "@ant-design/icons"
import { Tooltip } from "antd"
import { useSetAtom } from "jotai"
import { sidebarIsExpandAtom } from "store/menu/menuStore"
import styles from './index.module.less'
export const Retract = () => {
  const setSidebarIsExpand = useSetAtom(sidebarIsExpandAtom)

  return <div className={styles['root']}>
    <Tooltip title="收起边栏">
      <div className={styles['retract-icon']} onClick={() => {
        setSidebarIsExpand(true)
      }} >
        <MenuUnfoldOutlined style={{ fontSize: 24, color: '#8b8b8b' }} /></div>
    </Tooltip>

  </div>
}