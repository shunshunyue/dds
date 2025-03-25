import { Button, message, Modal } from "antd";
import Login from "components/login";
import Register from "components/register";
import { useAtom } from "jotai";
import { signIn } from "next-auth/react";
import { useRouter } from "next/router";
import { useState } from "react";
import { loginShowAtom } from "store/login/login";
import { isInIframe } from "utils/ifInifarme";
import useTranslation from "utils/useTranslation";

export const LoginModel = () => {
  const [model, setModel] = useState<"login" | 'register'>("login");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginShow, setLoginShow] = useAtom(loginShowAtom);
  const { t } = useTranslation();
  const router = useRouter()

  const gLogin = () => {
    if (!!window?.ReactNativeWebView) {
      window.ReactNativeWebView.postMessage(JSON.stringify({
        type: "nativeGoogleLogin",
        val: ""
      }))
      return
    }
    if (isInIframe()) {
      message.warning(t("请在打开的新标签页登录后重新打开插件"));
      window.parent.postMessage({ action: "open-new-tab", url: "https://chat.deepseeskai.com/cj_login" }, "*");
      return
    }

    setLoginLoading(true);
    signIn("google", { callbackUrl: "/googleLogin" });
  };
  return (
    <Modal open={loginShow} footer={false} onCancel={(() => {
      setLoginShow(false);
    })}>
      {model == "login" && <Login />}
      {model == "register" && <Register />}
      <div className="flex justify-center items-center" style={{ marginBottom: 20 }}>
        <Button loading={loginLoading} onClick={gLogin} style={{ height: 52, width: 320 }} icon={<img src="/google-logo-NePEveMl.svg"></img>}   >{t("使用 Google 登录")}</Button>
      </div>
      <div onClick={() => {
        setLoginShow(false);
      }} style={{ textAlign: "center" }}>{t("登录代表您同意")}, <span onClick={() => {
        router.push("/privacy");
      }} style={{ color: "rgb(77, 107, 254)", cursor: "pointer" }}> {t("隐私政策")}</span>  </div>
      {model == 'login' && <div style={{ textAlign: "center" }}>{t("没有账号去")}, <span style={{ color: "rgb(77, 107, 254)", cursor: "pointer" }} onClick={() => {
        setModel("register");
      }} >{t("注册")}</span> </div>}
      {model == 'register' && <div style={{ textAlign: "center" }}>{t("已有账号去")}, <span style={{ color: "rgb(77, 107, 254)", cursor: "pointer" }} onClick={() => {
        setModel("login");
      }} >{t("登录")}</span> </div>}
    </Modal>
  );
};