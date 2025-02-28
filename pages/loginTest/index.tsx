import { useSession } from "next-auth/react";

export default function SomePage() {
  const { data: sessionData } = useSession();
  console.log("google login success, session key: ", sessionData);

  if (sessionData && sessionData?.user) {
    // Cookies.set("session_key", sk, {
    //   expires: 3600,
    //   secure: true,
    //   sameSite: "none",
    // });
  }
  return <>登录成功</>
  // do other things ...
}