import { message } from "antd";
import { getLanguageFromCookies } from "common/api-lib";
import { useAtom } from "jotai";
import { NextPageContext } from "next";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { userInfoAtom, userInfoType } from "store/user/user";
import { user_token } from "utils/getb-token";
import { useRequest } from "utils/request";
import useTranslation from "utils/useTranslation";
export const getServerSideProps = async (context: NextPageContext) => {
  const lang = getLanguageFromCookies(context);
  return {
    props: {
      lang,
    },
  };
};
const Success = () => {
  const router = useRouter();
  const { t } = useTranslation();
  const [_, setUserInfo] = useAtom(userInfoAtom)

  useEffect(() => {
    message.success(t("支付成功"));
    setTimeout(() => {
      const token = router.query.token
      if (token) {
        useRequest<any>(`/paypal/orders/${token}/capture`, {
          method: "POST",
          data: {
          }
        }, true).then(async () => {
          const userInfo = await useRequest<userInfoType>('/user/info', {
            method: "GET",
            data: {
              token: user_token()
            }
          }, true);
          if (userInfo.data?.id) {
            setUserInfo(userInfo.data)
          }
          router.replace("/");

        })
      } else {
        router.replace("/");

      }
    }, 1000);
  }, []);

  return <>
    <div>
      {t("支付成功")}
    </div>
  </>;
};

export default Success;