# 潜入水面之下

一个像潜水一样往下读的弗洛伊德精神分析网站：先讲理论（冰山、本我/自我/超我、防御机制、强迫性重复与修通、移情），再用这些理论理解一段真实的成长经历，最后一步步浮回水面。

在线访问：https://0use.net/freud-dive/

## 本地运行

零依赖，需要 Node.js 18 及以上：

```bash
npm start
```

然后打开 http://localhost:3000 。开发时可用 `npm run dev`，改动 `server.js` 会自动重启。

## 结构

```
public/
  index.html      页面
  css/style.css   样式
  js/main.js      动画与交互
server.js         本地静态服务器
.github/workflows/pages.yml   推送到 main 后自动部署到 GitHub Pages
```

本页用于科普和自助参考，不能代替专业的诊断和治疗。
