import {  message, Modal } from "antd";
import { SfModal } from "./SfModal";
import { useAtom } from "jotai";
import { useEffect, useState } from "react";
import { userInfoAtom, userInfoType } from "store/user/user";
import { useRequest } from "utils/request";
import { upgradeShowAtom } from "store/upgrade/upgrade";
import { user_token } from "utils/getb-token";
import { isInIframe } from "utils/ifInifarme";
import useTranslation from 'utils/useTranslation'; // 引入翻译功能
import { useRouter } from "next/router";
declare const Stripe: any; // 全局声明 Stripe

export const GlobalC = () => {
  const [userInfo, setUserInfo] = useAtom(userInfoAtom)
  const [upgradeShow, setUpgradeShow] = useAtom(upgradeShowAtom)
  const [loading, setLoading] = useState(false)
  const [loading1, setLoading1] = useState(false)
  const { t } = useTranslation(); // 使用翻译功能
  const router = useRouter()
  const source = router.query.source
  const getUserInfo = async () => {
    const userInfo = await useRequest<userInfoType>('/user/info', {
      method: "GET",
      data: {
        token: user_token()
      }
    }, true);
    if (userInfo.data?.id) {
      setUserInfo(userInfo.data)
    }
  }
  useEffect(() => {
    if (!userInfo?.id && !!user_token()) {
      getUserInfo()
    }
  }, [])

  const upgrade = async () => {
    if (isInIframe()) {
      message.warning(t("请在打开的新标签页购买后重新打开插件"))
      window.parent.postMessage({ action: "open-new-tab", url: "https://chat.deepseeskai.com?trigger=ext_chrome_btm_upgrd" }, "*");
    } else {
      setLoading(true)
      const stripe = Stripe(process.env.NEXT_PUBLIC_PAY_PUBLIC_KEY); // 你的 Stripe 公钥
      const session = await useRequest<any>('/create-checkout-session', {
        method: "POST",
        data: {
          token: user_token(),
          source: source,
          amount: process.env.NEXT_PUBLIC_PAY_AMOUAT
        }
      }, true) as any;
      stripe.redirectToCheckout({ sessionId: session.id });
    }
  }
  const handlePay = async () => {
    if (isInIframe()) {
      message.warning(t("请在打开的新标签页购买后重新打开插件"))
      window.parent.postMessage({ action: "open-new-tab", url: "https://chat.deepseeskai.com?trigger=ext_chrome_btm_upgrd" }, "*");
    } else {
      setLoading1(true)
      const session = await useRequest<any>('/paypal/orders', {
        method: "POST",
        data: {
          token: user_token(),
          source: source,
          amount: process.env.NEXT_PUBLIC_PAY_AMOUAT
        }
      }, true) as any;
      window.location.href = session.url
      setLoading1(false)

    }

  }
  return <>
    <Modal open={upgradeShow} width={460} closeIcon={false} onCancel={() => {
      setUpgradeShow(false)
    }} footer={false}>
      <SfModal onStripePayment={upgrade} onPayPalPayment={handlePay} loading={loading} loading1={loading1} />
    </Modal>

  </>
}



