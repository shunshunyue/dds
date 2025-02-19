import { CommentOutlined, MenuFoldOutlined, MoreOutlined, UserOutlined } from '@ant-design/icons'
import styles from './index.module.less'
import { Avatar, Button, Dropdown, MenuProps, Popover, Tooltip } from 'antd'
import { useAtom, useSetAtom } from 'jotai'
import { historical, historicalRecordsStora, sidebarIsExpandAtom } from 'store/menu/menuStore'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { Chatcontroller, chatsAtom } from 'store/chat/chat'


export const ProblemBox = () => {
  const setSidebarIsExpand = useSetAtom(sidebarIsExpandAtom)
  const [historicalRecords] = useAtom(historicalRecordsStora)
  const [_, setChats] = useAtom(chatsAtom)
  const router = useRouter()


  const addChat = () => {
    Chatcontroller.abort()
    setTimeout(() => {
      setChats({
        message: [],
        isloading: false,
        conversationsUUid: "",
      })
    }, 0)

    router.push(`/`)
  }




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
        <Button onClick={addChat} className={styles['add-chat-button']} type="primary" icon={<CommentOutlined style={{ fontSize: 22 }} />}>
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
  const router = useRouter()
  const munuID = router.query.id as string
  const isSelect = munuID === id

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
  return <div onClick={() => {
    Chatcontroller.abort()
  }}>
    <Link href={`/chat/${id}`}    >
      <div className={styles['item-root']} style={{ backgroundColor: isSelect ? 'rgb(239 246 255)' : 'inherit' }}>
        <div className={styles['left']}>
          <div className={styles['label']}>{lable}</div>
          <div className={styles['zz']}></div>
          <div className={styles['zz2']}></div>
        </div>
        <div className={styles['right']} style={{ display: isSelect ? 'block' : "none" }}>
          <Dropdown trigger={['click']} menu={{ items }} placement="bottomLeft">
            <div className={styles['mode-icon']}>
              <MoreOutlined style={{ fontSize: 18 }} />
            </div>
          </Dropdown>
        </div>
      </div>
    </Link>
  </div>

}