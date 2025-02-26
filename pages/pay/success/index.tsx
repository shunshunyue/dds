import { message } from "antd";
import { useRouter } from "next/router";
import { useEffect } from "react";

const Cancel = () => {
  const router = useRouter()

  useEffect(() => {
    message.success("支付成功")
    setTimeout(() => {
      router.replace("/")

    }, 1000)
  }, [])

  return <>
    <div>
      支付成功
    </div>
  </>

};
export default Cancel