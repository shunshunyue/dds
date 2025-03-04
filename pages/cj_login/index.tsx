import { Spin } from "antd"
import { signIn } from "next-auth/react";
import { useEffect } from "react"

const CjLogin = () => {

  useEffect(() => {
    signIn("google", { callbackUrl: "/googleLogin" });
  }, [])

  return <div className="flex justify-center items-center h-screen">
    <Spin size="large" />
  </div>
}
export default CjLogin