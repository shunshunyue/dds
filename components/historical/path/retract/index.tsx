import { CommentOutlined, MenuUnfoldOutlined, UserOutlined } from "@ant-design/icons"
import { App, Avatar, Tooltip } from "antd"
import { useAtom, useAtomValue, useSetAtom } from "jotai"
import { sidebarIsExpandAtom } from "store/menu/menuStore"
import styles from './index.module.less'
import { Chatcontroller, chatsAtom } from "store/chat/chat"
import { useRouter } from "next/router"
import { userInfoAtom } from "store/user/user"
import { openDetailMode } from "components/detail-mode-api"
import useTranslation from "utils/useTranslation"
export const Retract = () => {
  const setSidebarIsExpand = useSetAtom(sidebarIsExpandAtom)
  const [_, setChats] = useAtom(chatsAtom)
  const userInfo = useAtomValue(userInfoAtom)
  const { modal } = App.useApp()
  const router = useRouter()
  const { t } = useTranslation()

  const addChat = () => {
    Chatcontroller.abort()
    setTimeout(() => {
      setChats({
        message: [],
        isloading: false,
        conversationsUUid: "",
        has_deep_think: '1'

      })
    }, 0)

    router.push(`/`)
  }

  const openUserInfo = () => {
    openDetailMode({
      type: 'info',
      modal,
      title: t('个人信息'),
      column: 1,
      noFooter: true,
      descriptions: [
        {
          title: ' ',
          items: [
            { label: t('邮箱'), content: userInfo?.email },
            { label: t('手机号'), content: userInfo?.mobile },
            { label: t('有效期'), content: !!userInfo?.valid_date ? userInfo?.valid_date : '-' },

          ]
        },

      ],
      onCancel: () => {
        console.log('取消');
      }
    })
  }


  return <div className={styles['root']}>
    <Tooltip title={t("收起边栏")}>
      <div className={styles['retract-icon']} onClick={() => {
        setSidebarIsExpand(true)
      }} >
        <MenuUnfoldOutlined style={{ fontSize: 24, color: '#8b8b8b' }} /></div>
    </Tooltip>
    <Tooltip title={t("开启新对话")}>
      <div className={styles['retract-icon']} onClick={() => {
        addChat()
      }} >
        <CommentOutlined style={{ fontSize: 24, color: '#8b8b8b' }} />
      </div>
    </Tooltip>
    <Tooltip title={t("个人信息")}>
      <div style={{ marginTop: 'auto' }} className={styles['retract-icon']} onClick={() => {
        openUserInfo()
      }} >
        <Avatar size="large" icon={<UserOutlined />} />
      </div>
    </Tooltip>
  </div>
}