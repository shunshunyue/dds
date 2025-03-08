import { CommentOutlined, DiscordOutlined, MenuFoldOutlined, MoreOutlined, RocketTwoTone, UserOutlined } from '@ant-design/icons'
import styles from './index.module.less'
import { App, Avatar, Button, Dropdown, MenuProps, Spin, Tooltip } from 'antd'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { historical, historicalRecordsStora, sidebarIsExpandAtom } from 'store/menu/menuStore'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { chatConfig, Chatcontroller, chatsAtom } from 'store/chat/chat'
import { openDetailMode } from 'components/detail-mode-api'
import { progressAtom, userInfoAtom } from 'store/user/user'
import localforage from 'localforage'
import { useEffect, useState } from 'react'
import { useRequest } from 'utils/request'
import { upgradeShowAtom } from 'store/upgrade/upgrade'
import useTranslation from 'utils/useTranslation'


export const ProblemBox = (props: {

  cloneCall?: () => void,
}) => {
  const setSidebarIsExpand = useSetAtom(sidebarIsExpandAtom)
  const [historicalRecords, setHistoricalRecords] = useAtom(historicalRecordsStora)
  const userInfo = useAtomValue(userInfoAtom)
  const progress = useAtomValue(progressAtom)
  const setUpgradeShow = useSetAtom(upgradeShowAtom)
  const [_, setChats] = useAtom(chatsAtom)
  const [loading, setLoading] = useState(true)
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
      }
    })
  }
  const initHistoricalRecords = async () => {
    if (!!historicalRecords.length) {
      setLoading(false)
      return
    }
    setLoading(true)
    const res = await useRequest('/conversations', {
      method: 'GET',
    }, true) as any
    if (Array.isArray(res.data) && res.data.length != 0) {
      const data = (res.data || [])?.map((item) => {
        return {
          lable: item.title,
          id: item.conversation_uuid,
          created_at: item.created_at,
        }
      })
      setHistoricalRecords(data || [])
      setLoading(false)
    } else {
      setLoading(false)
    }

  }


  useEffect(() => {
    // 同步用户远程记录
    if (!!userInfo?.id) {
      initHistoricalRecords()
    } else {
      setLoading(false)

    }
  }, [userInfo?.id])


  return (
    <div className={styles['root']}>
      <div className={styles['header']}>
        <div className={styles['logo-text']}>DeepSeek Global</div>
        <Tooltip title={t("收起边栏")}>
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
          {t("开启新对话")}
        </Button>
      </div>
      <div className={styles['chat-list']}>
        {loading && <div className='w-[100%] h-[100%] flex justify-center items-center '>
          <Spin spinning={loading} >
          </Spin>
        </div>}
        {!loading && (historicalRecords as historical[]).map((item) => {
          return <ChatItem key={item.id} {...item} />
        })}

      </div>
      <div className={styles['footer-box']}>
        {(!progress && !!userInfo?.id) && <div className={styles['userInfo']} style={{ border: '1px solid  rgb(77, 107, 254)' }} onClick={() => {
          window.open('https://discord.gg/3W3UxPvE', '_blank')
        }}>
          <DiscordOutlined style={{ fontSize: 20 }} />
          <div>{t("联系我们")}</div>
        </div>}
        {(!progress && !!userInfo?.id) && <div className={styles['userInfo']} style={{ border: '1px solid  rgb(77, 107, 254)' }} onClick={() => {
          setUpgradeShow(true)
        }}>
          <RocketTwoTone style={{ fontSize: 20 }} />
          <div>{t("升级套餐")}</div>
        </div>}
        {!!userInfo?.id && <div className={styles['userInfo']} onClick={openUserInfo}>
          <Avatar size="large" icon={<UserOutlined />} />
          <div>{t("个人信息")}</div>
        </div>}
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
  const { t } = useTranslation()

  const items: MenuProps['items'] = [
    {
      key: '1',
      label: (
        <a>
          {t("删除")}
        </a>
      ),
      onClick: async () => {
        setHistoricalRecords((val) => {
          const pre: any = val
          const newArr = pre.filter((item: { id: string }) => item.id !== id)
          useRequest(`/conversation/${id}`, {
            method: 'DELETE',

          }, true) as any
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
          <div className={styles['zz2']} style={{ display: isSelect ? "block" : "none" }}></div>
        </div>
        <div className={styles['right']} style={{ display: isSelect ? 'block' : "none" }}>
          <Dropdown menu={{ items }} placement="bottomLeft">
            <div className={styles['mode-icon']}>
              <MoreOutlined style={{ fontSize: 18 }} />
            </div>
          </Dropdown>
        </div>
      </div>
    </Link>
  </div>

}