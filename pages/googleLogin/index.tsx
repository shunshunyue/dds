import { Spin } from "antd";
import { useSession } from "next-auth/react";
import Cookie from 'js-cookie'
import { useRouter } from "next/router";

export default function SomePage() {
  const { data: sessionData }: any = useSession();
  const router = useRouter()

  console.log("google login success, session key: ", sessionData);
  if (!!sessionData && !!sessionData.token) {
    localStorage.setItem("token", sessionData.token)
    Cookie.set("token", sessionData.token, { sameSite: 'None', Secure: true })
    router.replace("/")
  }
  return <div className="flex justify-center items-center h-screen">

    <Spin size="large" />
  </div>
}