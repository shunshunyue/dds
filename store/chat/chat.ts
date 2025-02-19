import { atom, SetStateAction } from "jotai";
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



export const saveChatMessage = async (message: userChatsType, chatStore: [chatType, SetAtom<[SetStateAction<chatType>], void>], historicalRecordsAtom: [historical[], SetAtom<[SetStateAction<historical[]>], void>], index: number) => {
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


  setChat((currentChats) => ({
    ...currentChats,
    isloading: true,
    conversationsUUid: uuid,
    message: [...currentChats.message, chatMessage, assistantMessage],
  }));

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

        return {
          ...currentChats,

          message: [...currentChats.message],
        }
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
        return {
          ...currentChats,

          message: [...currentChats.message],
        }
      });
      // handle text data
    },
    () => {

      setHistoricalRecords((currentRecords) => {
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
        return {
          ...currentChats,
          isloading: false,

          message: [...currentChats.message],
        }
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