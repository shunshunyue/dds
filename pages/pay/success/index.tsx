import { message } from "antd";
import { useRouter } from "next/router";
import { useEffect } from "react";
import useTranslation from "utils/useTranslation";

const Success = () => {
  const router = useRouter();
  const { t } = useTranslation();

  useEffect(() => {
    message.success(t("支付成功"));
    setTimeout(() => {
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