import React, { useState } from 'react';
import styles from './index.module.less';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Form, Input, message } from 'antd';
import { useRequest } from 'utils/request';
import Cookie from 'js-cookie';
import useTranslation from 'utils/useTranslation';
import { getUserDeviceType } from 'utils/getUaType';

const Register: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const { t } = useTranslation();

  const onFinish = async (values: any) => {
    const _values = JSON.parse(JSON.stringify(values || {}))
    const _res = await fetch("api/getClienIP")
    const clan = await _res.json()
    const ua = getUserDeviceType()
    _values.ip = clan.ip
    _values.ua = ua
    setLoading(true);
    const res = await useRequest<{
      token: string;
    }>('/user/register', {
      method: 'POST',
      data: _values,
    }, true);
    if (res.message !== 'User registered successfully!') {
      setLoading(false);
      return message.error(`${t("注册失败")}:${res.message}`);
    }
    message.success(t('注册成功'));
    localStorage.setItem("token", res.data.token);
    Cookie.set("token", res.data.token, { sameSite: 'None', Secure: true });
    if (!!window?.ReactNativeWebView) {
      window.ReactNativeWebView.postMessage(JSON.stringify({
        type: "login",
        val: res.data.token
      }))
      return
    }
    window.location.href = "/googleLogin"


  };

  return (
    <div className={styles['root']} >
      <div className={styles['title']}>{t("注册")}</div>
      <div className={styles['login-box']}>
        <Form
          name="login"
          initialValues={{ remember: true }}
          style={{ maxWidth: 360 }}
          onFinish={onFinish}
        >
          <Form.Item
            name="email"
            rules={[
              { required: true, message: t('请输入您的邮箱') },
              { message: t('请输入正确的邮箱'), type: "email" },
            ]}
          >
            <Input prefix={<UserOutlined />} placeholder={t("请输入您的邮箱")} />
          </Form.Item>
          {/* <Form.Item
            name="mobile"
            rules={[
              { required: true, message: '请输入您的手机号' },
              {
                pattern: /^1[3-9]\d{8}$/,
                message: '请输入有效的手机号',
              },
            ]}
          >
            <Input prefix={<PhoneOutlined />} placeholder="请输入您的手机号" />
          </Form.Item> */}
          <Form.Item
            name="password"
            rules={[{ required: true, message: t('请输出您的密码') }]}
          >
            <Input prefix={<LockOutlined />} type="password" placeholder={t("请输出您的密码")} />
          </Form.Item>

          <Form.Item>
            <Button loading={loading} block type="primary" htmlType="submit">
              {t("注册")}
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default Register;