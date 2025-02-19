import { changeChatcontroller, Chatcontroller } from 'store/chat/chat';
import { v4 as uuidv4 } from 'uuid';
export async function fetchResults(
  messages: string,
  onThinkingData: (data: any) => void,
  onTextData: (data: any) => void,
  onCompletion: () => void
) {
  try {
    changeChatcontroller()
    const query = encodeURIComponent(messages);
    const apiUrl = "/api/chat";
    const response = await fetch(`${apiUrl}?message=${query}&conversation_uuid=${uuidv4()}`, {
      method: `GET`,
      signal: Chatcontroller.signal,
      headers: {
        "Content-Type": "application/json",
        Authorization: localStorage.getItem("token") || '',
      }
    });

    if (response.status !== 200) {
      console.log(response);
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