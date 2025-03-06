import Head from "next/head";
// import Icon from "public/serach-logo.png";

declare global {
  interface Window {
    dataLayer: any[];
  }
}

// 网页栏头部信息配置
const NextHeade = (props: { title?: string; linkIcon?: string }) => {

  const jsonLdData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://chat.deepseeskai.com/#organization",
        "name": "DeepSeek AI – Chat, Code & Write with a Free AI Assistant",
        "url": "https://chat.deepseeskai.com"
      },
      {
        "@type": "WebSite",
        "@id": "https://chat.deepseeskai.com/#website",
        "url": "https://chat.deepseeskai.com",
        "name": "DeepSeek AI – Chat, Code & Write with a Free AI Assistant",
        "publisher": { "@id": "https://chat.deepseeskai.com/#organization" },
        "inLanguage": "en-US",
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://chat.deepseeskai.com/?s={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "WebPage",
        "@id": "https://chat.deepseeskai.com/#webpage",
        "url": "https://chat.deepseeskai.com/",
        "name": "DeepSeek AI – Chat, Code & Write with a Free AI Assistant",
        "datePublished": "2025-03-05T09:00:00+00:00",
        "dateModified": "2025-03-05T09:00:00+00:00",
        "isPartOf": { "@id": "https://chat.deepseeskai.com/#website" },
        "primaryImageOfPage": { "@id": "https://chat.deepseeskai.com/assets/deepseek-ai.jpg" },
        "inLanguage": "en-US"
      }
    ]
  };


  return (
    <>
      <Head>
        <title>{props?.title || "DeepSeek AI – Chat, Code & Write with a Free AI Assistant"}</title>
        {/* <link rel="icon" sizes="any" href={props?.linkIcon || Icon?.src}></link> */}
        <script src="https://js.stripe.com/v3/"></script>
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-R4EJBMHN3C"></script>
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-16907247710">
        </script>
        <script src="/ga.js">
        </script>
        <meta name="description" content="DeepSeek Free AI Assistant – AI-powered tool for coding, content creation, file analysis, and long-text conversations. Efficient and precise AI support to enhance productivity. | DeepSeek 免费 AI 助手，支持编程、内容创作、文件分析及长文本对话，助您提升工作效率！" />
        <meta name="keywords" content="DeepSeek, Free AI, DeepSeek Global, AI assistant, AI chatbot, coding AI, content creation AI, open-source LLM, deep learning, NLP, artificial intelligence, DeepSeek AI, 免费 AI, AI助手, 代码助手, 内容创作, 自然语言处理, 生产力工具" />
        <link rel="canonical" href="https://chat.deepseeskai.com/" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
        <meta property="og:title" content="DeepSeek Free AI - The Ultimate AI Assistant for Coding and Productivity" />
        <meta property="og:description" content="DeepSeek Free AI Assistant – AI-powered tool for coding, writing, file analysis, and long-text conversations. Boost productivity with intelligent AI solutions." />
        <meta property="og:image" content="https://chat.deepseeskai.com/favicon.png" />
        <meta property="og:url" content="https://chat.deepseeskai.com/" />
        <meta property="og:type" content="website" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="DeepSeek Free AI - AI Assistant for Coding, Writing, and Productivity" />
        <meta name="twitter:description" content="DeepSeek Free AI – Your AI-powered assistant for coding, writing, and file analysis. Work smarter and faster with AI!" />
        <meta name="twitter:image" content="https://chat.deepseeskai.com/favicon.png" />
      </Head>
    </>
  );
};

export default NextHeade;
