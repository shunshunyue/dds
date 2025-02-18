import { message } from "antd";

export const copyText = async (t: any, textToCopy: string) => {


  // 如果支持 navigator.clipboard 并且是安全上下文（HTTPS 或 localhost）
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(textToCopy);
      message.success(t('复制成功'));
    } catch (err) {
      console.log(err);
      message.error(t('复制失败'));
    }
  } else {
    // 使用 document.execCommand 作为回退方案
    try {
      const tempTextArea = document.createElement('textarea');
      tempTextArea.value = textToCopy;

      // 隐藏 textarea
      tempTextArea.style.position = 'absolute';
      tempTextArea.style.left = '-9999px';

      document.body.appendChild(tempTextArea);

      // 选择文本内容
      tempTextArea.select();
      tempTextArea.setSelectionRange(0, tempTextArea.value.length); // 兼容移动端

      // 执行复制命令
      document.execCommand('copy');

      // 移除临时元素
      document.body.removeChild(tempTextArea);

      message.success(t('复制成功'));
    } catch (err) {
      console.log(err);
      message.error(t('复制失败'));
    }
  }
};