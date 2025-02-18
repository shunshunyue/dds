/** @type {import('next').NextConfig} */
const withPlugins = require("next-compose-plugins");
const withAntdLess = require("next-plugin-antd-less");
const pluginAntdLess = withAntdLess({
  modifyVars: { "@primary-color": "#FE8635" },
  // lessVarsFilePath: './styles/variables.less',
});
const withTM = require("next-transpile-modules")(["antd-mobile"]);


module.exports = withPlugins([pluginAntdLess, withTM], {
  reactStrictMode: false,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH,
  experimental: {
    externalDir: true,
  },
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  async rewrites() {
    const target = process.env.NEXT_PUBLIC_FLORA_NEXT_SERVER_SITE
    if (!target) {
      return {};
    }

    return {
      beforeFiles: [

        // {
        //   source: '/blobs/filds/:path*',  // 前端请求路径
        //   destination: `${process.env.NEXT_PUBLIC_FLORA_NEXT_SERVER_SITE}/blobs/filds:path*`,  // 代理到的后端 API 地址
        //   basePath: false,
        // },
      ],
      afterFiles: [],
      fallback: [

        // {
        //   source: "/static/:path*",
        //   destination: `${target}/static/:path*`,
        //   basePath: false,
        // },

      ],

    };
  },
});
