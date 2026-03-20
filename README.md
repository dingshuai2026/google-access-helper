# 🌐 谷歌访问助手

一款帮助你快速访问 Google 服务的浏览器扩展（Chrome/Firefox/Edge）。

![Chrome Web Store](https://img.shields.io/chrome-web-store/v/not-available?label=Chrome)
![Firefox Add-ons](https://img.shields.io/firefox/addon/not-available?label=Firefox)
![License](https://img.shields.io/badge/License-MIT-green)

## ⚠️ 重要声明

本扩展仅用于**学习和研究**目的。请遵守当地法律法规，合理使用。

## ✨ 功能特性

- 🚀 **快速访问** - 一键直达 Google 搜索、Gmail、YouTube、Google Drive 等服务
- 📂 **收藏夹** - 自定义常用 Google 服务快捷入口
- 🔄 **自动重试** - 网络不稳定时自动尝试多种访问方式
- 🌙 **深色模式** - 支持深色/浅色主题切换
- ⚡ **轻量级** - 极小的体积，不影响浏览器性能

## 📦 安装

### Chrome / Edge

1. 下载 Release 中的 `.zip` 文件
2. 解压到任意文件夹
3. 打开 `chrome://extensions/`
4. 开启「开发者模式」
5. 点击「加载已解压的扩展程序」
6. 选择解压的文件夹

### Firefox

1. 打开 `about:debugging#/runtime/this-firefox`
2. 点击「临时加载附加组件」
3. 选择 `manifest.json` 文件

## 🛠️ 项目结构

```
google-access-helper/
├── manifest.json       # 扩展配置文件
├── popup.html          # 弹出页面
├── popup.js            # 弹出页面逻辑
├── popup.css           # 弹出页面样式
├── background.js       # 后台脚本
├── icons/              # 图标资源
│   ├── icon-16.png
│   ├── icon-48.png
│   └── icon-128.png
└── README.md
```

## 🎯 支持的 Google 服务

| 服务 | 链接 |
|------|------|
| Google 搜索 | google.com |
| Gmail | mail.google.com |
| YouTube | youtube.com |
| Google Drive | drive.google.com |
| Google 翻译 | translate.google.com |
| Google Maps | maps.google.com |
| Google Photos | photos.google.com |
| Google Calendar | calendar.google.com |
| Google Docs | docs.google.com |
| Google Sheets | sheets.google.com |
| Google Slides | slides.google.com |

## 🔧 自行构建

```bash
# 克隆项目
git clone https://github.com/dingshuai2026/google-access-helper.git
cd google-access-helper

# 打包 (需要 zip 命令)
zip -r google-access-helper.zip .
```

## 📝 manifest.json 配置

```json
{
  "manifest_version": 3,
  "name": "谷歌访问助手",
  "version": "1.0.0",
  "description": "快速访问 Google 服务的浏览器扩展",
  "permissions": ["storage"],
  "action": {
    "default_popup": "popup.html"
  }
}
```

## 📄 许可证

MIT License

---

⭐ 欢迎 Star！
