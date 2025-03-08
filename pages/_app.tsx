import type { AppProps } from "next/app";
import "../style/normalize.css";
import '../style/global.css'; // 新增对 Tailwind CSS 全局样式的引入
import { IntlProvider } from "react-intl";
import { registeredMessages } from "utils/translation";
import '../public/antd.min.css';
import enUS from "antd/lib/locale/en_US";
import zhCN from "antd/lib/locale/zh_CN";
import itIT from "antd/lib/locale/it_IT";
import gaIE from "antd/lib/locale/ga_IE";
import frFR from "antd/lib/locale/fr_FR";
import esES from "antd/lib/locale/es_ES";
import deDE from "antd/lib/locale/de_DE";

import { Locale } from "antd/es/locale";
import { getLanguageFromCookies, useGetLanguage } from "common/api-lib";
import { NextPageContext } from "next";
import { useEffect } from "react";
import { App, ConfigProvider } from "antd";
import '../style/fonts/iconfont/iconfont.css'
import NextHeade from "components/web-header";
import { Provider } from 'jotai'
import localforage from "localforage";
import { GlobalC } from "components/global";
import { SessionProvider } from "next-auth/react";
import { LoginModel } from "components/loginModel";
import { store } from "store/login/login";

interface LocaleInfo {
  antd: Locale;
  reactIntl: string;
  urlSuffix: string;
}

const langToLocaleMap = {
  en: {
    antd: enUS,
    reactIntl: "en-US",
    urlSuffix: "-en",
  },
  'zh-CN': {
    antd: zhCN,
    reactIntl: "zh-CN",
    urlSuffix: "-cn",
  },
  it: {
    antd: itIT,
    reactIntl: "it-IT",
    urlSuffix: "-it",
  },
  ga: {
    antd: gaIE,
    reactIntl: "ga-IE",
    urlSuffix: "-ga",
  },
  fr: {
    antd: frFR,
    reactIntl: "fr-FR",
    urlSuffix: "-fr",
  },
  es: {
    antd: esES,
    reactIntl: "es-ES",
    urlSuffix: "-es",
  },
  de: {
    antd: deDE,
    reactIntl: "de-DE",
    urlSuffix: "-de",
  },
  'en-CA': {
    antd: enUS,
    reactIntl: "en-CA",
    urlSuffix: "-en-CA",
  },
  'en-AU': {
    antd: enUS,
    reactIntl: "en-AU",
    urlSuffix: "-en-AU",
  },
};

function langToLocale(lang: string): LocaleInfo {
  return (
    langToLocaleMap[lang] ?? langToLocaleMap["cn"] ?? langToLocaleMap["en"]
  );
}

export const getServerSideProps = async (context: NextPageContext) => {
  const lang = getLanguageFromCookies(context);

  console.log("wwwww====", lang)
  return {
    props: {
      lang,
    },
  };
};

function MyApp({ Component, pageProps }: AppProps) {

  const lang = useGetLanguage(pageProps);
  const locale = langToLocale(lang);
  const messages = registeredMessages[lang];
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localforage.config({
        driver: [localforage.INDEXEDDB, localforage.LOCALSTORAGE, localforage.WEBSQL],
        name: 'DS',
        version: 1.0,
        storeName: 'deepseekC', // 应用程序的存储名称
      });
    }
  }, []);
  return (
    <>
      <NextHeade />
      <ConfigProvider locale={locale?.antd} theme={{
        token: {
          colorPrimary: '#4d6bfe',
          fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Noto Sans, Ubuntu, Cantarell, Helvetica Neue, Oxygen, Open Sans, sans-serif'
        },
      }}>
        <IntlProvider locale={locale?.reactIntl} messages={messages}>
          <SessionProvider>
            <Provider store={store}>
              <App>
                <LoginModel />
                <GlobalC />
                <Component {...pageProps} />
              </App>
            </Provider>
          </SessionProvider>

        </IntlProvider>
      </ConfigProvider>
    </>
  );
}

export default MyApp;