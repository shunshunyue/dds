import { DoubleRightOutlined } from "@ant-design/icons"
import { Button } from "antd"
import { useRouter } from "next/router";
import styles from './startButton.module.less';

export const StartButton = () => {
  const router = useRouter();

  return (
    <Button
      onClick={() => {
        router.push("/")
      }}
      className={styles.startButton}
      size="large"
    >
      <span className={styles.buttonText}>Start Your Free Trial</span>
      <DoubleRightOutlined className={styles.icon} />
    </Button>
  )
}