import En from 'locales/en'
import Cn from 'locales/cn'

type Messages = { [key: string]: string };

export const registeredMessages: {
  'zh-CN': Messages,
  'en': Messages,
} = {
  'zh-CN': Cn,
  'en': En,
};


export function defineMessages<T extends Messages>(messages: { 'cn': T, 'en': T }) {
  Object.assign(registeredMessages['zh-CN'], messages.cn);
  Object.assign(registeredMessages.en, messages.en);
}
