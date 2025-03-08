import { Button, Spin } from 'antd'
import styles from './index.module.less'
import { InputSubmit } from './path/input'
import { Message } from './path/message'
import { CommentOutlined } from '@ant-design/icons'
import { chatConfig, Chatcontroller, chatsAtom, chatType, messageType } from 'store/chat/chat'
import { useAtom } from 'jotai'
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router'
import localforage from 'localforage'
import { useRequest } from 'utils/request'
import { v4 as uuidv4 } from 'uuid';
import useTranslation from 'utils/useTranslation'
export const Chat = () => {
  const [chats, setChats] = useAtom(chatsAtom)
  const [loading, setLoading] = useState(true)
  const chatEndRef = useRef<HTMLDivElement>(null);
  const router = useRouter()
  const { t } = useTranslation()

  const munuID = (router.query.id)?.[0]
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chats]);
  const getMessage = async () => {
    // 先从本地取
    setLoading(true)
    try {
      let localChat = await localforage.getItem<chatType>(chatConfig.ChatStoragePrefix + munuID)
      const last_id = localChat?.message[localChat?.message.length - 1]?.b_id
      if (!localChat) {
        localChat = {
          message: [],
          isloading: false,
          conversationsUUid: munuID as string,
        }
      }
      const res = await useRequest('/messages', {
        data: {
          conversation_uuid: munuID,
          last_id: last_id,
        },
      }, true) as any
      let message: messageType = []
      for (let i = 0; i < res.data?.length; i++) {
        const element = res.data[i];
        message = [...message, {
          role: "user",
          content: element.req_text,
          id: uuidv4(),
          b_id: element.id,
        },
        {
          role: "assistant",
          content: {
            text: element.ai_text,
            thinking: element.think_text
          },
          id: uuidv4(),
          isloading: false,
          b_id: element.id,
        }
        ]
      }
      if (!!message.length) {
        localChat && (localChat.message = [...localChat?.message || [], ...message])
      }
      if (localChat) {
        setChats(localChat)
        await localforage.setItem(chatConfig.ChatStoragePrefix + munuID, localChat)
      }
      setLoading(false)
      setTimeout(() => {
        if (chatEndRef.current) {
          chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
      }, 0)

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
        has_deep_think: '1'

      })
    }, 0)
    router.push(`/`)
  }
  useEffect(() => {
    if (!!munuID && chats.conversationsUUid !== munuID) {
      getMessage()
    } else {
      setLoading(false)
    }

  }, [munuID])





  return <div className={styles['root']}>
    {loading ? <div className='w-[100%] h-[100%] flex justify-center items-center '>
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
          {t("开启新对话")}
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
  const { t } = useTranslation()

  return <div className={styles['NoMessage']}>
    <div className={styles['title1']}>{t("我是 DeepSeek，很高兴见到你！")}</div>
    <div className={styles['title2']}>{t("我可以帮你写代码、读文件、写作各种创意内容，请把你的任务交给我吧~")}
    </div>
  </div>
}
