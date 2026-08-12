# Codex 实践营

一款纯前端、可离线、可安装的中文 Codex 实践培训 PWA。

## 本地预览

在本目录启动任意静态服务器，例如：

```powershell
python -m http.server 8080
```

浏览器打开 `http://localhost:8080`。Service Worker 和安装功能需要 HTTPS 或 localhost，不能直接双击 HTML 使用完整功能。

## 部署与手机安装

将整个目录部署到任意 HTTPS 静态托管服务。在手机浏览器打开网址：

- Android / Chrome：菜单 → “安装应用”或“添加到主屏幕”
- iPhone / Safari：分享 → “添加到主屏幕”

学习进度存储于浏览器本地，不会上传。

## 内容依据

课程结构参考 OpenAI 官方 Codex 文档与用例，实际界面功能、可用模型和账户权限可能随版本更新，请以官方文档为准。

- https://developers.openai.com/codex/
- https://developers.openai.com/codex/use-cases
