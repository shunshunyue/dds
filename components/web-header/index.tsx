import Head from "next/head";
// import Icon from "public/serach-logo.png";

declare global {
  interface Window {
    dataLayer: any[];
  }
}

// 网页栏头部信息配置
const NextHeade = (props: { title?: string; linkIcon?: string }) => {
  return (
    <>
      <Head>
        <title>{props?.title || "DeepSeek Global"}</title>
        {/* <link rel="icon" sizes="any" href={props?.linkIcon || Icon?.src}></link> */}
        <script src="https://js.stripe.com/v3/"></script>
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-R4EJBMHN3C"></script>
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-16907247710">
        </script>
        <script src="/ga.js">
        </script>
        <meta name="description" content="DeepSeek Global – AI-powered assistant for coding, content creation, file analysis, and long-context conversations. Upload documents, generate insights, and get expert-level support in AI and NLP. | DeepSeek Global – AI驱动的智能助手，支持编程开发、内容创作、文件解析及长文本对话。提供高效精准的AI支持，助您提升工作效率。" />
        <meta name="keywords" content="DeepSeek,DeepSeek Global,DeepSeek AI,DeepSeek Chat,AI assistant,coding assistant,long-context LLM,open-source LLM,natural language processing,AI chatbot,AI content creation,large language model,deep learning,LLM applications,深度求索,大语言模型,自然语言处理,AI聊天机器人,代码开发,创意写作,AI助手,长文本对话,文件处理AI,人工智能,AI开发助手,开源大模型,深度学习,AI生产力工具" />
      </Head>
    </>
  );
};

export default NextHeade;
