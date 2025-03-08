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


export default useTranslation;