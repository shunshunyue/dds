import { EventSourcePolyfill } from 'event-source-polyfill';
import requestIp from 'request-ip';
export default function handler(req: any, res: any) {
  if (req.method !== 'GET') {
    res.status(405).end(); // Method Not Allowed
    return;
  }

  // 获取用户 IP 地址
  const clientIp = requestIp.getClientIp(req);

  const path = req.url?.replace(/^\/api/, "")
  const url = `${process.env.NEXT_PUBLIC_SERVER_SITE}${path}&ip=${clientIp}`;

  const headers = {
    'authorization': req.headers.authorization,
    "Content-Type": "application/json",
  };

  const eventSource = new EventSourcePolyfill(url, {
    headers,
  });
  eventSource.onmessage = function (event) {
    res.write(`data: ${event.data}\n\n`);
    res.flush()
  };

  eventSource.onerror = function (err) {
    if (err.status == 402) {
      res.status(402).end(); // Method Not Allowed
      eventSource.close();
    }
    eventSource.close();
    res.end();
  };

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  req.on('close', () => {
    eventSource.close();
    res.end();
  });
}