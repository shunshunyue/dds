import { NextRouter } from "next/router";
import Cookie from 'js-cookie'
import { NextPageContext } from "next";

const langs = ["en", "zh-CN", "it", "ga", "fr", "es", "de", "en-US", "en-CA", "en-AU"];

// 中英文切换
export const useSetLanguage = (router: NextRouter) => {
  const currentLang = Cookie.get("sbt-lang") || 'cn';
  currentLang == 'cn' ? Cookie.set("sbt-lang", 'en', { expires: 7, path: '/' }) : Cookie.set("sbt-lang", 'cn', { expires: 7, path: '/' });
  router.reload()
};

// 获取当前中英文
export const useGetLanguage = (pageProps: any): "en" | "cn" => {
  const lang = pageProps.lang
  if (langs.includes(lang)) {
    return lang
  } else {
    return "en";
  }
};
// 服务端
export function getLanguageFromCookies(ctx: NextPageContext): string {
  const lang = ctx.req?.headers["accept-language"]?.split(",")[0];
  return lang || "en";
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