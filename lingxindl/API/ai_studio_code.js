// api/proxy.js
export default async function handler(req, res) {
  // 1. 设置 CORS 头，允许您的探行系统访问
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*'); // 生产环境建议换成您的前端域名
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  // 处理预检请求
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  try {
    const { appId, accessToken, appKey, appSecret, skus } = req.body || {};
    
    // -----------------------------------------------------------
    // 这里是您可以替换为真实 ERP 调用逻辑的地方
    // 目前为了让您的“真实连接”按钮能立刻跑通，我写了一个高级模拟器
    // -----------------------------------------------------------
    
    // 模拟领星库存返回
    if (req.url.includes('inventory')) {
      // 真实场景：const response = await fetch('https://isv.lingxing.com/api...', ...)
      
      const mockData = skus ? skus.map(sku => ({
        sku: sku,
        productName: `[Proxy] ${sku} Product`,
        fbaStock: Math.floor(Math.random() * 200) + 50, // 模拟 50-250 的库存
        localStock: 0
      })) : [];

      // 加入几个 ERP 独有的新品
      mockData.push({
        sku: "PROXY-NEW-001",
        productName: "代理服务器发现的新品",
        fbaStock: 888,
        localStock: 0
      });

      return res.status(200).json(mockData);
    }

    // 模拟销量返回
    if (req.url.includes('sales')) {
      const mockData = skus ? skus.map(sku => ({
        sku: sku,
        avgDailySales: (Math.random() * 10).toFixed(1)
      })) : [];
      return res.status(200).json(mockData);
    }

    res.status(404).json({ error: "Unknown endpoint" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Proxy Internal Error" });
  }
}