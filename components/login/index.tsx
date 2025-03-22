import React, { useState } from 'react';
import styles from './index.module.less';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Form, Input, message } from 'antd';
import { useRequest } from 'utils/request';
import Cookie from 'js-cookie';
import { useRouter } from 'next/router';
import useTranslation from 'utils/useTranslation';
declare global {
  interface Window {
    ReactNativeWebView: any;
  }
}
const Login: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();
  const { t } = useTranslation();

  const onFinish = async (values: any) => {
    try {
      setLoading(true);
      const res = await useRequest<{
        token: string;
      }>('/user/login', {
        method: 'POST',
        data: values,
      }, true);
      if (res.message !== 'Login successful!') {
        setLoading(false);
        return message.error(`${t("登录失败")}:${res.message}`);
      }
      localStorage.setItem("token", res.data.token);

      Cookie.set("token", res.data.token, { sameSite: 'None', Secure: true });
      if (!!window?.ReactNativeWebView) {
        window.ReactNativeWebView.postMessage(JSON.stringify({
          type: "login",
          val: res.data.token
        }))
        return
      }
      router.reload();
    } catch (err) {
      console.log("err=========", err);
    }
  };

  return (
    <div className={styles['root']} >
      <div className={styles['title']}>{t("登录")}</div>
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
              { message: t('请输入正确的邮箱'), type: "email" }
            ]}
          >
            <Input prefix={<UserOutlined />} placeholder={t("请输入您的邮箱")} />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: t('请输出您的密码') }]}
          >
            <Input prefix={<LockOutlined />} type="password" placeholder={t("请输出您的密码")} />
          </Form.Item>

          <Form.Item>
            <Button loading={loading} block type="primary" htmlType="submit">
              {t("登录")}
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default Login;