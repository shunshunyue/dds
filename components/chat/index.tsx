import { Button, Spin } from 'antd'
import styles from './index.module.less'
import { InputSubmit } from './path/input'
import { Message } from './path/message'
import { CommentOutlined } from '@ant-design/icons'
import { chatConfig, Chatcontroller, chatsAtom, chatType } from 'store/chat/chat'
import { useAtom } from 'jotai'
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router'
import localforage from 'localforage'

export const Chat = () => {
  const [chats, setChats] = useAtom(chatsAtom)
  const [loading, setLoading] = useState(true)

  const chatEndRef = useRef<HTMLDivElement>(null);
  const router = useRouter()
  const munuID = router.query.id as string
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chats]);

  const getMessage = async () => {
    // 先从本地取
    try {
      const localChat = await localforage.getItem<chatType>(chatConfig.ChatStoragePrefix + munuID)
      // const res = await useRequest<{
      //   token: string
      // }>('/messages', {
      //   data: {
      //     conversation_uuid: munuID,
      //   },
      // }, true)
      // message.info(JSON.stringify(res))
      if (localChat) {
        setChats(localChat)
      }
      console.log(localChat);
      setLoading(false)
    } catch (err) {
      console.log(err);
    }

  }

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
  useEffect(() => {
    if (munuID && chats.conversationsUUid !== munuID) {
      getMessage()
    }
    setLoading(false)

  }, [munuID])





  return <div className={styles['root']}>
    {loading ? <div style={{ minHeight: '100%', minWidth: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <Spin />
    </div> : <>
      <div className={styles['chat-header']}>
        {/* <div className={styles['title']}>{ }</div> */}
      </div>
      {chats.message.length === 0 && <NoMessage />}

      {!!chats.message.length && <div className={styles['chat-mess']}>
        <Message />
      </div>}

      {!!chats.message.length && <div className={styles['add-chat']}>
        <Button onClick={addChat} className={styles['add-chat-button']} type="primary" icon={<CommentOutlined style={{ fontSize: 22 }} />}>
          开启新对话
        </Button>
      </div>}
      <div className={styles['chat-input']}>
        <InputSubmit />
      </div>
      <div ref={chatEndRef} />

    </>}

  </div>
}

const NoMessage = () => {

  return <div className={styles['NoMessage']}>
    <div className={styles['title1']}>我是 DeepSeek，很高兴见到你！</div>
    <div className={styles['title2']}>我可以帮你写代码、读文件、写作各种创意内容，请把你的任务交给我吧~
    </div>
  </div>
}
