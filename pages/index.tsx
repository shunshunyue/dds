import { Chat } from 'components/chat';
import { Historical } from 'components/historical';
import { useSetAtom } from 'jotai';
import React, { useEffect } from 'react';
import { userInfoAtom, userInfoType } from 'store/user/user';
import { useRequest } from 'utils/request';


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
    <div className='flex h-[100vh] w-[100vw]'>
      <Historical />
      <Chat />
    </div>
  );
};

export default HomePage;
