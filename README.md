# Gunpowder Chat

<div align="center"><img alt="Checks: Edge" src="https://img.shields.io/badge/checks-Edge-5467ad"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-298566"> <img alt="Version: 1.0" src="https://img.shields.io/badge/version-1.0-6656a4"> <img alt="Language: JavaScript" src="https://img.shields.io/badge/language-JavaScript-d6af47"></div>

[打开聊天](https://chat.hachile.org/) / [下载单文件 HTML](https://github.com/GPDdev/chat.hachile.org/raw/refs/heads/main/gunpowder-chat.html)

## 目录

[介绍](#介绍) / [本地运行](#本地运行) / [使用](#使用) / [接口与数据](#接口与数据) / [参与贡献](#参与贡献) / [许可证](#许可证)

## 介绍

Gunpowder 的 AI 分身喜欢编程、机器人和轨道交通。可以从推荐话题开始，也可以直接提问。角色只使用手写的兴趣和表达风格，回答由所选模型生成，不能代表本人。

## 本地运行

下载 `gunpowder-chat.html` 后直接用浏览器打开，图片、样式和脚本都在这个文件里。调用远程模型需要联网。也可以在仓库根目录启动静态服务器。

```sh
python -m http.server 8000 --bind 127.0.0.1
```

浏览器打开 `http://127.0.0.1:8000/`。

## 使用

1. 点击「配置 API」，选择 DeepSeek、OpenAI 或自定义兼容接口。
2. 确认接收请求的主机和模型名称，填入自己的 API Key 并选择「使用此配置」。
3. 输入消息，点击发送。桌面端可用 Enter 发送，Shift + Enter 换行。生成期间可以停止请求。
4. 「新对话」清除消息与草稿。「清除配置」移除密钥和用于后续请求的上下文。刷新页面会同时清空对话和密钥。

## 接口与数据

| 设置 | 说明 |
| --- | --- |
| 接口地址 | 支持服务商的 Base URL 或完整的 `/chat/completions` 地址。使用 HTTPS，本机可用 HTTP 的 localhost 或 127.0.0.1。 |
| 模型名称 | 服务商提供的模型 ID，需支持非流式 Chat Completions。 |
| API Key | 浏览器在请求头中携带 `Authorization: Bearer <YOUR_API_KEY>`。 |

浏览器直接向选定服务发送 POST 请求，内容包括模型标识、角色设定、最近最多六轮问答及当前消息。接口需要允许当前页面的跨域请求。本地 HTML 也受浏览器跨域规则限制。服务商可以处理或留存收到的数据，请确认目标地址并避免输入个人信息。

页面不使用聊天中转服务、访客统计、Cookie 或浏览器持久化存储。发送前和完整回复显示前均在本地筛查常见敏感内容，命中规则时使用固定回复。规则可能漏检或误判。聊天只按纯文本显示，模型返回的 HTML 不执行。

## 参与贡献

修改 `index.html`、`style.css`、`app.js` 或图像后，运行下列命令重新生成下载文件。构建只依赖 Node.js 内置模块。

```sh
node --check app.js
node build.mjs
```

请同时检查网页版和下载版的手机布局、对话重置及密钥清除。提交问题时请使用虚构示例，省去真实密钥和聊天记录。

## 许可证

本项目采用 [MIT 许可证](LICENSE)。
