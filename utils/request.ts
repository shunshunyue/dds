import useSWR, { KeyedMutator } from 'swr';
import crypto from 'crypto';
import { parseCookies } from './tool';
import { message } from 'antd';
import router from 'next/router';

// 定义请求选项的类型
interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';  // 支持的 HTTP 方法
  data?: any;  // 请求体的数据类型
  noState?: boolean,
  ctx?: any
  headers?: HeadersInit | undefined,
  type?: "bn" | 'sbt' | 'eqms'
}

// 定义 fetcher 函数的返回值类型
type FetcherResponse<T> = T;

// 生成 MD5 加密串，并确保字段按升序排序
function generateMD5Sign(data: any): string {
  const secretKey = process.env.NEXT_PUBLIC_REQUEST_SECRET_KEY || 'abcsuibianzi'; // 设置默认测试密钥
  let rawString = '';

  if (data && typeof data === 'object') {
    // 对入参字段按键名进行升序排序
    const sortedData = Object.keys(data).sort().reduce((acc, key) => {
      acc[key] = data[key];
      return acc;
    }, {} as Record<string, any>);

    // 将排序后的对象转换为 JSON 字符串
    const jsonData = JSON.stringify(sortedData);
    rawString = jsonData + secretKey;
  } else {
    // 如果没有数据，使用 secretKey 作为签名的基础
    rawString = secretKey;
  }

  // 生成 MD5 加密串
  return crypto.createHash('md5').update(rawString).digest('hex');
}

// 拼接 GET 请求参数到 URL
export function buildURLWithParams(url: string, params: any): string {
  // 过滤掉值为 undefined 或 null 的键值对，并将值转换为 string 类型
  const filteredParams: Record<string, string> = Object.fromEntries(
    Object.entries(params).filter(([_, value]) => value !== undefined && value !== null)
      .map(([key, value]) => [key, String(value)]) // 强制转换为 string
  );
  const queryString = new URLSearchParams(filteredParams).toString();
  return queryString ? `${url}?${queryString}` : url;
}
export function buildURLWithParamsNo(url: string, params: any): string {
  // 过滤掉值为 undefined 或 null 的键值对，并将值转换为 string 类型
  const filteredParams: Record<string, string> = Object.fromEntries(
    Object.entries(params)
      .filter(([_, value]) => value !== undefined && value !== null)
      .map(([key, value]) => [key, String(value)]) // 强制转换为 string
  );

  // 手动拼接查询字符串，避免 URL 编码
  const queryString = Object.entries(filteredParams)
    .map(([key, value]) => `${key}=${value}`)
    .join('&');

  return queryString ? `${url}?${queryString}` : url;
}
// 定义 fetcher 函数
const fetcher = async <T>([url, options]: [string, RequestOptions?, boolean?]): Promise<FetcherResponse<T | { data: FetcherResponse<any>, headers: Headers }>> => {
  const { method = 'GET', data, ctx, headers, type = "bn" } = options || {};
  if (!url) {
    throw new Error('url is required');
  }

  // 新增：清除 data 对象中字符串的前后空格
  const cleanData = (inputData: any) => {
    if (inputData && typeof inputData === 'object') {
      const cleanedData: Record<string, any> = {};
      for (const key in inputData) {
        if (typeof inputData[key] === 'string') {
          cleanedData[key] = inputData[key].trim();  // 去掉前后空格
        } else {
          cleanedData[key] = inputData[key];  // 保持非字符串值不变
        }
      }
      return cleanedData;
    }
    return inputData;
  };

  const cleanedData = cleanData(data); // 使用 cleanData 函数清理 data 对象

  const sign = generateMD5Sign(cleanedData); // 使用清理后的 data 生成签名
  let token: string | null;
  let defaultHeaders = {};

  // 处理上下文请求 (如 SSR)
  if (!!ctx) {
    url = url?.[0] === '/' ? url : '/' + url

    switch (type) {
      case 'bn':
        url = process.env.NEXT_PUBLIC_BN_NEXT_SERVER_SITE + url
        break;
      case 'eqms':
        url = process.env.NEXT_PUBLIC_EQMS_NEXT_SERVER_SITE + url
      default:
        url = process.env.NEXT_PUBLIC_FLORA_NEXT_SERVER_SITE + url
        break;
    }

    if (type == "bn") {
      token = parseCookies(ctx?.req?.headers?.cookie)?.bn_token as string | null;
    } else {
      token = parseCookies(ctx?.req?.headers?.cookie)?.sbt_token as string | null;
    }
  } else {
    if (type == "bn") {
      token = localStorage.getItem("bn_token");
    } else {
      token = localStorage.getItem("sbt_token");
    }
    url[0] !== '/' ? url = '/app/api/' + url : url = '/app/api' + url;
  }

  defaultHeaders['Authorization'] = !!token ? `Bearer ${token}` : '';
  let finalUrl = url;
  let body: null | string = null;

  // 根据请求方法处理 URL 和请求体
  if (method === 'GET' && cleanedData) {
    finalUrl = buildURLWithParams(finalUrl, cleanedData);
  } else if (method !== 'GET') {
    body = JSON.stringify(cleanedData);
  }

  const response = await fetch(finalUrl, {
    method,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      Platform: '1',
      sign,
      ...defaultHeaders,
      ...headers,
    },
    body,
  });

  const resHeaders = response.headers;
  const contentType = resHeaders.get('Content-Type');
  if (!contentType?.includes("application/json")) {
    return { data: response, headers: resHeaders };
  } else {
    const _data = await response.json();

    // TODO 增加判断 
    if ((_data?.code === 40002 || _data?.code === 401) && typeof document !== 'undefined') {
      const bn_token = localStorage?.getItem("bn_token")

      if (!bn_token) {
        message.destroy()
        message.warning('账号异常，请联系管理员')
      }

      if (bn_token) {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
          const cookie = cookies[i];
          const eqPos = cookie.indexOf('=');
          const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
          document.cookie = name + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';
        }

        localStorage.clear();
        if (router.asPath !== '/') {
          router.push('/');
        }
      }
    }

    return _data;
  }
};

// `noState` 为 false 或未定义时的重载
export function useRequest<T>(url: string, options?: RequestOptions, noState?: false): {
  data: {
    code: 200 | 40001 | 40002 | 40003 | 500,

    data: T,
    msg: string
  };
  error: Error | undefined;
  isLoading: boolean;
  mutate: KeyedMutator<any>
};
// `noState` 为 true 时的重载
export function useRequest<T>(url: string, options?: RequestOptions, noState?: true): Promise<{
  code: 200 | 40001 | 40002 | 40003 | 500,
  data: T,
  msg: string
}>;
// 通用重载
export function useRequest(url: string, options?: RequestOptions, noState?: boolean): any {
  if (!noState) {
    const { data, error, isLoading, mutate } = useSWR([url, options], fetcher as any);

    return {
      data,
      error,
      isLoading,
      mutate
    };
  } else {
    return fetcher([url, options]);
  }
}
export const fetchWithHeaders = (url: string, options?: RequestOptions) => {
  return fetcher([url, options]);
}

export function downloadFile(url, filename) {
  // 创建一个临时的<a>元素
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;

  // 模拟点击<a>元素以触发下载
  document.body.appendChild(link);
  link.click();

  // 清理临时元素
  document.body.removeChild(link);
  message.success("下载成功")
}
export async function downloadStream(readableStream: ReadableStream, filename: string = 'downloaded_file.zip') {
  try {
    // 获取 ReadableStream 的 reader
    const reader = readableStream.getReader();
    const chunks: any = []; // 用于存储每一块数据

    // 逐块读取流式数据
    let done = false;
    while (!done) {
      const { done: streamDone, value } = await reader.read();
      if (streamDone) {
        done = true;
        break;
      }
      chunks.push(value);
    }

    // 将所有块合并为一个 Blob 对象
    const blob = new Blob(chunks, { type: 'application/octet-stream' });

    // 创建 Blob URL 并触发下载
    const downloadUrl = window.URL.createObjectURL(blob);

    downloadFile(downloadUrl, filename)


  } catch (error) {
    message.error('下载出错');
  }
}
