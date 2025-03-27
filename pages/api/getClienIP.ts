import requestIp from 'request-ip';
export default function handler(req: any, res: any) {
  if (req.method !== 'GET') {
    res.status(405).end(); // Method Not Allowed
    return;
  }
  // 获取用户 IP 地址
  const clientIp = requestIp.getClientIp(req);

  res.status(200).json({ ip: clientIp });
}