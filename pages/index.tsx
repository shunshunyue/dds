import { Chat } from 'components/chat';
import { Historical } from 'components/historical';
import { useSetAtom } from 'jotai';
import React, { useEffect } from 'react';
import { userInfoAtom, userInfoType } from 'store/user/user';
import { useRequest } from 'utils/request';
import styles from './index.module.less';
import { Header } from 'components/h2-header';


const HomePage = () => {
  const setUserInfo = useSetAtom(userInfoAtom)
  const getUserInfo = async () => {
    const userInfo = await useRequest<userInfoType>('/user/info', {
      method: "GET",
      data: {
        token: localStorage.getItem("token")
      }
    }, true);
    if (userInfo.data?.id) {
      setUserInfo(userInfo.data)
    }
  }
  useEffect(() => {
    getUserInfo()
  }, [])
  return (
    <div className={styles['root']}>
      <div className={styles['header']}>
        <Header />
      </div>
      <div className={styles['historical']}>
        <Historical />
      </div>
      <div className={styles['Chat']}>
        <Chat />
      </div>
    </div>
  );
};

export default HomePage;
