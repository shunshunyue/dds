import En from 'locales/en'
import Cn from 'locales/cn'

type Messages = { [key: string]: string };

export const registeredMessages: {
  'cn': Messages,
  'en': Messages,
} = {
  'cn': Cn,
  'en': En,
};


export function defineMessages<T extends Messages>(messages: { 'cn': T, 'en': T }) {
  Object.assign(registeredMessages.cn, messages.cn);
  Object.assign(registeredMessages.en, messages.en);
}
