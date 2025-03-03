import { changeChatcontroller, Chatcontroller } from 'store/chat/chat';
export async function fetchResults(
  messages: string,
  uuid: string,
  onThinkingData: (data: any) => void,
  onTextData: (data: any) => void,
  onCompletion: () => void,
  onUsagelimit: () => void,
  has_deep_think?: '1' | '0',

) {
  try {
    changeChatcontroller()
    const query = encodeURIComponent(messages);
    const apiUrl = "/api/chat";
    const response = await fetch(`${apiUrl}?message=${query}&conversation_uuid=${uuid}&has_deep_think=${has_deep_think || '0'}`, {
      method: `GET`,
      signal: Chatcontroller.signal,
      headers: {
        "Content-Type": "application/json",
        Authorization: localStorage.getItem("token") || '',
      }
    });
    console.log(response);

    if (response.status === 402) {
      onUsagelimit()
    }
    if (response.status !== 200) {
      throw new Error("Error fetching results");
    }
    const reader: any = response.body?.getReader();
    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        onCompletion();
        break;
      }
      let chunk = new TextDecoder("utf-8").decode(value);
      const chunks = chunk.split("\n").filter((x: string) => x !== "");
      chunks.forEach((chunk: string) => {

        if (!chunk.startsWith("data: ")) return;
        chunk = chunk.replace("data: ", "");
        const { type, data } = JSON.parse(chunk);
        if (type === "thinking") {
          onThinkingData(data);
        } else if (type === "text") {
          onTextData(data);
        } else if (type === "end") {
          onCompletion()
        }
      });
    }
  } catch (error) {
    console.log(error);
    onCompletion()
  }
}