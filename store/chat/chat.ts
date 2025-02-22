import { atom, SetStateAction } from "jotai";
import localforage from "localforage";
import Router from "next/router";
import { historical } from "store/menu/menuStore";
import { fetchResults } from "utils/flowFetchResults";
import { v4 as uuidv4 } from 'uuid';
type SetAtom<Args extends unknown[], Result> = (...args: Args) => Result;
export type userChatsType = {
  role: "user"
  content: string
  id?: string
}
export type assistantChatsType = {
  role: "assistant"
  content: {
    thinking: string
    text: string
  }
  isloading: boolean,

  id: string
}
export type chatType = {
  isloading: boolean,

  message: (userChatsType | assistantChatsType)[],
  conversationsUUid: string,
}

export const chatsAtom = atom<chatType>({
  message: [],
  isloading: false,

  conversationsUUid: "",
})



export const saveChatMessage = async (message: userChatsType, chatStore: [chatType, SetAtom<[SetStateAction<chatType>], void>], historicalRecordsAtom: [any, SetAtom<[SetStateAction<historical[]>], void>], index: number) => {
  const { role, content } = message;
  const [chat, setChat] = chatStore;
  const [historicalRecords, setHistoricalRecords] = historicalRecordsAtom;

  let uuid = chat.conversationsUUid

  if (!chat.conversationsUUid) {
    uuid = uuidv4()
    setHistoricalRecords([
      {
        id: uuid,
        lable: '新对话'
      },
      ...historicalRecords
    ])
    Router.push(`/chat/${uuid}`)
  }

  console.log("uuid", uuid)
  const chatMessage = {
    role,
    content,
    id: uuidv4(),
  }
  const assistantMessage: assistantChatsType = {
    role: "assistant",
    content: {
      thinking: '',
      text: '',
    },
    isloading: true,

    id: uuidv4(),
  }
  setChat((currentChats) => {
    //存储
    if (currentChats.conversationsUUid) {
      localforage.setItem(chatConfig.ChatStoragePrefix + currentChats.conversationsUUid, currentChats)
    }
    return {
      ...currentChats,
      isloading: true,
      conversationsUUid: uuid,
      message: [...currentChats.message, chatMessage, assistantMessage],
    }
  });

  await seveAssistantChatMessage(message, historicalRecordsAtom, chatStore, index, uuid)
};

const seveAssistantChatMessage = async (message: userChatsType, historicalRecordsAtom: any, chatStore: [chatType, SetAtom<[SetStateAction<chatType>], void>], index: number, conversationsUUid: string) => {
  const [_, setChat] = chatStore;
  console.log("开始请求===========", conversationsUUid)
  const [_historicalRecords, setHistoricalRecords] = historicalRecordsAtom;
  await fetchResults(
    message.content,
    (data) => {
      setChat((currentChats) => {
        let currentThinking = ''
        if (!!currentChats.message[index + 1]) {
          currentThinking = (currentChats.message[index + 1] as assistantChatsType).content.thinking || ''
        }
        currentChats.message[index + 1] = {
          role: "assistant",
          content: {
            thinking: currentThinking + data,
            text: (currentChats.message[index + 1] as assistantChatsType)?.content.text || '',
          },
          isloading: false,
          id: (currentChats.message[index + 1] as assistantChatsType)?.id || uuidv4(),
        }
        const newChats = {
          ...currentChats,
          message: [...currentChats.message],
        }
        //存储
        if (currentChats.conversationsUUid) {
          localforage.setItem(chatConfig.ChatStoragePrefix + currentChats.conversationsUUid, newChats)
        }
        return newChats
      });
      // handle thinking data
    },
    (data) => {
      setChat((currentChats) => {
        let currentText = ''
        if (!!currentChats.message[index + 1]) {
          currentText = (currentChats.message[index + 1] as assistantChatsType).content.text || ''
        }

        currentChats.message[index + 1] = {
          role: "assistant",
          content: {
            thinking: (currentChats.message[index + 1] as assistantChatsType)?.content.thinking || '',
            text: currentText + data,
          },
          isloading: false,
          id: (currentChats.message[index + 1] as assistantChatsType)?.id || uuidv4(),
        }
        const newChats = {
          ...currentChats,
          message: [...currentChats.message],
        }
        //存储
        if (currentChats.conversationsUUid) {
          localforage.setItem(chatConfig.ChatStoragePrefix + currentChats.conversationsUUid, newChats)
        }
        return newChats
      });
      // handle text data
    },
    () => {
      setHistoricalRecords(async (val) => {
        const currentRecords = await val
        const currentRecord = currentRecords.find((item) => item.id === conversationsUUid)
        if (currentRecord && currentRecord.lable == '新对话') {
          // 取前10个字符
          currentRecord.lable = message.content.substring(0, 10)
        }
        return [...currentRecords]
      })
      setChat((currentChats) => {
        currentChats.message[index + 1] = {
          role: "assistant",
          content: {
            thinking: (currentChats.message[index + 1] as assistantChatsType)?.content.thinking || '',
            text: (currentChats.message[index + 1] as assistantChatsType)?.content.text || '',
          },
          isloading: false,
          id: (currentChats.message[index + 1] as assistantChatsType)?.id || uuidv4(),
        }
        //存储
        const data = {
          ...currentChats,
          isloading: false,
          message: [...currentChats.message],
        }
        if (currentChats.conversationsUUid) {
          localforage.setItem(chatConfig.ChatStoragePrefix + currentChats.conversationsUUid, data)
        }
        return data
      });

      // handle completion
    }
  )
}
// feach 停止信号

export let Chatcontroller: AbortController = new AbortController();
export const changeChatcontroller = () => {
  Chatcontroller = new AbortController()
}

export const chatConfig = {
  ChatStoragePrefix: 'chatM'
}


export const ceText = "在 iOS 设备上，当输入框（`<input>` 或 `<textarea>`）获得焦点时，浏览器可能会自动放大页面以提升输入体验。若你希望保持页面原始缩放比例，可以尝试以下解决方案：\n\n---\n\n### **方法 1：通过 Meta 视口标签禁止缩放**\n在 HTML 的 `<head>` 中添加以下 `<meta>` 标签，限制用户缩放：\n```html\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no\">\n```\n- **原理**：`maximum-scale=1.0` 和 `user-scalable=no` 会限制页面缩放，但需注意此方法可能影响部分用户的可访问性（如视力障碍者需手动缩放）。\n- **注意**：iOS 10+ 可能忽略 `user-scalable=no`，需结合其他方法。\n\n---\n\n### **方法 2：动态调整视口（推荐）**\n通过 JavaScript 在输入框聚焦时动态修改视口属性，并在失焦后恢复：\n```html\n<script>\ndocument.addEventListener('DOMContentLoaded', function() {\n  var inputs = document.querySelectorAll('input, textarea');\n  \n  inputs.forEach(function(input) {\n    // 聚焦时禁止缩放\n    input.addEventListener('focus', function() {\n      document.querySelector('meta[name=\"viewport\"]')\n        .setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0');\n    });\n    \n    // 失焦后恢复允许缩放（可选）\n    input.addEventListener('blur', function() {\n      document.querySelector('meta[name=\"viewport\"]')\n        .setAttribute('content', 'width=device-width, initial-scale=1.0');\n    });\n  });\n});\n</script>\n```\n\n---\n\n### **方法 3：设置输入框字体大小为 16px 或更大**\niOS 通常不会放大字体大于 **16px** 的输入框：\n```css\ninput, textarea {\n  font-size: 16px;\n}\n```\n\n---\n\n### **方法 4：禁用双击/捏合缩放（补充措施）**\n通过 CSS 禁用默认的触摸行为（需测试兼容性）：\n```css\nhtml {\n  touch-action: manipulation;\n}\n```\n\n---\n\n### **注意事项**\n1. **可访问性**：禁用缩放可能影响部分用户，确保页面本身已针对移动端优化。\n2. **兼容性**：不同 iOS 版本或浏览器（如 Safari、Chrome for iOS）可能表现不同，需全面测试。\n\n---\n\n选择适合你需求的方法，通常推荐 **方法 2 + 方法 3** 的组合，既能保持布局稳定，又兼容多数场景。"
