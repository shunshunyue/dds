import { useAtomValue } from 'jotai'
import styles from './index.module.less'
import { assistantChatsType, chatsAtom, userChatsType } from 'store/chat/chat'
import { Avatar, Collapse, Spin } from 'antd'
import { DownOutlined, LoadingOutlined, UserOutlined } from '@ant-design/icons'
import { MarkdownR } from 'components/Markdown-R'
import useTranslation from 'utils/useTranslation'
export const Message = () => {
  const chats = useAtomValue(chatsAtom)



  return <div className={styles['root']}>
    {chats.message.map((item) => {
      return <div id={item?.id}>
        {item?.role === 'user' && <UserM {...item} />}
        {item?.role === 'assistant' && <ChatM {...item} />}

      </div>
    })}


  </div>
}


const UserM = (peops: userChatsType) => {
  const { content } = peops

  return <div className={styles['userM']}>
    <div className={styles['M-center']}>{content}</div>
  </div>
}



const ChatM = (props: assistantChatsType) => {
  const { content, isloading } = props
  const { t } = useTranslation()

  return <div className={styles['ChatM']}>
    <div className={styles['avatar']}>  <Avatar size="large" icon={<UserOutlined />} /></div>
    <div className={styles['answer']}>
      {isloading ? <div className={styles['loading']}><Spin indicator={<LoadingOutlined spin />} /></div> :
        <>
          {!!content.thinking && <Collapse
            rootClassName={styles['Collapse']}
            bordered={false}
            defaultActiveKey={['1']}
            expandIconPosition="right"
            expandIcon={({ isActive }) => <DownOutlined style={{ fontSize: 12, fontWeight: 'bold' }} rotate={isActive ? 180 : 0} />}
            items={[
              {
                key: '1',
                label: t('深度思考'),
                children: <div className={styles['text-box']}><MarkdownR>{content.thinking}</MarkdownR></div>,
              },
            ]}
          />}

          <div className={styles['text']}>
            <MarkdownR>{content.text}</MarkdownR>
          </div>
        </>
      }
    </div>
  </div>

}