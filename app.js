// 全局变量
let currentPage = 'homePage';
let inventoryPage = 1;
let inventoryPageSize = 20;
let isLoadingInventory = false;
let hasMoreInventory = true;
let searchKeyword = '';

// 系统设置
let systemSettings = {
    syncFrequency: 'daily', // daily: 每日8:00, manual: 手动
    deadStockThreshold: 60, // 死货预警阈值：60/90/180天
    pushNotification: true, // 是否开启消息推送
    pushTime: '09:00', // 推送时间
    dataSource: 'api' // api: 镕皓API, csv: CSV导入
};

// 初始化应用
document.addEventListener('DOMContentLoaded', function() {
    // 加载本地存储的设置
    loadSettings();
    
    // 设置当前日期
    setCurrentDate();
    
    // 加载首页数据
    loadDashboardData();
    
    // 绑定事件监听器
    bindEventListeners();
    
    // 检查是否需要自动同步
    checkAutoSync();
});

// 加载本地存储的设置
function loadSettings() {
    const savedSettings = localStorage.getItem('systemSettings');
    if (savedSettings) {
        systemSettings = JSON.parse(savedSettings);
        
        // 更新UI
        document.getElementById('syncFrequency').value = systemSettings.syncFrequency;
        document.getElementById('deadStockThreshold').value = systemSettings.deadStockThreshold;
        document.getElementById('pushNotification').checked = systemSettings.pushNotification;
        document.getElementById('pushTime').value = systemSettings.pushTime;
        document.getElementById('dataSource').value = systemSettings.dataSource;
        
        // 根据推送设置显示/隐藏推送时间设置
        document.getElementById('pushTimeSetting').style.display = 
            systemSettings.pushNotification ? 'flex' : 'none';
        
        // 根据数据源类型显示/隐藏相应配置
        if (systemSettings.dataSource === 'api') {
            document.getElementById('apiConfig').style.display = 'flex';
            document.getElementById('csvConfig').style.display = 'none';
        } else {
            document.getElementById('apiConfig').style.display = 'none';
            document.getElementById('csvConfig').style.display = 'flex';
        }
    }
    
    // 更新死货预警阈值显示
    document.getElementById('deadStockThreshold').textContent = systemSettings.deadStockThreshold + '天无动销+临期';
}

// 设置当前日期
function setCurrentDate() {
    const now = new Date();
    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const day = now.getDate().toString().padStart(2, '0');
    document.getElementById('currentDate').textContent = `${year}年${month}月${day}日`;
}

// 绑定事件监听器
function bindEventListeners() {
    // 底部导航点击事件
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function() {
            const targetPage = this.getAttribute('data-page');
            switchPage(targetPage);
        });
    });
    
    // 同步按钮点击事件
    document.getElementById('syncBtn').addEventListener('click', syncData);
    
    // 搜索输入事件
    document.getElementById('searchInput').addEventListener('input', function(e) {
        searchKeyword = e.target.value;
        inventoryPage = 1;
        hasMoreInventory = true;
        document.getElementById('inventoryTableBody').innerHTML = '';
        loadInventoryData();
    });
    
    // 扫码按钮点击事件
    document.getElementById('scanBtn').addEventListener('click', scanCode);
    
    // 设置页面事件监听
    document.getElementById('pushNotification').addEventListener('change', function() {
        document.getElementById('pushTimeSetting').style.display = 
            this.checked ? 'flex' : 'none';
    });
    
    document.getElementById('dataSource').addEventListener('change', function() {
        if (this.value === 'api') {
            document.getElementById('apiConfig').style.display = 'flex';
            document.getElementById('csvConfig').style.display = 'none';
        } else {
            document.getElementById('apiConfig').style.display = 'none';
            document.getElementById('csvConfig').style.display = 'flex';
        }
    });
    
    // 保存设置按钮
    document.getElementById('saveSettingsBtn').addEventListener('click', saveSettings);
    
    // 恢复默认设置按钮
    document.getElementById('resetSettingsBtn').addEventListener('click', resetSettings);
    
    // API配置按钮
    document.getElementById('configureApiBtn').addEventListener('click', function() {
        document.getElementById('apiConfigModal').style.display = 'block';
    });
    
    // CSV配置按钮
    document.getElementById('configureCsvBtn').addEventListener('click', function() {
        document.getElementById('csvConfigModal').style.display = 'block';
    });
    
    // 关闭弹窗
    document.querySelectorAll('.close-modal, .close-modal-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.modal').forEach(modal => {
                modal.style.display = 'none';
            });
        });
    });
    
    // 保存API配置
    document.getElementById('saveApiConfigBtn').addEventListener('click', saveApiConfig);
    
    // 保存CSV配置
    document.getElementById('saveCsvConfigBtn').addEventListener('click', saveCsvConfig);
    
    // 库存表格滚动到底部加载更多
    document.getElementById('inventoryTableBody').addEventListener('scroll', function() {
        if (this.scrollTop + this.clientHeight >= this.scrollHeight - 50) {
            loadInventoryData();
        }
    });
}

// 切换页面
function switchPage(pageId) {
    // 隐藏所有页面
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // 显示目标页面
    document.getElementById(pageId).classList.add('active');
    
    // 更新导航栏状态
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-page') === pageId) {
            item.classList.add('active');
        }
    });
    
    currentPage = pageId;
    
    // 如果切换到库存页，加载库存数据
    if (pageId === 'inventoryPage') {
        inventoryPage = 1;
        hasMoreInventory = true;
        document.getElementById('inventoryTableBody').innerHTML = '';
        loadInventoryData();
    }
}

// 加载仪表盘数据
function loadDashboardData() {
    // 显示加载提示
    showLoading();
    
    // 模拟API请求
    setTimeout(() => {
        // 模拟数据
        const dashboardData = {
            todaySales: Math.floor(Math.random() * 100) + 50,
            yesterdaySales: Math.floor(Math.random() * 100) + 50,
            deadStockCount: Math.floor(Math.random() * 20) + 5,
            deadStockValue: Math.floor(Math.random() * 100000) + 50000,
            inventoryDays: Math.floor(Math.random() * 120) + 10,
            recommendedDays: 45
        };
        
        // 计算销售趋势
        const salesChange = dashboardData.yesterdaySales > 0 
            ? ((dashboardData.todaySales - dashboardData.yesterdaySales) / dashboardData.yesterdaySales * 100).toFixed(1)
            : 0;
        
        // 确定库存状态
        let inventoryStatus = 'good';
        let inventoryStatusText = '正常';
        if (dashboardData.inventoryDays > 90) {
            inventoryStatus = 'danger';
            inventoryStatusText = '过高';
        } else if (dashboardData.inventoryDays > 45) {
            inventoryStatus = 'warning';
            inventoryStatusText = '偏高';
        }
        
        // 更新UI
        document.getElementById('todaySales').textContent = dashboardData.todaySales;
        document.getElementById('yesterdaySales').textContent = dashboardData.yesterdaySales;
        document.getElementById('salesChange').textContent = Math.abs(salesChange);
        
        const salesTrendElement = document.getElementById('salesTrend');
        if (salesChange >= 0) {
            salesTrendElement.innerHTML = '<i class="fas fa-arrow-up"></i> ' + Math.abs(salesChange) + '%';
            salesTrendElement.classList.remove('down');
        } else {
            salesTrendElement.innerHTML = '<i class="fas fa-arrow-down"></i> ' + Math.abs(salesChange) + '%';
            salesTrendElement.classList.add('down');
        }
        
        document.getElementById('deadStockCount').textContent = dashboardData.deadStockCount;
        document.getElementById('deadStockValue').textContent = dashboardData.deadStockValue.toFixed(2);
        
        const inventoryDaysElement = document.getElementById('inventoryDays');
        inventoryDaysElement.textContent = dashboardData.inventoryDays;
        inventoryDaysElement.className = 'big-number ' + inventoryStatus;
        
        document.getElementById('recommendedDays').textContent = dashboardData.recommendedDays;
        document.getElementById('inventoryStatus').textContent = inventoryStatusText;
        document.getElementById('inventoryStatus').className = 'status ' + inventoryStatus;
        
        // 隐藏加载提示
        hideLoading();
    }, 1000);
}

// 加载库存数据
function loadInventoryData() {
    if (isLoadingInventory || !hasMoreInventory) return;
    
    isLoadingInventory = true;
    
    // 显示加载提示
    document.getElementById('inventoryLoading').style.display = 'block';
    
    // 模拟API请求
    setTimeout(() => {
        // 模拟数据
        const mockInventoryData = [];
        const itemCount = Math.min(inventoryPageSize, Math.floor(Math.random() * 10) + 5);
        
        for (let i = 0; i < itemCount; i++) {
            const isDeadStock = Math.random() > 0.7;
            const quantity = Math.floor(Math.random() * 500) + 10;
            const dailySales = Math.floor(Math.random() * 10) + 1;
            
            mockInventoryData.push({
                id: `item-${inventoryPage}-${i}`,
                sku: `SKU${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
                name: `骨科产品${Math.floor(Math.random() * 100)}`,
                totalStock: quantity,
                realSales: dailySales * 30, // 月销售量
                isDeadStock: isDeadStock,
                suggestedRestock: isDeadStock ? 0 : Math.max(0, Math.ceil(45 * dailySales - quantity))
            });
        }
        
        // 渲染库存数据
        renderInventoryData(mockInventoryData);
        
        // 更新分页状态
        inventoryPage++;
        if (itemCount < inventoryPageSize || inventoryPage > 5) {
            hasMoreInventory = false;
            document.getElementById('inventoryNoMore').style.display = 'block';
        } else {
            document.getElementById('inventoryNoMore').style.display = 'none';
        }
        
        // 隐藏加载提示
        document.getElementById('inventoryLoading').style.display = 'none';
        isLoadingInventory = false;
    }, 800);
}

// 渲染库存数据
function renderInventoryData(data) {
    const tableBody = document.getElementById('inventoryTableBody');
    
    data.forEach(item => {
        const row = document.createElement('div');
        row.className = 'table-row';
        
        row.innerHTML = `
            <div class="cell sku-cell">
                <div class="sku-name">${item.sku}</div>
                <div class="sku-desc">${item.name}</div>
            </div>
            <div class="cell">${item.totalStock}</div>
            <div class="cell">${item.realSales}</div>
            <div class="cell">
                <span class="deadstock-tag ${item.isDeadStock ? 'dead' : 'normal'}">
                    ${item.isDeadStock ? '死货' : '正常'}
                </span>
            </div>
            <div class="cell">${item.suggestedRestock}</div>
        `;
        
        tableBody.appendChild(row);
    });
}

// 同步数据
function syncData() {
    showLoading('同步中...');
    
    // 模拟API请求
    setTimeout(() => {
        // 同步成功后重新加载数据
        loadDashboardData();
        
        // 如果当前在库存页，也重新加载库存数据
        if (currentPage === 'inventoryPage') {
            inventoryPage = 1;
            hasMoreInventory = true;
            document.getElementById('inventoryTableBody').innerHTML = '';
            loadInventoryData();
        }
        
        hideLoading();
        showToast('数据同步成功');
        
        // 更新最后同步时间
        localStorage.setItem('lastSyncTime', new Date().toISOString());
    }, 2000);
}

// 扫码
function scanCode() {
    // 在实际应用中，这里应该调用设备的摄像头进行扫码
    // 这里模拟扫码结果
    const mockScanResult = 'SKU1234';
    
    document.getElementById('searchInput').value = mockScanResult;
    searchKeyword = mockScanResult;
    inventoryPage = 1;
    hasMoreInventory = true;
    document.getElementById('inventoryTableBody').innerHTML = '';
    loadInventoryData();
    
    showToast(`扫码结果: ${mockScanResult}`);
}

// 保存设置
function saveSettings() {
    // 获取设置值
    systemSettings.syncFrequency = document.getElementById('syncFrequency').value;
    systemSettings.deadStockThreshold = parseInt(document.getElementById('deadStockThreshold').value);
    systemSettings.pushNotification = document.getElementById('pushNotification').checked;
    systemSettings.pushTime = document.getElementById('pushTime').value;
    systemSettings.dataSource = document.getElementById('dataSource').value;
    
    // 保存到本地存储
    localStorage.setItem('systemSettings', JSON.stringify(systemSettings));
    
    // 更新死货预警阈值显示
    document.getElementById('deadStockThreshold').textContent = systemSettings.deadStockThreshold + '天无动销+临期';
    
    showToast('设置已保存');
    
    // 如果开启了消息推送，请求通知权限
    if (systemSettings.pushNotification && 'Notification' in window) {
        Notification.requestPermission();
    }
}

// 恢复默认设置
function resetSettings() {
    if (confirm('确定要恢复默认设置吗？')) {
        // 默认设置
        systemSettings = {
            syncFrequency: 'daily',
            deadStockThreshold: 60,
            pushNotification: true,
            pushTime: '09:00',
            dataSource: 'api'
        };
        
        // 保存到本地存储
        localStorage.setItem('systemSettings', JSON.stringify(systemSettings));
        
        // 重新加载设置
        loadSettings();
        
        showToast('已恢复默认设置');
    }
}

// 保存API配置
function saveApiConfig() {
    const apiUrl = document.getElementById('apiUrl').value;
    const apiKey = document.getElementById('apiKey').value;
    const apiSecret = document.getElementById('apiSecret').value;
    
    if (!apiUrl || !apiKey || !apiSecret) {
        showToast('请填写完整的API配置信息');
        return;
    }
    
    // 保存API配置
    const apiConfig = {
        url: apiUrl,
        key: apiKey,
        secret: apiSecret
    };
    
    localStorage.setItem('apiConfig', JSON.stringify(apiConfig));
    
    // 关闭弹窗
    document.getElementById('apiConfigModal').style.display = 'none';
    
    showToast('API配置已保存');
}

// 保存CSV配置
function saveCsvConfig() {
    const csvFile = document.getElementById('csvFile').files[0];
    const skuField = document.getElementById('skuField').value;
    const nameField = document.getElementById('nameField').value;
    const quantityField = document.getElementById('quantityField').value;
    
    if (!csvFile) {
        showToast('请选择CSV文件');
        return;
    }
    
    if (!skuField || !nameField || !quantityField) {
        showToast('请填写完整的字段映射信息');
        return;
    }
    
    // 保存CSV配置
    const csvConfig = {
        skuField,
        nameField,
        quantityField
    };
    
    localStorage.setItem('csvConfig', JSON.stringify(csvConfig));
    
    // 读取并处理CSV文件
    const reader = new FileReader();
    reader.onload = function(e) {
        const csvData = e.target.result;
        // 这里应该添加CSV解析逻辑
        // 由于是示例，我们只显示成功消息
        
        // 关闭弹窗
        document.getElementById('csvConfigModal').style.display = 'none';
        
        showToast('CSV配置已保存');
    };
    reader.readAsText(csvFile);
}

// 检查是否需要自动同步
function checkAutoSync() {
    const lastSyncTime = localStorage.getItem('lastSyncTime');
    
    if (systemSettings.syncFrequency === 'daily') {
        const now = new Date();
        const lastSync = lastSyncTime ? new Date(lastSyncTime) : null;
        
        // 如果是早上8点后且今天还没有同步过，则自动同步
        if (now.getHours() >= 8 && (!lastSync || lastSync.toDateString() !== now.toDateString())) {
            syncData();
        }
    }
}

// 显示加载提示
function showLoading(text = '加载中...') {
    document.getElementById('loadingOverlay').style.display = 'flex';
    document.querySelector('.loading-text').textContent = text;
}

// 隐藏加载提示
function hideLoading() {
    document.getElementById('loadingOverlay').style.display = 'none';
}

// 显示提示消息
function showToast(message, duration = 3000) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

// 检查并请求通知权限
function checkNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
    }
}

// 发送通知
function sendNotification(title, options) {
    if ('Notification' in window && Notification.permission === 'granted') {
        return new Notification(title, options);
    }
    return null;
}

// 模拟定时推送死货Top10
function scheduleDeadStockNotification() {
    if (!systemSettings.pushNotification) return;
    
    const [hours, minutes] = systemSettings.pushTime.split(':').map(Number);
    const now = new Date();
    
    // 计算到下次推送时间的毫秒数
    let nextNotification = new Date();
    nextNotification.setHours(hours, minutes, 0, 0);
    
    // 如果今天的推送时间已经过了，则设置为明天
    if (nextNotification <= now) {
        nextNotification.setDate(nextNotification.getDate() + 1);
    }
    
    const timeUntilNotification = nextNotification - now;
    
    // 设置定时器
    setTimeout(() => {
        // 发送通知
        sendNotification('死货预警', {
            body: '今日死货Top10已更新，请及时处理',
            icon: '/favicon.ico'
        });
        
        // 设置第二天的定时器
        scheduleDeadStockNotification();
    }, timeUntilNotification);
}

// 初始化时检查通知权限
checkNotificationPermission();

// 初始化时设置定时推送
scheduleDeadStockNotification();