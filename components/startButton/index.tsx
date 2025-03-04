import { DoubleRightOutlined } from "@ant-design/icons"
import { Button, Tooltip } from "antd"
import { useRouter } from "next/router";

export const StartButton = () => {
  const router = useRouter();

  return <Tooltip title="Start Your Free Trial">
    <Button onClick={() => {
      router.push("/")
    }} type="primary" style={{ marginLeft: 10 }} size="large" shape="circle" icon={<DoubleRightOutlined />} />
  </Tooltip>

}