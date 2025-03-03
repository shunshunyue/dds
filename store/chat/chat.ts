import { atom, SetStateAction } from "jotai";
import localforage from "localforage";
import Router from "next/router";
import { historical } from "store/menu/menuStore";
import { fetchResults } from "utils/flowFetchResults";
import { useRequest } from "utils/request";
import { v4 as uuidv4 } from 'uuid';
type SetAtom<Args extends unknown[], Result> = (...args: Args) => Result;
export type userChatsType = {
  role: "user"
  content: string
  id?: string,
  b_id?: number
}
export type assistantChatsType = {
  role: "assistant"
  content: {
    thinking: string
    text: string
  }
  isloading: boolean,
  id: string,
  b_id?: number

}
export type messageType = (userChatsType | assistantChatsType)[]
export type chatType = {
  isloading: boolean,
  has_deep_think?: '1' | '0'
  message: (userChatsType | assistantChatsType)[],
  conversationsUUid: string,
}

export const chatsAtom = atom<chatType>({
  message: [],
  isloading: false,
  conversationsUUid: "",
  has_deep_think: '0'
})



export const saveChatMessage = async (message: userChatsType,
  chatStore: [chatType, SetAtom<[SetStateAction<chatType>], void>],
  historicalRecordsAtom: [any, SetAtom<[SetStateAction<historical[]>], void>],
  index: number,
  setUpgradeShow: SetAtom<[SetStateAction<boolean>], void>


) => {
  const { role, content } = message;
  const [chat, setChat] = chatStore;
  const [historicalRecords, setHistoricalRecords] = historicalRecordsAtom;

  let uuid = chat.conversationsUUid
  try {
    if (!chat.conversationsUUid) {
      const res = await useRequest<{
        uuid: string
      }>('/conversation', {
        method: 'POST',
        data: {
          title: '新对话',
        }
      }, true)

      uuid = res.data.uuid
      setHistoricalRecords([
        {
          id: uuid,
          lable: '新对话'
        },
        ...historicalRecords
      ])
      Router.push(`/chat/${uuid}`)
    }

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
    await seveAssistantChatMessage(message, historicalRecordsAtom, chatStore, index, uuid, setUpgradeShow)
  } catch (e) {
    console.log(e)
  }

};

const seveAssistantChatMessage = async (message: userChatsType,
  historicalRecordsAtom: any,
  chatStore: [chatType, SetAtom<[SetStateAction<chatType>], void>],
  index: number,
  conversationsUUid: string,
  setUpgradeShow: SetAtom<[SetStateAction<boolean>], void>


) => {
  const [chat, setChat] = chatStore;
  console.log("开始请求===========", chat)
  const [_historicalRecords, setHistoricalRecords] = historicalRecordsAtom;
  await fetchResults(
    message.content,
    conversationsUUid,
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

        return newChats
      });
      // handle text data
    },
    () => {
      setHistoricalRecords((val) => {
        const currentRecords = val
        const currentRecord = currentRecords.find((item) => item.id === conversationsUUid)
        if (currentRecord && currentRecord.lable == '新对话') {
          // 取前10个字符
          currentRecord.lable = message.content.substring(0, 20)
          useRequest(`/conversation/${conversationsUUid}`, {
            method: 'PUT',
            data: {
              title: message.content.substring(0, 20)
            }
          }, true) as any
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

        return data
      });
      // handle completion
    },
    () => {
      setUpgradeShow(true)
    },
    chat.has_deep_think,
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


export const ceText = "［思考］\n1. **矛盾核心分析**：\n- **女生视角**：工作压力+情感需求未被满足→安全感缺失，对男友社交圈产生排斥（尤其存在道德争议人物）\n- **男生视角**：职场人际关系维护+旧同事情感联结→可能低估了伴侣的情绪优先级\n\n2. **关键冲突点**：\n- 价值判断差异（社交圈质量认知）\n- 情绪支持时机错位（急需安慰时遭遇缺席）\n- 隐性控制与反控制（社交自由权争夺）\n\n3. **深层心理动因**：\n- 女生存在\"情感洁癖\"投射（通过厌恶暧昧群体转移焦虑）\n- 男生可能用\"群体归属感\"对冲职场压力（新旧环境过渡期）\n- 双方未建立有效的需求表达机制\n[/思考]\n\n**【判官评分表】**\n```markdown\n| 评分维度   | 女生(60) | 男生(55) | 评分说明                     |\n|------------|---------|---------|------------------------------|\n| 情绪支持   | 85      | 40      | 女生明确需求，男生应对消极    |\n| 沟通技巧   | 50      | 60      | 双方都存在情绪化表达倾向      |\n| 信任基础   | 65      | 75      | 男生社交透明，女生预设负面立场|\n| 边界意识   | 40      | 80      | 男生正常社交，女生过度干预    |\n| 矛盾解决力 | 30      | 30      | 均陷入对抗模式未建设性沟通    |\n| **综合**   | **54**  | **58**  | 男生略占理但双方均不及格      |\n```\n\n**【深度诊断报告】**\n**一、症结定位**\n1. **情感供需错配**：女生需要\"及时雨\"式安抚，男生选择\"延迟满足\"式社交\n2. **认知滤镜偏差**：女生因个别人物否定整个群体，男生忽视伴侣的\"情感过敏源\"\n3. **压力传导机制**：双方都在转嫁职场压力（女生→控制欲，男生→逃避倾向）\n\n**二、犀利提醒**\n👉对女生：\"用别人的不忠惩罚自己关系，本质是自我恐吓。与其监控他的朋友圈，不如建设自己的安全感\"\n👉对男生：\"职场新人的社交资本积累≠牺牲亲密关系。真正成熟的职场人懂得平衡术\"\n\n**三、改进方案**\n1. **建立\"情绪红色警报\"机制**：约定特殊压力日的陪伴优先级\n2. **社交可视化行动**：男生主动分享聚会趣事（不含暧昧对象），女生尝试了解其他成员\n3. **替代解决方案**：开发共同好友圈/培养双人兴趣项目作为社交补充\n\n**四、沟通话术示例**\n女生：\"今天被学生气到需要充电宝，能申请1小时专属时间吗？\"\n男生：\"这次聚会对我调节工作状态很重要，结束后给你带宵夜复盘趣事？\"\n\n**最终建议**：设置每月\"社交自由日\"配额，用\"情感账户\"概念量化彼此付出，避免零和博弈。"

