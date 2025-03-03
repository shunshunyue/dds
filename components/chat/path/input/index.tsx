import React from 'react';
import Icon, { ArrowUpOutlined, LoadingOutlined } from '@ant-design/icons';
import styles from './index.module.less';
import { Button, Input, Spin, Tooltip } from 'antd';
import { Chatcontroller, chatsAtom, saveChatMessage } from 'store/chat/chat';
import { useAtom, useSetAtom } from 'jotai';
import { historicalRecordsStora } from 'store/menu/menuStore';
import { upgradeShowAtom } from 'store/upgrade/upgrade';
import useTranslation from 'utils/useTranslation';
import { CustomIconComponentProps } from '@ant-design/icons/lib/components/Icon';

const { TextArea } = Input;

export const InputSubmit = () => {
  const [value, setValue] = React.useState('');
  const chatss = useAtom(chatsAtom)
  const historicalRecordsAtom: any = useAtom(historicalRecordsStora)
  const setUpgradeShow = useSetAtom(upgradeShowAtom)

  const { t } = useTranslation()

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

    setValue(''); // 清空输入框

    await saveChatMessage({
      role: 'user',
      content: value,
    },
      chatss,
      historicalRecordsAtom,
      (chatss[0].message.length),
      setUpgradeShow
    )
  };
  const stop = () => {
    Chatcontroller.abort()
    setTimeout(() => {
      chatss[1]((pre) => {
        return {
          ...pre,
          isloading: false,
        }
      })
    }, 0)
  }
  const PandaSvg = () => {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" ><path d="M2.656 17.344c-1.016-1.015-1.15-2.75-.313-4.925.325-.825.73-1.617 1.205-2.365L3.582 10l-.033-.054c-.5-.799-.91-1.596-1.206-2.365-.836-2.175-.703-3.91.313-4.926.56-.56 1.364-.86 2.335-.86 1.425 0 3.168.636 4.957 1.756l.053.034.053-.034c1.79-1.12 3.532-1.757 4.957-1.757.972 0 1.776.3 2.335.86 1.014 1.015 1.148 2.752.312 4.926a13.892 13.892 0 0 1-1.206 2.365l-.034.054.034.053c.5.8.91 1.596 1.205 2.365.837 2.175.704 3.911-.311 4.926-.56.56-1.364.861-2.335.861-1.425 0-3.168-.637-4.957-1.757L10 16.415l-.053.033c-1.79 1.12-3.532 1.757-4.957 1.757-.972 0-1.776-.3-2.335-.86zm13.631-4.399c-.187-.488-.429-.988-.71-1.492l-.075-.132-.092.12a22.075 22.075 0 0 1-3.968 3.968l-.12.093.132.074c1.308.734 2.559 1.162 3.556 1.162.563 0 1.006-.138 1.298-.43.3-.3.436-.774.428-1.346-.008-.575-.159-1.264-.449-2.017zm-6.345 1.65l.058.042.058-.042a19.881 19.881 0 0 0 4.551-4.537l.043-.058-.043-.058a20.123 20.123 0 0 0-2.093-2.458 19.732 19.732 0 0 0-2.458-2.08L10 5.364l-.058.042A19.883 19.883 0 0 0 5.39 9.942L5.348 10l.042.059c.631.874 1.332 1.695 2.094 2.457a19.74 19.74 0 0 0 2.458 2.08zm6.366-10.902c-.293-.293-.736-.431-1.298-.431-.998 0-2.248.429-3.556 1.163l-.132.074.12.092a21.938 21.938 0 0 1 3.968 3.968l.092.12.074-.132c.282-.504.524-1.004.711-1.492.29-.753.442-1.442.45-2.017.007-.572-.129-1.045-.429-1.345zM3.712 7.055c.202.514.44 1.013.712 1.493l.074.13.092-.119a21.94 21.94 0 0 1 3.968-3.968l.12-.092-.132-.074C7.238 3.69 5.987 3.262 4.99 3.262c-.563 0-1.006.138-1.298.43-.3.301-.436.774-.428 1.346.007.575.159 1.264.448 2.017zm0 5.89c-.29.753-.44 1.442-.448 2.017-.008.572.127 1.045.428 1.345.293.293.736.431 1.298.431.997 0 2.247-.428 3.556-1.162l.131-.074-.12-.093a21.94 21.94 0 0 1-3.967-3.968l-.093-.12-.074.132a11.712 11.712 0 0 0-.71 1.492z" fill="currentColor" stroke="currentColor" stroke-width=".1"></path><path d="M10.706 11.704A1.843 1.843 0 0 1 8.155 10a1.845 1.845 0 1 1 2.551 1.704z" fill="currentColor" stroke="currentColor" stroke-width=".2"></path></svg>
    )
  }
  const SkIcon = (props: Partial<CustomIconComponentProps>) => {
    return <Icon component={PandaSvg} {...props} />
  }
  const openDeepThinking = () => {
    chatss[1]((pre) => {
      return {
        ...pre,
        has_deep_think: pre.has_deep_think === '1' ? '0' : '1'
      }
    })
  }

  return (
    <div className={styles['root']}>
      <div className={styles['input-box']}>
        <div className={styles['up']}>
          <TextArea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className={styles['TextArea']}
            placeholder={t("给他发消息")}
            autoSize={{ minRows: 3, maxRows: 10 }}
            onKeyDown={handleKeyDown} // 监听键盘事件
          />
        </div>
        <div className={styles['down']}>
          <div className={styles['left']}>
            <Button type={chatss[0].has_deep_think == '1' ? "primary" : "default"} onClick={openDeepThinking} style={{
              borderRadius: 16,
              color: chatss[0].has_deep_think == '1' ? "#4D6BFE" : "#4c4c4c",
              backgroundColor: chatss[0].has_deep_think == '1' ? "#DBEAFE" : "#fff"
            }} icon={<SkIcon style={{ fontSize: 19 }} ></SkIcon>}>{t('深度思考')}</Button>
          </div>
          <div className={styles['right']}>
            {!chatss[0].isloading && <Button disabled={!value || chatss[0].isloading} type="primary" shape="circle" onClick={handleSubmit}>
              <ArrowUpOutlined style={{ fontSize: 18 }} />
            </Button>}
            {!!chatss[0].isloading && <Tooltip title={t("停止")}> <div onClick={stop} className={styles['retract-icon']}><Spin size="large" indicator={<LoadingOutlined spin />} /></div></Tooltip>}
          </div>

        </div>
      </div>
      <div className={styles['help']}></div>
    </div>
  );
};