import Head from "next/head";
// import Icon from "public/serach-logo.png";

// 网页栏头部信息配置
const NextHeade = (props: { title?: string; linkIcon?: string }) => {
  return (
    <>
      <Head>
        <title>{props?.title || "DS"}</title>
        {/* <link rel="icon" sizes="any" href={props?.linkIcon || Icon?.src}></link> */}
        <script src="https://js.stripe.com/v3/"></script>

      </Head>
    </>
  );
};

export default NextHeade;
