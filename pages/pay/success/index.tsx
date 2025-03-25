import { message } from "antd";
import { getLanguageFromCookies } from "common/api-lib";
import { NextPageContext } from "next";
import { useRouter } from "next/router";
import { useEffect } from "react";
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
  useEffect(() => {
    message.success(t("支付成功"));
    setTimeout(() => {
      const token = router.query.token
      if (token) {
        useRequest<any>(`/paypal/orders/${token}/capture`, {
          method: "POST",
          data: {
          }
        }, true);
      }
      router.replace("/");
    }, 1000);
  }, []);

  return <>
    <div>
      {t("支付成功")}
    </div>
  </>;
};

export default Success;