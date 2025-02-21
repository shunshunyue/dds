import { CommentOutlined, MenuFoldOutlined, MoreOutlined, UserOutlined } from '@ant-design/icons'
import styles from './index.module.less'
import { App, Avatar, Button, Dropdown, MenuProps, Tooltip } from 'antd'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { historical, historicalRecordsStora, sidebarIsExpandAtom } from 'store/menu/menuStore'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { chatConfig, Chatcontroller, chatsAtom } from 'store/chat/chat'
import { openDetailMode } from 'components/detail-mode-api'
import { userInfoAtom } from 'store/user/user'
import localforage from 'localforage'


export const ProblemBox = (props: {

  cloneCall?: () => void,
}) => {
  const setSidebarIsExpand = useSetAtom(sidebarIsExpandAtom)
  const [historicalRecords] = useAtom(historicalRecordsStora)
  const userInfo = useAtomValue(userInfoAtom)
  const [_, setChats] = useAtom(chatsAtom)
  const { modal } = App.useApp()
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
  const openUserInfo = () => {
    openDetailMode({
      type: 'info',
      modal,
      title: '个人信息',
      column: 1,
      noFooter: true,
      descriptions: [
        {
          title: ' ',
          items: [
            { label: '邮箱', content: userInfo?.email },
            { label: '手机号', content: userInfo?.mobile },
          ]
        },

      ],
      onCancel: () => {
        console.log('取消');
      }
    })
  }


  return (
    <div className={styles['root']}>
      <div className={styles['header']}>
        <div className={styles['logo-text']}>DSSSSSS</div>
        <Tooltip title="收起边栏">
          <div className={styles['retract-icon']} onClick={() => {
            if (props?.cloneCall) {
              props?.cloneCall()
              return
            }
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
        {(historicalRecords as historical[]).map((item) => {
          return <ChatItem key={item.id} {...item} />
        })}
      </div>
      <div className={styles['footer-box']}>
        <div className={styles['userInfo']} onClick={openUserInfo}>
          <Avatar size="large" icon={<UserOutlined />} />
          <div>个人信息</div>
        </div>
      </div>
    </div>
  )
}

const ChatItem = (props: historical) => {
  const { id, lable } = props
  const setHistoricalRecords = useSetAtom(historicalRecordsStora)
  const router = useRouter()
  const munuID = router.query.id as string
  const isSelect = munuID === id
  const [_, setChats] = useAtom(chatsAtom)
  const items: MenuProps['items'] = [
    {
      key: '1',
      label: (
        <a>
          删除
        </a>
      ),
      onClick: async () => {
        setHistoricalRecords(async (val) => {
          const pre: any = await val
          const newArr = pre.filter((item: { id: string }) => item.id !== id)
          return newArr
        })
        await localforage.removeItem(chatConfig.ChatStoragePrefix + id)
        Chatcontroller.abort()
        setTimeout(() => {
          setChats({
            message: [],
            isloading: false,
            conversationsUUid: "",
          })
        }, 0)

        router.push(`/`)
      },
    },


  ];
  return <div onClick={() => {
    Chatcontroller.abort()
  }}>
    <Link href={`/chat/${id}`}>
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