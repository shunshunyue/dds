import { useGetLanguage } from "common/api-lib"

export const useLangText = (cn: string, en: string): string => {
   const lang = useGetLanguage();
 
   if (lang === 'en' && en) return en; // 如果语言是英文且有英文文本，返回英文
   if (cn) return cn; // 如果语言不是英文，返回中文文本（或默认）
   return en || ''; // 如果都没有，返回英文文本或空字符串
 };