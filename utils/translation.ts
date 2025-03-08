import En from 'locales/en'
import Cn from 'locales/cn'
import It from 'locales/it'
import Ga from 'locales/ga'
import Fr from 'locales/fr'
import Es from 'locales/es'
import De from 'locales/de'
import EnUS from 'locales/en-US'
import EnCA from 'locales/en-CA'
import EnAU from 'locales/en-AU'

type Messages = { [key: string]: string };

export const registeredMessages: {
  'zh-CN': Messages,
  'en': Messages,
  'it': Messages,
  'ga': Messages,
  'fr': Messages,
  'es': Messages,
  'de': Messages,
  'en-US': Messages,
  'en-CA': Messages,
  'en-AU': Messages,
} = {
  'zh-CN': Cn,
  'en': En,
  'it': It,
  'ga': Ga,
  'fr': Fr,
  'es': Es,
  'de': De,
  'en-US': EnUS,
  'en-CA': EnCA,
  'en-AU': EnAU,
};

export function defineMessages<T extends Messages>(messages: { 'cn': T, 'en': T }) {
  Object.assign(registeredMessages['zh-CN'], messages.cn);
  Object.assign(registeredMessages.en, messages.en);
}
