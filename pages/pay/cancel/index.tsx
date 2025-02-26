import { message } from "antd";
import { useRouter } from "next/router";
import { useEffect } from "react";

const Cancel = () => {
  const router = useRouter()

  useEffect(() => {
    message.success("取消支付")

    setTimeout(() => {
      router.replace("/")

    }, 1000)
  }, [])

  return <>
    <div>
      取消支付
    </div>
  </>

};
export default Cancel