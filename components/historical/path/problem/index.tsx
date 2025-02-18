import { CommentOutlined, MenuFoldOutlined, MoreOutlined, UserOutlined } from '@ant-design/icons'
import styles from './index.module.less'
import { Avatar, Button, Dropdown, MenuProps, Popover, Tooltip } from 'antd'
import { useAtomValue, useSetAtom } from 'jotai'
import { historical, historicalRecordsStora, sidebarIsExpandAtom } from 'store/menu/menuStore'


export const ProblemBox = () => {
  const setSidebarIsExpand = useSetAtom(sidebarIsExpandAtom)
  const historicalRecords = useAtomValue(historicalRecordsStora)

  return (
    <div className={styles['root']}>
      <div className={styles['header']}>
        <div className={styles['logo-text']}>DSSSSSS</div>
        <Tooltip title="收起边栏">
          <div className={styles['retract-icon']} onClick={() => {
            setSidebarIsExpand(false)
          }} >
            <MenuFoldOutlined style={{ fontSize: 24, color: '#8b8b8b' }} /></div>
        </Tooltip>

      </div>
      <div style={{ margin: ' 0 2px 0 14px' }}>
        <Button className={styles['add-chat-button']} type="primary" icon={<CommentOutlined style={{ fontSize: 22 }} />}>
          开启新对话
        </Button>
      </div>
      <div className={styles['chat-list']}>
        {historicalRecords.map((item) => {
          return <ChatItem {...item} />
        })}
      </div>
      <div className={styles['footer-box']}>
        <div className={styles['userInfo']}>
          <Avatar size="large" icon={<UserOutlined />} />
          <div>个人信息</div>
        </div>
      </div>
    </div>
  )
}

const ChatItem = (props: historical) => {
  const { id, lable } = props
  console.log(props)
  const items: MenuProps['items'] = [
    {
      key: '1',
      label: (
        <a target="_blank" rel="noopener noreferrer" href="https://www.antgroup.com">
          删除
        </a>
      ),
    },


  ];



  return <div className={styles['item-root']}>
    <div className={styles['left']}>
      <div className={styles['label']}>{lable}</div>
      <div className={styles['zz']}></div>
      <div className={styles['zz2']}></div>
    </div>
    <div className={styles['right']}>
      <Dropdown trigger={['click']} menu={{ items }} placement="bottomLeft">
        <div className={styles['mode-icon']}>
          <MoreOutlined style={{ fontSize: 18 }} />
        </div>
      </Dropdown>
    </div>
  </div>

}