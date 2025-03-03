import { NextRouter } from "next/router";
import Cookie from 'js-cookie'
import { NextPageContext } from "next";

// 中英文切换
export const useSetLanguage = (router: NextRouter) => {
  const currentLang = Cookie.get("sbt-lang") || 'cn';
  currentLang == 'cn' ? Cookie.set("sbt-lang", 'en', { expires: 7, path: '/' }) : Cookie.set("sbt-lang", 'cn', { expires: 7, path: '/' });
  router.reload()
};

// 获取当前中英文
export const useGetLanguage = (): "en" | "cn" => {
  const lang = Cookie.get("sbt-lang")
  // 验证 lang 是否为 'en' 或 'cn'，否则默认返回 'cn'
  if (lang === "en" || lang === "cn") {
    return lang;
  }
  if (navigator.language === 'zh-CN') {
    return 'cn'
  }
  return "en";
};
// 服务端
export function getLanguageFromCookies(ctx: NextPageContext): "en" | "cn" {
  const cookies = Cookie.parse(ctx.req?.headers.cookie || '');
  return cookies.lang === 'en' || cookies.lang === 'cn' ? cookies.lang : 'cn';
}

// 判断是否移动端
export const IsMobile = () => {
  if (!isBrowser()) {
    return false;
  }
  const ua = navigator.userAgent.toLowerCase();
  return (
    /iphone/i.test(ua) ||
    /ipad/i.test(ua) ||
    /android/i.test(ua) ||
    document.body.clientWidth < 768 ||
    window.innerWidth < 768
  );
};

// 校验浏览器类型
export function isBrowser() {
  return (
    typeof window !== "undefined" &&
    typeof window.document !== "undefined" &&
    typeof window.document.createElement !== "undefined"
  );
}