import { Button } from "antd"
import { HookAPI } from "antd/es/modal/useModal"
import BaseForm, { baseFormOption } from "components/base-form"
import { FormattedMessage } from "react-intl"

type modeConfig = {
  type: 'info' | 'success' | 'error' | 'warning' | 'confirm',
  formConfig: baseFormOption,
  title: string
  onCancel?: () => void
  onOk?: (val: any) => void,
  modal: HookAPI
}

/**
 * 二次封装Mode，使用案例如下
  const { modal } = App.useApp()
 *  openMode({
  modal
  ....
  })

 */

export const openMode = (confing: modeConfig) => {

  return confing.modal[confing.type]({
    title: confing.title,
    icon: <></>,
    content: <BaseForm customButton={() => {
      return <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end", width: "100%", paddingRight: '20px' }}>
        <Button onClick={confing.onCancel}><FormattedMessage id="取消" /></Button>
        <Button type="primary" htmlType="submit" ><FormattedMessage
          id="ok"
        /></Button>
      </div>
    }} submit={confing.onOk} option={confing.formConfig} num={1} />,
    onCancel: confing.onCancel,
    footer: false
  })

}