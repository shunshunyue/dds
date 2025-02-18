import Cookies from "js-cookie";


export const useIsLogin = () => {
  return (!!Cookies.get("bn_token") || !!Cookies.get("sbt_token"))
};