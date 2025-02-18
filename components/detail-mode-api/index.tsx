import React from 'react';
import { Descriptions, Button } from 'antd';
import { HookAPI } from 'antd/es/modal/useModal';
import { FormattedMessage } from 'react-intl';

type descriptionItem = {
  label: string,
  content: any,
  span?: number, // 每个item占用多少列，默认为1
}

type modeConfig = {
  type: 'info' | 'success' | 'error' | 'warning' | 'confirm',
  descriptions: { title?: string, items: descriptionItem[] }[], // 允许多个 Descriptions
  column?: number, // 每行显示多少列
  title: string,
  onCancel?: () => void,
  modal: HookAPI,
  width?: number,
  noFooter?: boolean
}

export const openDetailMode = (config: modeConfig) => {
  return config.modal[config.type]({
    title: config.title,
    icon: null,
    width: config?.width || 1000,
    closable: true,
    content: (
      <>
        {config.descriptions.map((desc, index) => (
          <Descriptions
            style={{ marginBottom: "10px" }}
            key={index}
            bordered
            title={desc.title}
            column={config.column || 3} // 默认每行3列，用户可配置
          >
            {desc.items.map((item, idx) => (
              <Descriptions.Item
                key={idx}
                label={item.label}
                span={item.span || 1} // 每项的跨度，默认1列
              >
                {item.content}
              </Descriptions.Item>
            ))}
          </Descriptions>
        ))}
      </>
    ),
    onCancel: config.onCancel,
    footer: (
      <div className='flex  justify-end  gap-[10px]'>
        {!!config.noFooter ? <></> :
          <>
            <Button onClick={config.onCancel}>
              <FormattedMessage id="cancel" />
            </Button>
            <Button type="primary" onClick={config.onCancel}>
              <FormattedMessage id="ok" />
            </Button>
          </>
        }

      </div>
    )
  });
};
