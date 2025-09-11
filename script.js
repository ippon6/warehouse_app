// 页面导航历史
let pageHistory = [];
let currentPage = 'inventory';

// 页面初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // 初始化底部导航
    initBottomNavigation();
    
    // 初始化库存健康仪表盘
    drawHealthGauge();
    
    // 初始化时间选择器
    initTimeSelector();
    
    // 初始化搜索功能
    initSearch();
    
    // 显示默认页面
    showPage('inventory-page');
}

// 底部导航初始化
function initBottomNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        // 移除可能存在的旧事件监听器
        const newItem = item.cloneNode(true);
        item.parentNode.replaceChild(newItem, item);
        
        // 添加新的事件监听器
        newItem.addEventListener('click', function() {
            const page = this.getAttribute('data-page');
            switchMainPage(page);
        });
    });
}

// 主页面切换
function switchMainPage(page) {
    // 验证页面参数
    if (!page || typeof page !== 'string') {
        console.error('无效的页面参数:', page);
        return;
    }
    
    // 更新导航状态
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    const targetNavItem = document.querySelector(`[data-page="${page}"]`);
    if (!targetNavItem) {
        console.error('找不到对应的导航项:', page);
        return;
    }
    targetNavItem.classList.add('active');
    
    // 显示对应页面
    showPage(page + '-page');
    currentPage = page;
    pageHistory = []; // 重置历史，主页面不需要返回按钮
    
    // 隐藏客户分析页面的返回按钮（因为它是主页面）
    const customerBackBtn = document.querySelector('#customer-page .back-btn');
    if (customerBackBtn) {
        customerBackBtn.style.display = 'none';
    }
}

// 显示页面
function showPage(pageId) {
    // 隐藏所有页面
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // 显示目标页面
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

// 常量定义
const CONSTANTS = {
    HEALTH_GAUGE: {
        RADIUS: 80,
        LINE_WIDTH: 20,
        COLORS: {
            BACKGROUND: '#f0f0f0',
            GOOD: '#34C759',
            WARNING: '#FF9500',
            DANGER: '#FF3B30'
        },
        THRESHOLDS: {
            GOOD: 70,
            WARNING: 40
        }
    },
    CHART: {
        PADDING: 40,
        LINE_WIDTH: 2,
        COLORS: {
            AXIS: '#d3d3d3',
            QUANTITY: '#007AFF',
            AMOUNT: '#FF9500'
        }
    },
    DEFAULT_TIME_RANGE: 'month'
};

// 绘制库存健康仪表盘
function drawHealthGauge() {
    const canvas = document.getElementById('healthGauge');
    if (!canvas) {
        console.warn('健康仪表盘画布元素未找到');
        return;
    }
    
    try {
        const ctx = canvas.getContext('2d');
        if (!ctx) {
            console.error('无法获取画布上下文');
            return;
        }
        
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const { RADIUS, LINE_WIDTH, COLORS, THRESHOLDS } = CONSTANTS.HEALTH_GAUGE;
        const healthValue = 80; // 健康值
        
        // 清除画布
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // 绘制背景圆环
        ctx.beginPath();
        ctx.arc(centerX, centerY, RADIUS, 0, 2 * Math.PI);
        ctx.strokeStyle = COLORS.BACKGROUND;
        ctx.lineWidth = LINE_WIDTH;
        ctx.stroke();
        
        // 绘制健康状态圆环
        const startAngle = -Math.PI / 2; // 从顶部开始
        const endAngle = startAngle + (2 * Math.PI * healthValue / 100);
        
        // 根据健康值选择颜色
        let color;
        if (healthValue >= THRESHOLDS.GOOD) {
            color = COLORS.GOOD;
        } else if (healthValue >= THRESHOLDS.WARNING) {
            color = COLORS.WARNING;
        } else {
            color = COLORS.DANGER;
        }
        
        ctx.beginPath();
        ctx.arc(centerX, centerY, RADIUS, startAngle, endAngle);
        ctx.strokeStyle = color;
        ctx.lineWidth = LINE_WIDTH;
        ctx.lineCap = 'round';
        ctx.stroke();
    } catch (error) {
        console.error('绘制健康仪表盘时发生错误:', error);
        // 显示错误提示
        const gaugeContainer = document.querySelector('.gauge-container');
        if (gaugeContainer) {
            gaugeContainer.innerHTML = '<div style="color: #FF3B30; text-align: center; padding: 20px;">图表加载失败</div>';
        }
    }
}

// 获取时间范围数据
function getTimeRangeData() {
    return {
        'week': [
            { name: '客户A', sales: '150件' },
            { name: '客户B', sales: '120件' },
            { name: '客户C', sales: '100件' },
            { name: '客户D', sales: '90件' },
            { name: '客户E', sales: '80件' }
        ],
        'month': [
            { name: '客户X', sales: '600件' },
            { name: '客户Y', sales: '580件' },
            { name: '客户Z', sales: '560件' },
            { name: '客户Alpha', sales: '500件' },
            { name: '客户Beta', sales: '450件' },
            { name: '客户Gamma', sales: '400件' },
            { name: '客户Delta', sales: '380件' },
            { name: '客户Epsilon', sales: '360件' },
            { name: '客户Zeta', sales: '340件' },
            { name: '客户Eta', sales: '320件' },
            { name: '客户Theta', sales: '300件' },
            { name: '客户Iota', sales: '280件' },
            { name: '客户Kappa', sales: '260件' }
        ],
        'quarter': [
            { name: '客户X', sales: '1800件' },
            { name: '客户Y', sales: '1740件' },
            { name: '客户Z', sales: '1680件' },
            { name: '客户Alpha', sales: '1500件' },
            { name: '客户Beta', sales: '1350件' },
            { name: '客户Gamma', sales: '1200件' },
            { name: '客户Delta', sales: '1140件' },
            { name: '客户Epsilon', sales: '1080件' },
            { name: '客户Zeta', sales: '1020件' },
            { name: '客户Eta', sales: '960件' },
            { name: '客户Theta', sales: '900件' },
            { name: '客户Iota', sales: '840件' },
            { name: '客户Kappa', sales: '780件' }
        ],
        'year': [
            { name: '客户X', sales: '7200件' },
            { name: '客户Y', sales: '6960件' },
            { name: '客户Z', sales: '6720件' },
            { name: '客户Alpha', sales: '6000件' },
            { name: '客户Beta', sales: '5400件' },
            { name: '客户Gamma', sales: '4800件' },
            { name: '客户Delta', sales: '4560件' },
            { name: '客户Epsilon', sales: '4320件' },
            { name: '客户Zeta', sales: '4080件' },
            { name: '客户Eta', sales: '3840件' },
            { name: '客户Theta', sales: '3600件' },
            { name: '客户Iota', sales: '3360件' },
            { name: '客户Kappa', sales: '3120件' }
        ]
    };
}

// 时间选择器初始化
function initTimeSelector() {
    const timeSelector = document.getElementById('timeRange');
    if (timeSelector) {
        timeSelector.addEventListener('change', function() {
            updateCustomerData(this.value);
        });
    }
}

// 更新客户数据
function updateCustomerData(timeRange) {
    // 验证时间范围参数
    if (!timeRange || typeof timeRange !== 'string') {
        console.error('无效的时间范围参数:', timeRange);
        timeRange = CONSTANTS.DEFAULT_TIME_RANGE; // 使用常量默认值
    }
    
    // 模拟不同时间范围的数据
    const data = getTimeRangeData();
    
    const customerContainer = document.querySelector('.top-customers');
    if (customerContainer && data[timeRange]) {
        customerContainer.innerHTML = '';
        data[timeRange].forEach(customer => {
            try {
                const customerCard = document.createElement('div');
                customerCard.className = 'customer-card';
                customerCard.onclick = () => showCustomerDetail(customer.name);
                
                // 创建客户名称元素
                const nameDiv = document.createElement('div');
                nameDiv.className = 'customer-name';
                nameDiv.textContent = customer.name; // 使用textContent防止XSS
                
                // 创建销量元素
                const salesDiv = document.createElement('div');
                salesDiv.className = 'customer-sales';
                salesDiv.textContent = `销量：${customer.sales}`; // 使用textContent防止XSS
                
                customerCard.appendChild(nameDiv);
                customerCard.appendChild(salesDiv);
                customerContainer.appendChild(customerCard);
            } catch (error) {
                console.error('创建客户卡片时发生错误:', error, customer);
            }
        });
    }
}

// 搜索功能初始化
function initSearch() {
    const searchInput = document.getElementById('customerSearch');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            filterCustomers(this.value);
        });
    }
}

// 过滤客户列表
function filterCustomers(searchTerm) {
    // 验证搜索词参数
    if (typeof searchTerm !== 'string') {
        console.warn('搜索词必须是字符串类型:', searchTerm);
        searchTerm = ''; // 使用空字符串作为默认值
    }
    
    const customerItems = document.querySelectorAll('.customer-item');
    if (customerItems.length === 0) {
        console.warn('未找到客户列表项');
        return;
    }
    
    customerItems.forEach(item => {
        try {
            const customerName = item.textContent ? item.textContent.toLowerCase() : '';
            const searchTermLower = searchTerm.toLowerCase();
            
            if (customerName.includes(searchTermLower)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        } catch (error) {
            console.error('过滤客户时发生错误:', error, item);
            // 出错时默认显示该项
            item.style.display = 'block';
        }
    });
}

// 显示死货详情
function showDeadStockDetail() {
    pageHistory.push(currentPage + '-page');
    showPage('dead-stock-detail');
}

// 显示缺货详情
function showLowStockDetail() {
    pageHistory.push(currentPage + '-page');
    showPage('low-stock-detail');
}

// 显示客户列表
function showCustomerList() {
    pageHistory.push(currentPage + '-page');
    showPage('customer-list');
}

// 显示客户详情
function showCustomerDetail(customerName) {
    // 验证客户名称参数
    if (!customerName || typeof customerName !== 'string') {
        console.error('无效的客户名称参数:', customerName);
        return;
    }
    
    pageHistory.push('customer-list');
    const customerNameElement = document.getElementById('customerName');
    if (customerNameElement) {
        customerNameElement.textContent = customerName;
    }
    showPage('customer-detail');
    
    // 更新常购品种表格数据
    updateCustomerProducts(customerName);
    
    // 绘制需求量趋势图
    drawTrendChart();
}

// 更新客户常购品种数据
function updateCustomerProducts(customerName) {
    // 验证客户名称参数
    if (!customerName || typeof customerName !== 'string') {
        console.error('无效的客户名称参数:', customerName);
        return;
    }
    
    // 根据客户名称生成不同的产品数据
    const productData = getCustomerProductData(customerName);
    
    const tbody = document.querySelector('#customer-detail .detail-table tbody');
    if (tbody && productData) {
        tbody.innerHTML = '';
        productData.forEach(product => {
            try {
                const row = document.createElement('tr');
                
                // 创建产品型号单元格
                const modelCell = document.createElement('td');
                modelCell.textContent = product.model; // 使用textContent防止XSS
                
                // 创建月销量单元格
                const monthlyCell = document.createElement('td');
                monthlyCell.textContent = product.monthly; // 使用textContent防止XSS
                
                // 创建季度销量单元格
                const quarterlyCell = document.createElement('td');
                quarterlyCell.textContent = product.quarterly; // 使用textContent防止XSS
                
                row.appendChild(modelCell);
                row.appendChild(monthlyCell);
                row.appendChild(quarterlyCell);
                tbody.appendChild(row);
            } catch (error) {
                console.error('创建产品行时发生错误:', error, product);
            }
        });
    }
}

// 获取客户产品数据
function getCustomerProductData(customerName) {
    // 验证客户名称参数
    if (!customerName || typeof customerName !== 'string') {
        console.error('无效的客户名称参数:', customerName);
        // 返回默认数据
        return [
            { model: '产品型号D001', monthly: '120件', quarterly: '360件' },
            { model: '产品型号E002', monthly: '180件', quarterly: '540件' },
            { model: '产品型号F003', monthly: '90件', quarterly: '270件' }
        ];
    }
    
    const productDatabase = {
        '客户A': [
            { model: '产品型号A001', monthly: '150件', quarterly: '450件' },
            { model: '产品型号B002', monthly: '200件', quarterly: '600件' },
            { model: '产品型号C003', monthly: '100件', quarterly: '300件' }
        ],
        '客户B': [
            { model: '产品型号B001', monthly: '180件', quarterly: '540件' },
            { model: '产品型号B002', monthly: '220件', quarterly: '660件' },
            { model: '产品型号B003', monthly: '160件', quarterly: '480件' }
        ],
        '客户C': [
            { model: '产品型号C001', monthly: '140件', quarterly: '420件' },
            { model: '产品型号C002', monthly: '190件', quarterly: '570件' },
            { model: '产品型号C003', monthly: '110件', quarterly: '330件' }
        ],
        '客户D': [
            { model: '产品型号D001', monthly: '170件', quarterly: '510件' },
            { model: '产品型号D002', monthly: '130件', quarterly: '390件' },
            { model: '产品型号D003', monthly: '200件', quarterly: '600件' }
        ],
        '客户E': [
            { model: '产品型号E001', monthly: '160件', quarterly: '480件' },
            { model: '产品型号E002', monthly: '210件', quarterly: '630件' },
            { model: '产品型号E003', monthly: '120件', quarterly: '360件' }
        ],
        '客户F': [
            { model: '产品型号F001', monthly: '145件', quarterly: '435件' },
            { model: '产品型号F002', monthly: '175件', quarterly: '525件' },
            { model: '产品型号F003', monthly: '155件', quarterly: '465件' }
        ],
        '客户G': [
            { model: '产品型号G001', monthly: '135件', quarterly: '405件' },
            { model: '产品型号G002', monthly: '165件', quarterly: '495件' },
            { model: '产品型号G003', monthly: '185件', quarterly: '555件' }
        ],
        '客户H': [
            { model: '产品型号H001', monthly: '125件', quarterly: '375件' },
            { model: '产品型号H002', monthly: '195件', quarterly: '585件' },
            { model: '产品型号H003', monthly: '145件', quarterly: '435件' }
        ],
        '客户I': [
            { model: '产品型号I001', monthly: '115件', quarterly: '345件' },
            { model: '产品型号I002', monthly: '185件', quarterly: '555件' },
            { model: '产品型号I003', monthly: '135件', quarterly: '405件' }
        ],
        '客户J': [
            { model: '产品型号J001', monthly: '105件', quarterly: '315件' },
            { model: '产品型号J002', monthly: '175件', quarterly: '525件' },
            { model: '产品型号J003', monthly: '125件', quarterly: '375件' }
        ],
        '客户X': [
            { model: '产品型号X001', monthly: '600件', quarterly: '1800件' },
            { model: '产品型号X002', monthly: '550件', quarterly: '1650件' },
            { model: '产品型号X003', monthly: '650件', quarterly: '1950件' }
        ],
        '客户Y': [
            { model: '产品型号Y001', monthly: '580件', quarterly: '1740件' },
            { model: '产品型号Y002', monthly: '520件', quarterly: '1560件' },
            { model: '产品型号Y003', monthly: '620件', quarterly: '1860件' }
        ],
        '客户Z': [
            { model: '产品型号Z001', monthly: '560件', quarterly: '1680件' },
            { model: '产品型号Z002', monthly: '500件', quarterly: '1500件' },
            { model: '产品型号Z003', monthly: '600件', quarterly: '1800件' }
        ],
        '客户Alpha': [
            { model: '产品型号X100', monthly: '500件', quarterly: '1500件' },
            { model: '产品型号Y200', monthly: '300件', quarterly: '900件' },
            { model: '产品型号Z300', monthly: '400件', quarterly: '1200件' }
        ],
        '客户Beta': [
            { model: '产品型号B100', monthly: '450件', quarterly: '1350件' },
            { model: '产品型号B200', monthly: '250件', quarterly: '750件' },
            { model: '产品型号B300', monthly: '350件', quarterly: '1050件' }
        ],
        '客户Gamma': [
            { model: '产品型号G100', monthly: '400件', quarterly: '1200件' },
            { model: '产品型号G200', monthly: '200件', quarterly: '600件' },
            { model: '产品型号G300', monthly: '300件', quarterly: '900件' }
        ],
        '客户Delta': [
            { model: '产品型号D100', monthly: '380件', quarterly: '1140件' },
            { model: '产品型号D200', monthly: '320件', quarterly: '960件' },
            { model: '产品型号D300', monthly: '420件', quarterly: '1260件' }
        ],
        '客户Epsilon': [
            { model: '产品型号E100', monthly: '360件', quarterly: '1080件' },
            { model: '产品型号E200', monthly: '280件', quarterly: '840件' },
            { model: '产品型号E300', monthly: '340件', quarterly: '1020件' }
        ],
        '客户Zeta': [
            { model: '产品型号Z100', monthly: '340件', quarterly: '1020件' },
            { model: '产品型号Z200', monthly: '260件', quarterly: '780件' },
            { model: '产品型号Z300', monthly: '380件', quarterly: '1140件' }
        ],
        '客户Eta': [
            { model: '产品型号E100', monthly: '320件', quarterly: '960件' },
            { model: '产品型号E200', monthly: '240件', quarterly: '720件' },
            { model: '产品型号E300', monthly: '360件', quarterly: '1080件' }
        ],
        '客户Theta': [
            { model: '产品型号T100', monthly: '300件', quarterly: '900件' },
            { model: '产品型号T200', monthly: '220件', quarterly: '660件' },
            { model: '产品型号T300', monthly: '280件', quarterly: '840件' }
        ],
        '客户Iota': [
            { model: '产品型号I100', monthly: '280件', quarterly: '840件' },
            { model: '产品型号I200', monthly: '200件', quarterly: '600件' },
            { model: '产品型号I300', monthly: '260件', quarterly: '780件' }
        ],
        '客户Kappa': [
            { model: '产品型号K100', monthly: '260件', quarterly: '780件' },
            { model: '产品型号K200', monthly: '180件', quarterly: '540件' },
            { model: '产品型号K300', monthly: '240件', quarterly: '720件' }
        ]
    };
    
    // 如果没有特定数据，返回默认数据
    return productDatabase[customerName] || [
        { model: '产品型号D001', monthly: '120件', quarterly: '360件' },
        { model: '产品型号E002', monthly: '180件', quarterly: '540件' },
        { model: '产品型号F003', monthly: '90件', quarterly: '270件' }
    ];
}

// 返回上一页
function goBack() {
    if (pageHistory.length > 0) {
        const previousPage = pageHistory.pop();
        showPage(previousPage);
        
        // 如果返回到主页面，更新底部导航状态
        if (previousPage === 'inventory-page' || previousPage === 'customer-page') {
            const page = previousPage.replace('-page', '');
            switchMainPage(page);
        }
    }
}

// 绘制需求量趋势图
function drawTrendChart() {
    const canvas = document.getElementById('trendChart');
    if (!canvas) {
        console.warn('趋势图画布元素未找到');
        return;
    }
    
    try {
        const ctx = canvas.getContext('2d');
        if (!ctx) {
            console.error('无法获取趋势图画布上下文');
            return;
        }
        
        // 模拟数据
        const months = ['1月', '2月', '3月', '4月', '5月', '6月'];
        const quantities = [100, 120, 90, 150, 180, 200];
        const amounts = [50000, 60000, 45000, 75000, 90000, 100000];
        
        // 清除画布
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const { PADDING, LINE_WIDTH, COLORS } = CONSTANTS.CHART;
        const chartWidth = canvas.width - 2 * PADDING;
        const chartHeight = canvas.height - 2 * PADDING;
        
        // 绘制坐标轴
        ctx.strokeStyle = COLORS.AXIS;
        ctx.lineWidth = 1;
        
        // X轴
        ctx.beginPath();
        ctx.moveTo(PADDING, canvas.height - PADDING);
        ctx.lineTo(canvas.width - PADDING, canvas.height - PADDING);
        ctx.stroke();
        
        // Y轴
        ctx.beginPath();
        ctx.moveTo(PADDING, PADDING);
        ctx.lineTo(PADDING, canvas.height - PADDING);
        ctx.stroke();
        
        // 绘制数量折线（蓝色）
        const maxQuantity = Math.max(...quantities);
        if (maxQuantity > 0) {
            ctx.strokeStyle = COLORS.QUANTITY;
            ctx.lineWidth = LINE_WIDTH;
            ctx.beginPath();
            
            quantities.forEach((quantity, index) => {
                const x = PADDING + (index * chartWidth) / (quantities.length - 1);
                const y = canvas.height - PADDING - (quantity / maxQuantity) * chartHeight;
                
                if (index === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            });
            ctx.stroke();
        }
        
        // 绘制金额折线（橙色）
        const maxAmount = Math.max(...amounts);
        if (maxAmount > 0) {
            ctx.strokeStyle = COLORS.AMOUNT;
            ctx.lineWidth = LINE_WIDTH;
            ctx.beginPath();
            
            amounts.forEach((amount, index) => {
                const x = PADDING + (index * chartWidth) / (amounts.length - 1);
                const y = canvas.height - PADDING - (amount / maxAmount) * chartHeight * 0.8; // 缩放以区分两条线
                
                if (index === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            });
            ctx.stroke();
        }
        
        // 绘制月份标签
        ctx.fillStyle = '#666';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        
        months.forEach((month, index) => {
            const x = PADDING + (index * chartWidth) / (months.length - 1);
            ctx.fillText(month, x, canvas.height - PADDING + 20);
        });
    } catch (error) {
        console.error('绘制趋势图时发生错误:', error);
        // 显示错误提示
        const chartContainer = document.querySelector('.chart-container');
        if (chartContainer) {
            chartContainer.innerHTML = '<div style="color: #FF3B30; text-align: center; padding: 20px;">趋势图加载失败</div>';
        }
    }
}

// 导出Excel功能
function exportExcel() {
    // 模拟导出功能
    alert('Excel文件导出功能已触发！\n\n在实际应用中，这里会生成并下载Excel文件。');
}

// 模拟数据加载
function loadMockData() {
    // 这里可以添加从API获取数据的逻辑
    console.log('加载模拟数据...');
}

// 工具函数：格式化数字
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// 工具函数：格式化日期
function formatDate(date) {
    const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
    return new Date(date).toLocaleDateString('zh-CN', options);
}

// 错误处理
window.addEventListener('error', function(e) {
    console.error('应用错误:', e.error);
});

// 页面可见性变化处理
document.addEventListener('visibilitychange', function() {
    if (document.visibilityState === 'visible') {
        // 页面变为可见时刷新数据
        loadMockData();
    }
});