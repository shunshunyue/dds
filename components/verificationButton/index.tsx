import React, { useState, useEffect } from 'react';
import { Button } from 'antd';
import useTranslation from 'utils/useTranslation';

const VerificationButton = ({ onClick, initialCountdown = 60, type = "primary", style={} }) => {
  const [countdown, setCountdown] = useState(initialCountdown);
  const [isActive, setIsActive] = useState(false);
  const { t } = useTranslation()

  useEffect(() => {
    let timer;
    if (isActive && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (countdown === 0) {
      setIsActive(false);
      setCountdown(initialCountdown); // 重置为初始值
    }
    return () => clearInterval(timer);
  }, [isActive, countdown, initialCountdown]);

  const handleClick = async () => {
    if (onClick) {
      const a = await onClick(); // 调用传入的点击处理函数
      if (a) {
        setIsActive(true);

      }
    } else {
      setIsActive(true);

    };
  }
  return (
    <Button style={style}
      type={type as any}
      onClick={handleClick}
      disabled={isActive}
    >
      {isActive ? t("秒后重新发送", {
        data: countdown
      }) : t('获取验证码')}
    </Button>
  );
};

export default VerificationButton;
