import { Spin } from "antd";
import { useAtom } from "jotai";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { userInfoAtom, userInfoType } from "store/user/user";
import { useRequest } from "utils/request";
import Cookie from 'js-cookie';

const AppLoad = () => {
  const router = useRouter();
  const [_, setUserInfo] = useAtom(userInfoAtom)

  const token = router.query.token
  useEffect(() => {
    if (!!token) {
      localStorage.setItem("token", token as string);
      Cookie.set("token", token, { sameSite: 'None', Secure: true });
      useRequest<userInfoType>('/user/info', {
        method: "GET",
        data: {
          token: token
        }
      }, true).then((userInfo) => {
        if (userInfo.data?.id) {
          setUserInfo(userInfo.data)
          router.replace("/chat")

        }
      })


    } else {
      router.replace("/chat")

    }

  }, [token])

  return <>
    <Spin></Spin>
  </>

}
export default AppLoad;