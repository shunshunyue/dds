import { useAtom } from "jotai";
import { useEffect } from "react";
import { userInfoAtom, userInfoType } from "store/user/user";
import { useRequest } from "utils/request";

export const GlobalC = () => {
  const [userInfo, setUserInfo] = useAtom(userInfoAtom)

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
    if (!userInfo?.id) {
      getUserInfo()

    }
  }, [])
  return <></>
}