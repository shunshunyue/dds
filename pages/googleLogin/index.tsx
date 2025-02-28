import { Spin } from "antd";
import { useSession } from "next-auth/react";
import Cookie from 'js-cookie'
import { useRouter } from "next/router";
import { useRequest } from "utils/request";
import { userInfoAtom, userInfoType } from "store/user/user";
import { useSetAtom } from "jotai";

export default function SomePage() {
  const { data: sessionData }: any = useSession();
  const router = useRouter()
  const setUserInfo = useSetAtom(userInfoAtom)

  if (!!sessionData && !!sessionData.token) {
    localStorage.setItem("token", sessionData.token)
    Cookie.set("token", sessionData.token, { sameSite: 'None', Secure: true })
    useRequest<userInfoType>('/user/info', {
      method: "GET",
      data: {
        token: sessionData.token
      }
    }, true).then((userInfo) => {
      if (userInfo.data?.id) {
        setUserInfo(userInfo.data)
      }
      router.replace("/")

    })

  }
  return <div className="flex justify-center items-center h-screen">

    <Spin size="large" />
  </div>
}