import { Button, Col, DatePicker, Form, Input, Row, Select, Rate } from 'antd';
import styles from './index.module.less';
import React, { useEffect, useState } from 'react';
import useTranslation from 'utils/useTranslation';
const { TextArea } = Input;
type baseInputType = {
  type: 'input' | 'date' | 'rate' | 'textArea';
  placeholder?: string;
};

type basedateType = {
  type: 'date';
  formStartName: string;
  formEndName: string;
  placeholder?: string;
  format: string;
};

type baseSelectType = {
  type: 'select';
  placeholder?: string;
  showSearch?: boolean
  onSearch?: (e?: any) => void
  optionFilterProp?: string
  options: { label: string; value: string }[];
  fetchOptions?: (formValues: any, serachKeys?: any) => Promise<{ label: string; value: string }[]>;
  linkField?: string;
};

type baseRateType = {
  type: 'rate';
  allowHalf?: boolean;
  count?: number;
};

export type baseFormOption = Array<
  {
    formName: string;
    lable: string | React.ReactNode;
    rules?: any;
    shouldDisplay?: (formValues: any) => boolean;
  } & (baseInputType | baseSelectType | basedateType | baseRateType)
>;

type baseFormProps = {
  option: baseFormOption;
  num?: number;
  submit?: (val: any) => void;
  customButton?: () => JSX.Element;
};

const BaseForm = (props: baseFormProps) => {
  const { option, submit, num = 4, customButton } = props;
  const { t } = useTranslation();
  const [dynamicOptions, setDynamicOptions] = useState<{ [key: string]: { label: string; value: string }[] }>({});
  const [form] = Form.useForm();
  const [visibleFields, setVisibleFields] = useState<{ [key: string]: boolean }>({});

  const Assembly: any = {
    input: Input,
    select: Select,
    date: DatePicker,
    rate: Rate,
    textArea: TextArea,
  };

  useEffect(() => {
    const formValues = form.getFieldsValue(); // 获取当前所有表单的值
    option.forEach((item) => {
      if (item.type === 'select' && item.fetchOptions) {
        item.fetchOptions(formValues).then((options) => {
          setDynamicOptions((prev) => ({ ...prev, [item.formName]: options }));
        });
      }
    });
  }, [option, form]);

  const updateVisibleFields = (allValues: any) => {
    const newVisibleFields: { [key: string]: boolean } = {};
    option.forEach((item) => {
      newVisibleFields[item.formName] = item.shouldDisplay ? item.shouldDisplay(allValues) : true;
    });
    setVisibleFields(newVisibleFields);
  };

  useEffect(() => {
    const initialValues = form.getFieldsValue();
    updateVisibleFields(initialValues); // 初次渲染时评估 shouldDisplay
  }, [option]);

  const onValuesChange = (changedValues: any, allValues: any) => {
    option.forEach((item) => {
      if (item.type === 'select' && (item as baseSelectType).linkField && changedValues[(item as any).linkField]) {
        const selectItem = item as any;
        if (selectItem.fetchOptions) {
          selectItem.fetchOptions(allValues).then((options) => {
            setDynamicOptions((prev) => ({ ...prev, [selectItem.formName]: options }));
          });
        }
      }
    });
    updateVisibleFields(allValues); // 每次值变化时重新计算是否显示字段
  };

  return (
    <div className={styles['root']}>
      <Form form={form} onValuesChange={onValuesChange} onFinish={submit}>
        <Row gutter={43}>
          {option.map((item, i) => {
            const ZDY = Assembly[item.type];
            if (!visibleFields[item.formName]) {
              return null;
            }
            return (
              <Col span={24 / num} key={i}>
                {item.type === 'date' ? (
                  <DatePickerItem data={item} form={form} />
                ) : (
                  <Form.Item name={item.formName} label={item.lable} rules={item.rules}>
                    {item.type === 'select' ? (
                      <ZDY
                        {...item}
                        onSearch={async (e?: any) => {
                          if (item?.showSearch && item?.fetchOptions) {
                            const data = await item.fetchOptions('', e)
                            setDynamicOptions((prev) => ({ ...prev, [item.formName]: data }));
                          }
                        }}
                        options={dynamicOptions[item.formName] || item.options}
                        allowClear={true}
                      />
                    ) : (
                      <ZDY {...item} allowClear={true} />
                    )}
                  </Form.Item>
                )}
              </Col>
            );
          })}
          {!customButton ? (
            <Button type="primary" htmlType="submit" style={{ marginLeft: 'auto' }}>
              {t('查询')}
            </Button>
          ) : (
            customButton()
          )}
        </Row>
      </Form>
    </div>
  );
};

export default BaseForm;

const DatePickerItem = (props: { data: any, form: any }) => {
  const { data, form } = props;

  const formatDate = (date) => {
    if (!date) return null;
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  };

  const handleDateChange = (dates) => {
    const [start, end] = dates || [];

    form.setFieldsValue({
      [data.formStartName]: start ? formatDate(new Date(start)) : null,
      [data.formEndName]: end ? formatDate(new Date(end)) : null,
    });
  };

  return (
    <>
      <Form.Item style={{ display: 'none' }} label={data.formStartName} name={data.formStartName}>
        <Input />
      </Form.Item>
      <Form.Item style={{ display: 'none' }} label={data.formEndName} name={data.formEndName}>
        <Input />
      </Form.Item>
      <Form.Item label={data.lable}>
        <DatePicker.RangePicker format="YYYY-MM-DD" onChange={handleDateChange} />
      </Form.Item>
    </>
  );
};
