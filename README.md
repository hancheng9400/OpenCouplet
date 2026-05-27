# OpenCouplet 丨联脉

> The Imperial Archivist — 中国名胜古迹楹联计量分析系统

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-18-61dafb.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646cff.svg)](https://vitejs.dev/)
[![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8.svg)](https://tailwindcss.com/)

OpenCouplet 是一个面向中国名胜古迹楹联的数字人文（Digital Humanities）计量分析系统。项目以辽宁大学出版社 1991 年出版的《中国名胜古迹新楹联选萃》为核心数据源，综合运用文献计量学、文本挖掘与交互式可视化技术，对传统楹联文学进行多维度定量研究。

---

## 功能模块

| 模块 | 说明 |
|------|------|
| **作者产量长尾分布** | 基于洛特卡定律验证楹联创作的去中心化文化特征 |
| **地域楹联信息分析** | 力导向网络图 + 桑基图 + 情感雷达图 + 布拉德福曲线 |
| **高频意象词云图** | 楹联文本分词与词频统计可视化 |
| **全国楹联聚集度分布地图** | Choropleth 空间分布可视化 |
| **AI 楹联助手（Dify）** | 知识库问答 + 楹联创作 + 景点导览，支持流式对话 |

---

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端框架 | React 18 + Vite 5 |
| 样式系统 | Tailwind CSS 3 |
| 数据可视化 | ECharts 5 |
| 数据处理 | d3-dsv |
| AI 对话 | Dify API (SSE Streaming) |

---

## 项目结构

```
opencouplet/
├── public/
│   ├── data/                   # 数据文件与知识库
│   │   ├── knowledge/          # 清洗后的楹联文献 TXT
│   │   ├── bradford_data.json
│   │   ├── plan1_edges.csv / plan1_nodes.csv
│   │   ├── plan2_sankey_data.json
│   │   └── plan3_radar_data.json
│   ├── pages/                  # 独立分析页面
│   │   ├── 作者产量长尾分布图.html
│   │   ├── 地域楹联信息分析.html
│   │   ├── 高频意象词云图.html
│   │   └── 全国楹联聚集度分布地图.html
│   └── DSC_7995.jpg           # 背景图片
├── src/
│   ├── App.jsx                 # 主页面（首页 + 导航 + 免责声明 + 聊天面板）
│   ├── ChatPanel.jsx           # AI 对话面板（Dify API + 水墨动效 + 日限额）
│   ├── main.jsx                # 入口
│   └── index.css               # 全局样式 + 水墨动画关键帧
├── scripts/
│   └── build_knowledge_base.py # OCR 文本合并清洗脚本
├── dify-chatbot-prompt.md      # Dify 智能体提示词
├── 项目特色与创新点.md
├── 免责声明.md
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## 本地运行

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev
# → http://localhost:9404

# 3. 构建知识库（可选）
python scripts/build_knowledge_base.py

# 4. 生产构建
npm run build
# → dist/
```

---

## AI 对话配置

1. 在 [Dify Cloud](https://cloud.dify.ai) 创建知识库聊天助手
2. 上传 `public/data/knowledge/` 中的文献 TXT 文件
3. 使用 `dify-chatbot-prompt.md` 作为系统提示词
4. 获取 API Key，填入 `src/ChatPanel.jsx` 中的 `DIFY_API_KEY`
5. 开发环境已配置 Vite 代理，生产环境需在 Nginx 中配置反向代理：

```nginx
location /api/dify/ {
    proxy_pass https://api.dify.ai/;
    proxy_ssl_server_name on;
}
```

---

## 数据来源

> 辽宁省楹联学会 编. (1991). *中国名胜古迹新楹联选萃*. 沈阳: 辽宁大学出版社. ISBN: 9787561013243.

知识库额外收录：
- 常江, 李文郑, 刘太品 编著. *中华对联鉴赏*. 四川辞书出版社, 2018.
- 曹林娣 著. *苏州园林匾额楹联鉴赏*. 华夏出版社, 1991.
- （清）吴石潜 缩摹. *明清名家楹联书法集粹*.

所有数字化副本的使用严格限于学术研究目的。

---

## 相关文档

- [项目特色与创新点](项目特色与创新点.md)
- [免责声明](免责声明.md)
- [Dify 智能体提示词](dify-chatbot-prompt.md)
