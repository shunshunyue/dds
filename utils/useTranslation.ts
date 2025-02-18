import { useGetLanguage } from 'common/api-lib';
import { useIntl } from 'react-intl';


/**
 * 二次封装国际化，使用案例如下
 *  常规用法： t('hello.world')
 *  传参用法： t('hello.name', { name: 'John' })
 */
const useTranslation = () => {
  const intl = useIntl();

  const t = (id = '', values = {}) => {
    if (!id) {
      console.warn('Translation ID is required');
      return id; // 返回原 ID 或者其他默认值
    }
    return intl.formatMessage({ id }, values);
  };

  return { t };
};

// 月份中、英文
export const getMonthIntl = (month: number) => {
  const lang = useGetLanguage()
  const months = {
    en: [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ],
    cn: [
      "1月", "2月", "3月", "4月", "5月", "6月",
      "7月", "8月", "9月", "10月", "11月", "12月"
    ]
  };
  if (!months[lang]) {
    throw new Error(`Invalid language: ${lang}`);
  }

  if (month < 1 || month > 12) {
    throw new Error(`Invalid month: ${month}. Please enter a number between 1 and 12.`);
  }

  return months[lang][month - 1];
  }

export default useTranslation;