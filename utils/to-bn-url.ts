import { buildURLWithParams, } from "./request";
import Cookie from 'js-cookie'

export const toBnUrl = (opt: {
  url: string,
  option?: any,
  isMobile?: boolean
}): string => {
  const currentLang = Cookie.get("sbt-lang") || 'cn';
  const { url, option = {}, isMobile = false } = opt
  option['token'] = localStorage.getItem("bn_token")
  option['Platform'] = isMobile ? 2 : 1
  option['pglang'] = currentLang == 'cn' ? 1 : 2
  // TODO 跨域问题 以后修改现直接跳转
  // let pach = `/page-integration`
  // const qurey = buildURLWithParams(`/api/${url}`, option)
  const u = `${process.env.NEXT_PUBLIC_BN_NEXT_SERVER_SITE}/${url}` || ''
  return buildURLWithParams(u, option)
}