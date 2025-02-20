import { Chat } from 'components/chat';
import { Historical } from 'components/historical';
import { useSetAtom } from 'jotai';
import { NextPageContext } from 'next';
import React, { useEffect } from 'react';
import { userInfoAtom, userInfoType } from 'store/user/user';
import { useRequest } from 'utils/request';
import { parseCookies } from 'utils/tool';

export const getServerSideProps = async (ctx: NextPageContext) => {
  const userInfo = await useRequest('/user/info', {
    ctx,
    method: "GET",
    data: {
      token: parseCookies(ctx?.req?.headers?.cookie || '')?.token
    }
  }, true);
  return {
    props: {
      userInfo: userInfo.data || {},
    },
  };
};
const HomePage = (props: {
  userInfo: userInfoType
}) => {
  const setUserInfo = useSetAtom(userInfoAtom)
  useEffect(() => {
    if (props.userInfo?.id) {
      setUserInfo(props.userInfo)
    }
  }, [props.userInfo])


  return (
    <div className='flex h-[100vh] w-[100vw]'>
      <Historical />
      <Chat />
    </div>
  );
};

export default HomePage;
