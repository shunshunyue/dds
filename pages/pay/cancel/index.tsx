import { message } from "antd";
import { useRouter } from "next/router";
import { useEffect } from "react";
import useTranslation from "utils/useTranslation";

const Cancel = () => {
  const router = useRouter();
  const { t } = useTranslation();

  useEffect(() => {
    message.success(t("取消支付"));
    setTimeout(() => {
      router.replace("/");
    }, 1000);
  }, []);

  return <>
    <div>
      {t("取消支付")}
    </div>
  </>;
};

export default Cancel;