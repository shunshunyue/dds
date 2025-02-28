import { Button, message, Modal } from "antd";
import { useAtom } from "jotai";
import { useEffect, useState } from "react";
import { userInfoAtom, userInfoType } from "store/user/user";
import { useRequest } from "utils/request";
import styles from './index.module.less'
import { upgradeShowAtom } from "store/upgrade/upgrade";
import { user_token } from "utils/getb-token";
import { isInIframe } from "utils/ifInifarme";
declare const Stripe: any; // 全局声明 Stripe
export const GlobalC = () => {
  const [userInfo, setUserInfo] = useAtom(userInfoAtom)
  const [upgradeShow, setUpgradeShow] = useAtom(upgradeShowAtom)
  const [loading, setLoading] = useState(false)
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
    console.log("userInfo========", user_token())
    if (!userInfo?.id && !!user_token()) {
      getUserInfo()

    }
  }, [])

  const upgrade = async () => {
    if (isInIframe()) {
      message.warning("请在打开的新标签页购买后重新打开插件")
      window.parent.postMessage({ action: "open-new-tab", url: "" }, "*");
    } else {
      setLoading(true)
      const stripe = Stripe(process.env.NEXT_PUBLIC_PAY_PUBLIC_KEY); // 你的 Stripe 公钥
      const session = await useRequest<any>('/create-checkout-session', {
        method: "POST",
        data: {
          token: user_token(),
          amount: process.env.NEXT_PUBLIC_PAY_AMOUAT
        }
      }, true) as any;
      stripe.redirectToCheckout({ sessionId: session.id });
    }

  }



  return <>
    <Modal title="升级套餐" open={upgradeShow} onCancel={() => {
      setUpgradeShow(false)
    }} footer={false}>
      <div className="flex justify-center items-center">
        <div className={styles['item-root']}>
          <div>
            <div style={{ fontSize: 24, fontWeight: 600 }}>Plus</div>
          </div>
          <div className={styles['cost']}>
            <div>$</div>
            <div>{process.env.NEXT_PUBLIC_PAY_AMOUAT}</div>
            <div>/</div>
            <div>年</div>
          </div>
          <div className="flex justify-center items-center mt-[10px]">
            <Button loading={loading} onClick={upgrade} style={{ width: '70%', height: 40, backgroundColor: "rgb(16 163 127)" }} type="primary" >立即购买</Button>
          </div>
          <div className="mt-[10px]">
            <div className="flex flex-col flex-grow gap-2">
              <div className="relative"><div className="text-l flex justify-start gap-2"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="mt-0.5 h-4 w-4 shrink-0"><path fill-rule="evenodd" clip-rule="evenodd" d="M18.0633 5.67387C18.5196 5.98499 18.6374 6.60712 18.3262 7.06343L10.8262 18.0634C10.6585 18.3095 10.3898 18.4679 10.0934 18.4957C9.79688 18.5235 9.50345 18.4178 9.29289 18.2072L4.79289 13.7072C4.40237 13.3167 4.40237 12.6835 4.79289 12.293C5.18342 11.9025 5.81658 11.9025 6.20711 12.293L9.85368 15.9396L16.6738 5.93676C16.9849 5.48045 17.607 5.36275 18.0633 5.67387Z" fill="currentColor"></path>
              </svg>
                <span>更稳定</span>
              </div>
              </div><div className="relative"><div className="text-l flex justify-start gap-2"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="mt-0.5 h-4 w-4 shrink-0"><path fill-rule="evenodd" clip-rule="evenodd" d="M18.0633 5.67387C18.5196 5.98499 18.6374 6.60712 18.3262 7.06343L10.8262 18.0634C10.6585 18.3095 10.3898 18.4679 10.0934 18.4957C9.79688 18.5235 9.50345 18.4178 9.29289 18.2072L4.79289 13.7072C4.40237 13.3167 4.40237 12.6835 4.79289 12.293C5.18342 11.9025 5.81658 11.9025 6.20711 12.293L9.85368 15.9396L16.6738 5.93676C16.9849 5.48045 17.607 5.36275 18.0633 5.67387Z" fill="currentColor"></path>
              </svg>
                <span>无限制</span>
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </Modal>
  </>
}