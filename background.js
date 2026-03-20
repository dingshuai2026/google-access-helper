// 谷歌访问助手 - 后台脚本

// 监听扩展安装或更新
chrome.runtime.onInstalled.addListener(() => {
    console.log('谷歌访问助手已安装');
    
    // 初始化默认数据
    chrome.storage.local.set({
        theme: 'light',
        customLinks: [
            { name: 'Google Search', url: 'https://www.google.com' },
            { name: 'Google Translate', url: 'https://translate.google.com' },
            { name: 'Google Maps', url: 'https://maps.google.com' }
        ]
    });
});

// 监听浏览器启动
chrome.runtime.onStartup.addListener(() => {
    console.log('谷歌访问助手已启动');
});

// 监听消息
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    console.log('收到消息:', message);
    
    if (message.action === 'getSettings') {
        chrome.storage.local.get(['theme', 'customLinks'], (data) => {
            sendResponse(data);
        });
        return true; // 异步响应
    }
    
    return false;
});

// 创建右键菜单
chrome.contextMenus.create({
    id: 'searchGoogle',
    title: '使用 Google 搜索 "%s"',
    contexts: ['selection'],
});

// 右键菜单点击事件
chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId === 'searchGoogle' && info.selectionText) {
        const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(info.selectionText)}`;
        chrome.tabs.create({ url: searchUrl });
    }
});
