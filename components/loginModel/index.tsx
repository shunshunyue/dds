import { Button, Modal } from "antd"
import Login from "components/login"
import Register from "components/register"
import { useAtom } from "jotai"
import { signIn } from "next-auth/react"
import Link from "next/link"
import { useState } from "react"
import { loginShowAtom } from "store/login/login"
export const LoginModel = () => {
  const [model, setModel] = useState<"login" | 'register'>("login")
  const [loginLoading, setLoginLoading] = useState(false)
  const [loginShow, setLoginShow] = useAtom(loginShowAtom)

  const gLogin = () => {
    setLoginLoading(true)
    signIn("google", { callbackUrl: "/googleLogin" })
  }
  return <Modal open={loginShow} footer={false} onCancel={(() => {
    setLoginShow(false)
  })}>
    {model == "login" && <Login />}
    {model == "register" && <Register />}
    <div className="flex justify-center items-center" style={{ marginBottom: 20 }}>
      <Button loading={loginLoading} onClick={gLogin} style={{ height: 52, width: 320 }} icon={<img src="/google-logo-NePEveMl.svg"></img>}   >Continue with Google</Button>
    </div>
    <div onClick={() => {
      setLoginShow(false)
    }} style={{ textAlign: "right" }}>登录代表您同意 <span style={{ color: "rgb(77, 107, 254)", cursor: "pointer" }}><Link href={'/privacy'}>  隐私政策</Link></span>  </div>
    {model == 'login' && <div style={{ textAlign: "right" }}>没有账号去，<span style={{ color: "rgb(77, 107, 254)", cursor: "pointer" }} onClick={() => {
      setModel("register")
    }} >注册</span> </div>}
    {model == 'register' && <div style={{ textAlign: "right" }}>已有账号去，<span style={{ color: "rgb(77, 107, 254)", cursor: "pointer" }} onClick={() => {
      setModel("login")
    }} >登录</span> </div>}
  </Modal>
}