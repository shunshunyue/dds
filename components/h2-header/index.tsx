import { CommentOutlined, MenuOutlined } from "@ant-design/icons"
import styles from './index.module.less'
import { Drawer } from "antd"
import { useState } from "react";
import { ProblemBox } from "components/historical/path/problem";
import { Chatcontroller, chatsAtom } from "store/chat/chat";
import { useAtom } from "jotai";
import { useRouter } from "next/router";
export const Header = () => {
  const [open, setOpen] = useState(false);
  const [_, setChats] = useAtom(chatsAtom)
  const router = useRouter()
  const onClose = () => {
    setOpen(false);
  };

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

  return (
    <div className={styles['root']}>
      <MenuOutlined onClick={() => setOpen(true)} style={{ fontSize: 24, color: 'rgb(139, 139, 139)' }} />
      <CommentOutlined onClick={addChat} style={{ fontSize: 24, color: 'rgb(139, 139, 139)' }} />
      <Drawer width={310} rootClassName={styles['drawer']} rootStyle={{ margin: 0, padding: 0 }} closeIcon={false} placement="left" onClose={onClose} open={open}>
        <ProblemBox cloneCall={() => {
          setOpen(false)
        }} />
      </Drawer>
    </div>
  )
}