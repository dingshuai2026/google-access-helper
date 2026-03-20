// 谷歌访问助手 - 弹出页面逻辑

document.addEventListener('DOMContentLoaded', async () => {
    // 初始化主题
    await initTheme();
    
    // 初始化自定义链接
    await initCustomLinks();
    
    // 绑定事件
    bindEvents();
});

// 初始化主题
async function initTheme() {
    const { theme } = await chrome.storage.local.get('theme');
    const savedTheme = theme || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

// 更新主题图标
function updateThemeIcon(theme) {
    const themeToggle = document.getElementById('themeToggle');
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// 切换主题
async function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    updateThemeIcon(newTheme);
    
    await chrome.storage.local.set({ theme: newTheme });
}

// 初始化自定义链接
async function initCustomLinks() {
    const { customLinks = [] } = await chrome.storage.local.get('customLinks');
    renderCustomLinks(customLinks);
}

// 渲染自定义链接
function renderCustomLinks(links) {
    const list = document.getElementById('customLinksList');
    list.innerHTML = '';
    
    links.forEach((link, index) => {
        const item = document.createElement('div');
        item.className = 'custom-link-item';
        item.innerHTML = `
            <span onclick="openUrl('${link.url}')">${link.name}</span>
            <button class="remove-btn" data-index="${index}">×</button>
        `;
        list.appendChild(item);
    });
    
    // 绑定删除事件
    list.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            removeCustomLink(parseInt(btn.dataset.index));
        });
    });
}

// 添加自定义链接
async function addCustomLink() {
    const nameInput = document.getElementById('customName');
    const urlInput = document.getElementById('customUrl');
    
    const name = nameInput.value.trim();
    let url = urlInput.value.trim();
    
    if (!name || !url) {
        alert('请输入名称和 URL');
        return;
    }
    
    // 自动添加 https://
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'https://' + url;
    }
    
    const { customLinks = [] } = await chrome.storage.local.get('customLinks');
    customLinks.push({ name, url });
    await chrome.storage.local.set({ customLinks });
    
    renderCustomLinks(customLinks);
    
    // 清空输入
    nameInput.value = '';
    urlInput.value = '';
}

// 删除自定义链接
async function removeCustomLink(index) {
    const { customLinks = [] } = await chrome.storage.local.get('customLinks');
    customLinks.splice(index, 1);
    await chrome.storage.local.set({ customLinks });
    renderCustomLinks(customLinks);
}

// 打开 URL
function openUrl(url) {
    chrome.tabs.create({ url });
}

// 搜索
function search() {
    const query = document.getElementById('searchInput').value.trim();
    if (query) {
        const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
        openUrl(searchUrl);
    }
}

// 绑定事件
function bindEvents() {
    // 主题切换
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    
    // 搜索
    document.getElementById('searchBtn').addEventListener('click', search);
    document.getElementById('searchInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') search();
    });
    
    // 服务卡片点击
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('click', () => {
            const url = card.dataset.url;
            openUrl(url);
        });
    });
    
    // 添加自定义链接
    document.getElementById('addCustomBtn').addEventListener('click', addCustomLink);
    document.getElementById('customUrl').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addCustomLink();
    });
}
