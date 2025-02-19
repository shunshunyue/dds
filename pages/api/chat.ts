import { NextApiRequest, NextApiResponse } from 'next';
import { EventSourcePolyfill } from 'event-source-polyfill';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.status(405).end(); // Method Not Allowed
    return;
  }
  const path = req.url?.replace(/^\/api/, "")
  const url = `${process.env.NEXT_PUBLIC_SERVER_SITE}${path}`;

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
