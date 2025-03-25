import { Button, message, Modal } from "antd";
import { useAtom } from "jotai";
import { useEffect, useState } from "react";
import { userInfoAtom, userInfoType } from "store/user/user";
import { useRequest } from "utils/request";
import styles from './index.module.less'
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
    <Modal title={t("升级套餐")} open={upgradeShow} onCancel={() => {
      setUpgradeShow(false)
    }} footer={false}>
      <div className={styles.modal}>
        <div className={styles['exclusive-tag']}>{t("独家年度优惠")}</div>
        <h1 className={styles.title}>{t("高级计划")}</h1>
        <div className={styles['price-container']}>
          <span className={styles.price}>${process.env.NEXT_PUBLIC_PAY_AMOUAT}</span>
          <span className={styles.period}>{t("/年")}</span>
          <div className={styles['original-price']}>{t("$99.99/年")}</div>
        </div>
        <p className={styles.description}>{t("解锁高级功能，提升您的体验")}</p>
        <ul className={styles.features}>
          <li className={styles.feature}>{t("访问未来的 DeepSeek 模型")}</li>
          <li className={styles.feature}>{t("无限制使用")}</li>
          <li className={styles.feature}>{t("更稳定")}</li>
        </ul>
        <div className="gap-[10px]">
          <Button loading={loading1} onClick={handlePay} className={styles.button} type="primary">{"PayPal"}</Button>
          <Button loading={loading} onClick={upgrade} className={styles.button} type="primary">{"Stripe - Credit Card/Apple Pay/Google Pay/Link"}</Button>
        </div>
      </div>
    </Modal>

  </>
}



