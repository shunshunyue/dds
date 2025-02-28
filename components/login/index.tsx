import React, { useState } from 'react';
import styles from './index.module.less';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Form, Input, message } from 'antd';
import { useRequest } from 'utils/request';
import Cookie from 'js-cookie'
import { useRouter } from 'next/router';

const Login: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(false)
  const router = useRouter()

  const onFinish = async (values: any) => {
    try {
      setLoading(true)
      const res = await useRequest<{
        token: string
      }>('/user/login', {
        method: 'POST',
        data: values,
      }, true)
      if (res.message !== 'Login successful!') {
        setLoading(false)
        return message.error(`登录失败:${res.message}`)

      }
      localStorage.setItem("token", res.data.token)
      Cookie.set("token", res.data.token, { sameSite: 'None', Secure: true })
      router.reload()
    } catch (err) {
      console.log("err=========", err)
    }
  };


  return (
    <div className={styles['root']} >
      <div className={styles['title']}>登录</div>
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
              { required: true, message: '请输入您的邮箱' },
              { message: '请输入正确的邮箱', type: "email" }
            ]}
          >
            <Input prefix={<UserOutlined />} placeholder="请输入您的邮箱" />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输出您的密码' }]}
          >
            <Input prefix={<LockOutlined />} type="password" placeholder="请输出您的密码" />
          </Form.Item>

          <Form.Item>
            <Button loading={loading} block type="primary" htmlType="submit">
              登录
            </Button>
          </Form.Item>
        </Form>

      </div>
    </div>
  );
};

export default Login;