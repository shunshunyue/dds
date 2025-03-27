
export function getUserDeviceType(): 'mobile' | 'pc' {
  const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;

  // 匹配常见的移动设备关键词
  const mobileRegex = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i;

  if (mobileRegex.test(userAgent)) {
    return 'mobile';
  }

  return 'pc';
}