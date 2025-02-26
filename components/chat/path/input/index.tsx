import React from 'react';
import { ArrowUpOutlined } from '@ant-design/icons';
import styles from './index.module.less';
import { Button, Input } from 'antd';
import { chatsAtom, saveChatMessage } from 'store/chat/chat';
import { useAtom, useSetAtom } from 'jotai';
import { historicalRecordsStora } from 'store/menu/menuStore';
import { upgradeShowAtom } from 'store/upgrade/upgrade';

const { TextArea } = Input;

export const InputSubmit = () => {
  const [value, setValue] = React.useState('');
  const chatss = useAtom(chatsAtom)
  const historicalRecordsAtom: any = useAtom(historicalRecordsStora)
  const setUpgradeShow = useSetAtom(upgradeShowAtom)


  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault(); // 阻止默认的换行行为
      if (!value || chatss[0].isloading) return
      handleSubmit(); // 调用提交逻辑
    }
    // 如果按下 Shift + Enter，TextArea 会正常换行
  };

  const handleSubmit = async () => {
    // 这里可以添加提交逻辑，例如获取输入内容并处理
    //往
    const QANum = chatss[0].message.filter((item) => item.role === 'user').length
    console.log(QANum)
    if (QANum >= Number(process.env.NEXT_PUBLIC_NO_VIP_QANUM)) {
      setUpgradeShow(true)
      return
    }
    setValue(''); // 清空输入框

    await saveChatMessage({
      role: 'user',
      content: value,
    },
      chatss,
      historicalRecordsAtom,
      (chatss[0].message.length))
  };

  return (
    <div className={styles['root']}>
      <div className={styles['input-box']}>
        <div className={styles['up']}>
          <TextArea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className={styles['TextArea']}
            placeholder="给他发消息"
            autoSize={{ minRows: 3, maxRows: 10 }}
            onKeyDown={handleKeyDown} // 监听键盘事件
          />
        </div>
        <div className={styles['down']}>
          <Button disabled={!value || chatss[0].isloading} type="primary" shape="circle" onClick={handleSubmit}>
            <ArrowUpOutlined style={{ fontSize: 18 }} />
          </Button>
        </div>
      </div>
      <div className={styles['help']}>内容由 AI 生成，请仔细甄别</div>
    </div>
  );
};