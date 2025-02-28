import React, { useState } from 'react';
import styles from './index.module.less';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Form, Input, message } from 'antd';
import Link from 'next/link';
import { useRequest } from 'utils/request';
import { useRouter } from 'next/router';
import Cookie from 'js-cookie'
import { userInfoAtom, userInfoType } from 'store/user/user';
import { useSetAtom } from 'jotai';

const App: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(false)
  const setUserInfo = useSetAtom(userInfoAtom)

  const router = useRouter()

  const onFinish = async (values: any) => {
    setLoading(true)
    const res = await useRequest<{
      token: string
    }>('/user/register', {
      method: 'POST',
      data: values,
    }, true)
    if (res.message !== 'User registered successfully!') {
      setLoading(false)
      return message.error(`注册失败:${res.message}`)
    }
    message.success('注册成功')
    localStorage.setItem("token", res.data.token)
    Cookie.set("token", res.data.token, { sameSite: 'None', Secure: true })
    const userInfo = await useRequest<userInfoType>('/user/info', {
      method: "GET",
      data: {
        token: res.data.token
      }
    }, true);
    if (userInfo.data?.id) {
      setUserInfo(userInfo.data)
    }
    router.replace("/")
  };

  return (
    <div className={styles['root']} >
      <div className={styles['title']}>注册</div>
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
              { message: '请输入正确的邮箱', type: "email" },
            ]}
          >
            <Input prefix={<UserOutlined />} placeholder="请输入您的邮箱" />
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
            rules={[{ required: true, message: '请输出您的密码' }]}
          >
            <Input prefix={<LockOutlined />} type="password" placeholder="请输出您的密码" />
          </Form.Item>

          <Form.Item>
            <Button loading={loading} block type="primary" htmlType="submit">
              注册
            </Button>
          </Form.Item>
        </Form>
        <div className={styles['to-register']}>已有账号去，<Link className={styles['link']} href={'/login'}>登录</Link> </div>
      </div>
    </div>
  );
};

export default App;