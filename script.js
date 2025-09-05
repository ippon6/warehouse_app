// 全局变量
let currentPage = 'home';
let currentSubPage = '';

// 页面初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    drawCharts();
});

// 应用初始化
function initializeApp() {
    // 设置默认页面
    showPage('home');
    
    // 添加数据卡片点击事件
    addDataCardListeners();
    
    // 初始化工具详情隐藏
    hideAllToolDetails();
}

// 页面切换函数
function showPage(pageId) {
    // 隐藏所有页面
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // 显示目标页面
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        currentPage = pageId;
    }
    
    // 更新底部导航状态
    updateBottomNav(pageId);
    
    // 如果是赚钱助手或轻松管理页面，显示默认子页面
    if (pageId === 'profit-helper') {
        showSubPage('profit-opportunities');
    } else if (pageId === 'management') {
        showSubPage('reconciliation');
    }
    
    // 隐藏所有工具详情
    if (pageId !== 'boss-tools') {
        hideAllToolDetails();
    }
}

// 子页面切换函数
function showSubPage(subPageId) {
    // 隐藏当前页面的所有子页面
    const subPages = document.querySelectorAll('.sub-page');
    subPages.forEach(subPage => {
        subPage.classList.remove('active');
    });
    
    // 显示目标子页面
    const targetSubPage = document.getElementById(subPageId);
    if (targetSubPage) {
        targetSubPage.classList.add('active');
        currentSubPage = subPageId;
    }
    
    // 更新模块导航状态
    updateModuleNav(subPageId);
}

// 更新底部导航状态
function updateBottomNav(activePageId) {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
    });
    
    // 根据页面ID找到对应的导航项
    const pageNavMap = {
        'home': 0,
        'profit-helper': 1,
        'management': 2,
        'boss-tools': 3
    };
    
    const activeIndex = pageNavMap[activePageId];
    if (activeIndex !== undefined && navItems[activeIndex]) {
        navItems[activeIndex].classList.add('active');
    }
}

// 更新模块导航状态
function updateModuleNav(activeSubPageId) {
    const moduleTabs = document.querySelectorAll('.module-tab');
    moduleTabs.forEach(tab => {
        tab.classList.remove('active');
    });
    
    // 根据子页面ID找到对应的标签
    const subPageTabMap = {
        'profit-opportunities': 0,
        'loss-prevention': 1,
        'purchase-optimization': 2,
        'reconciliation': 0,
        'team-metrics': 1,
        'customer-analysis': 2
    };
    
    const activeIndex = subPageTabMap[activeSubPageId];
    if (activeIndex !== undefined && moduleTabs[activeIndex]) {
        moduleTabs[activeIndex].classList.add('active');
    }
}

// 添加数据卡片点击事件监听器
function addDataCardListeners() {
    const dataCards = document.querySelectorAll('.data-card');
    dataCards.forEach((card, index) => {
        card.addEventListener('click', function() {
            showDataCardAnalysis(index);
        });
    });
}

// 显示数据卡片分析
function showDataCardAnalysis(cardIndex) {
    const analyses = [
        {
            title: '利润分析',
            content: '本月利润增长8%主要原因：\n1. 新型髋关节销量增长40%\n2. 库存周转率提升15%\n3. 采购成本优化节省3.2万'
        },
        {
            title: '库存健康分析',
            content: '库存健康分72分，需要关注：\n1. 滞销产品占比偏高\n2. 部分产品临近过期\n3. 建议优化采购策略'
        },
        {
            title: '欠款分析',
            content: '待收欠款58万，风险提醒：\n1. C医院欠款6个月未付\n2. 3家医院超过信用期限\n3. 建议加强催收力度'
        }
    ];
    
    const analysis = analyses[cardIndex];
    if (analysis) {
        alert(`${analysis.title}\n\n${analysis.content}`);
    }
}

// 绘制图表
function drawCharts() {
    drawProfitChart();
    drawInventoryChart();
}

// 绘制利润趋势图
function drawProfitChart() {
    const canvas = document.getElementById('profitChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    // 清空画布
    ctx.clearRect(0, 0, width, height);
    
    // 模拟数据
    const data = [18.5, 22.3, 24.5]; // 最近3个月利润（万元）
    const labels = ['3个月前', '2个月前', '本月'];
    
    // 绘制背景
    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(0, 0, width, height);
    
    // 绘制网格线
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 1;
    for (let i = 1; i < 5; i++) {
        const y = (height / 5) * i;
        ctx.beginPath();
        ctx.moveTo(40, y);
        ctx.lineTo(width - 20, y);
        ctx.stroke();
    }
    
    // 绘制折线
    ctx.strokeStyle = '#4CAF50';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    const stepX = (width - 60) / (data.length - 1);
    const maxValue = Math.max(...data);
    const minValue = Math.min(...data);
    const range = maxValue - minValue || 1;
    
    data.forEach((value, index) => {
        const x = 40 + index * stepX;
        const y = height - 40 - ((value - minValue) / range) * (height - 80);
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
        
        // 绘制数据点
        ctx.fillStyle = '#4CAF50';
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, 2 * Math.PI);
        ctx.fill();
        
        // 绘制数值标签
        ctx.fillStyle = '#333';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(`¥${value}万`, x, y - 10);
    });
    
    ctx.stroke();
    
    // 绘制标题
    ctx.fillStyle = '#333';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('利润趋势（万元）', width / 2, 20);
}

// 绘制库存周转趋势图
function drawInventoryChart() {
    const canvas = document.getElementById('inventoryChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    // 清空画布
    ctx.clearRect(0, 0, width, height);
    
    // 模拟数据
    const data = [65, 68, 72]; // 最近3个月健康分
    const labels = ['3个月前', '2个月前', '本月'];
    
    // 绘制背景
    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(0, 0, width, height);
    
    // 绘制网格线
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 1;
    for (let i = 1; i < 5; i++) {
        const y = (height / 5) * i;
        ctx.beginPath();
        ctx.moveTo(40, y);
        ctx.lineTo(width - 20, y);
        ctx.stroke();
    }
    
    // 绘制折线
    ctx.strokeStyle = '#FF9800';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    const stepX = (width - 60) / (data.length - 1);
    const maxValue = 100;
    const minValue = 0;
    const range = maxValue - minValue;
    
    data.forEach((value, index) => {
        const x = 40 + index * stepX;
        const y = height - 40 - ((value - minValue) / range) * (height - 80);
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
        
        // 绘制数据点
        ctx.fillStyle = '#FF9800';
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, 2 * Math.PI);
        ctx.fill();
        
        // 绘制数值标签
        ctx.fillStyle = '#333';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(`${value}分`, x, y - 10);
    });
    
    ctx.stroke();
    
    // 绘制标题
    ctx.fillStyle = '#333';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('库存健康分趋势', width / 2, 20);
}

// 工具相关函数
function showTool(toolId) {
    // 隐藏所有工具详情
    hideAllToolDetails();
    
    // 显示指定工具
    const toolDetail = document.getElementById(toolId);
    if (toolDetail) {
        toolDetail.style.display = 'block';
    }
}

function hideAllToolDetails() {
    const toolDetails = document.querySelectorAll('.tool-detail');
    toolDetails.forEach(detail => {
        detail.style.display = 'none';
    });
}

// 库存健康诊断
function generateDiagnosis() {
    const totalInventory = parseFloat(document.getElementById('totalInventory').value);
    const slowMovingRatio = parseFloat(document.getElementById('slowMovingRatio').value);
    const turnoverRate = parseFloat(document.getElementById('turnoverRate').value);
    
    if (isNaN(totalInventory) || isNaN(slowMovingRatio) || isNaN(turnoverRate)) {
        alert('请填写完整的诊断数据');
        return;
    }
    
    // 计算健康分
    let healthScore = 100;
    
    // 滞销库存占比影响
    if (slowMovingRatio > 30) {
        healthScore -= 30;
    } else if (slowMovingRatio > 20) {
        healthScore -= 20;
    } else if (slowMovingRatio > 10) {
        healthScore -= 10;
    }
    
    // 周转率影响
    if (turnoverRate < 2) {
        healthScore -= 25;
    } else if (turnoverRate < 4) {
        healthScore -= 15;
    } else if (turnoverRate < 6) {
        healthScore -= 5;
    }
    
    // 库存规模影响
    if (totalInventory > 500) {
        healthScore -= 10;
    }
    
    healthScore = Math.max(0, Math.min(100, healthScore));
    
    // 生成建议
    let suggestions = [];
    if (slowMovingRatio > 20) {
        suggestions.push('建议清理滞销库存，考虑促销或退货');
    }
    if (turnoverRate < 4) {
        suggestions.push('库存周转率偏低，建议优化采购策略');
    }
    if (totalInventory > 300) {
        suggestions.push('库存规模较大，注意资金占用风险');
    }
    if (suggestions.length === 0) {
        suggestions.push('库存状况良好，继续保持');
    }
    
    // 显示结果
    const resultDiv = document.getElementById('diagnosis-result');
    resultDiv.innerHTML = `
        <h4>诊断结果</h4>
        <div style="font-size: 1.5rem; font-weight: bold; color: ${healthScore >= 80 ? '#4CAF50' : healthScore >= 60 ? '#FF9800' : '#F44336'}; margin: 1rem 0;">
            健康分：${healthScore}分
        </div>
        <div style="margin-bottom: 1rem;">
            <strong>您的库存健康度优于 ${Math.floor(healthScore * 0.8)}% 的同行</strong>
        </div>
        <div>
            <strong>改进建议：</strong>
            <ul style="margin-top: 0.5rem; padding-left: 1.5rem;">
                ${suggestions.map(s => `<li>${s}</li>`).join('')}
            </ul>
        </div>
    `;
    resultDiv.style.display = 'block';
}

// 计算器相关函数
function showCalculator(calcType) {
    // 隐藏所有计算器
    const calculators = document.querySelectorAll('.calculator-form');
    calculators.forEach(calc => {
        calc.style.display = 'none';
    });
    
    // 显示指定计算器
    const targetCalc = document.getElementById(calcType + '-calculator');
    if (targetCalc) {
        targetCalc.style.display = 'block';
    }
    
    // 更新标签状态
    const tabs = document.querySelectorAll('.calc-tab');
    tabs.forEach(tab => {
        tab.classList.remove('active');
    });
    
    const activeTab = calcType === 'purchase' ? tabs[0] : tabs[1];
    if (activeTab) {
        activeTab.classList.add('active');
    }
}

// 采购决策计算
function calculatePurchase() {
    const quantity = parseFloat(document.getElementById('purchaseQuantity').value);
    const unitPrice = parseFloat(document.getElementById('unitPrice').value);
    const rebateRate = parseFloat(document.getElementById('rebateRate').value);
    
    if (isNaN(quantity) || isNaN(unitPrice) || isNaN(rebateRate)) {
        alert('请填写完整的计算数据');
        return;
    }
    
    const totalAmount = quantity * unitPrice;
    const rebateAmount = totalAmount * (rebateRate / 100);
    const actualCost = totalAmount - rebateAmount;
    const actualUnitCost = actualCost / quantity;
    
    const resultDiv = document.getElementById('purchase-result');
    resultDiv.innerHTML = `
        <h5>计算结果</h5>
        <div style="margin: 0.5rem 0;"><strong>总采购金额：</strong>¥${totalAmount.toLocaleString()}</div>
        <div style="margin: 0.5rem 0;"><strong>返利金额：</strong>¥${rebateAmount.toLocaleString()}</div>
        <div style="margin: 0.5rem 0; color: #4CAF50;"><strong>实际成本：</strong>¥${actualCost.toLocaleString()}</div>
        <div style="margin: 0.5rem 0; color: #4CAF50;"><strong>实际单价：</strong>¥${actualUnitCost.toFixed(2)}</div>
        <div style="margin: 0.5rem 0; font-size: 0.9rem; color: #666;">节省：¥${rebateAmount.toLocaleString()} (${rebateRate}%)</div>
    `;
    resultDiv.classList.add('show');
}

// 促销定价计算
function calculatePromotion() {
    const originalPrice = parseFloat(document.getElementById('originalPrice').value);
    const discountRate = parseFloat(document.getElementById('discountRate').value);
    const cost = parseFloat(document.getElementById('cost').value);
    
    if (isNaN(originalPrice) || isNaN(discountRate) || isNaN(cost)) {
        alert('请填写完整的计算数据');
        return;
    }
    
    const discountPrice = originalPrice * (1 - discountRate / 100);
    const originalProfit = originalPrice - cost;
    const discountProfit = discountPrice - cost;
    const profitChange = discountProfit - originalProfit;
    const profitMargin = (discountProfit / discountPrice) * 100;
    const minDiscountRate = Math.max(0, (1 - cost / originalPrice) * 100);
    
    const resultDiv = document.getElementById('promotion-result');
    resultDiv.innerHTML = `
        <h5>计算结果</h5>
        <div style="margin: 0.5rem 0;"><strong>促销价格：</strong>¥${discountPrice.toFixed(2)}</div>
        <div style="margin: 0.5rem 0;"><strong>原利润：</strong>¥${originalProfit.toFixed(2)}</div>
        <div style="margin: 0.5rem 0; color: ${profitChange >= 0 ? '#4CAF50' : '#F44336'};"><strong>促销利润：</strong>¥${discountProfit.toFixed(2)}</div>
        <div style="margin: 0.5rem 0; color: ${profitChange >= 0 ? '#4CAF50' : '#F44336'};"><strong>利润变化：</strong>${profitChange >= 0 ? '+' : ''}¥${profitChange.toFixed(2)}</div>
        <div style="margin: 0.5rem 0;"><strong>利润率：</strong>${profitMargin.toFixed(1)}%</div>
        <div style="margin: 0.5rem 0; color: #FF9800;"><strong>建议最低折扣：</strong>${(100 - minDiscountRate).toFixed(1)}折</div>
    `;
    resultDiv.classList.add('show');
}

// 添加一些交互效果
document.addEventListener('DOMContentLoaded', function() {
    // 为所有按钮添加点击效果
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
    // 为数据卡片添加悬停效果
    const dataCards = document.querySelectorAll('.data-card');
    dataCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
});

// 模拟实时数据更新
setInterval(function() {
    // 模拟数据变化
    const profitCard = document.querySelector('.data-card.profit .card-value');
    if (profitCard) {
        const currentValue = parseFloat(profitCard.textContent.replace('¥', '').replace('万', ''));
        const newValue = currentValue + (Math.random() - 0.5) * 0.1;
        profitCard.textContent = `¥${newValue.toFixed(1)}万`;
    }
}, 30000); // 每30秒更新一次

// 添加键盘快捷键支持
document.addEventListener('keydown', function(e) {
    if (e.altKey) {
        switch(e.key) {
            case '1':
                showPage('home');
                e.preventDefault();
                break;
            case '2':
                showPage('profit-helper');
                e.preventDefault();
                break;
            case '3':
                showPage('management');
                e.preventDefault();
                break;
            case '4':
                showPage('boss-tools');
                e.preventDefault();
                break;
        }
    }
});

// 添加触摸手势支持（移动端）
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
});

document.addEventListener('touchend', function(e) {
    if (!touchStartX || !touchStartY) {
        return;
    }
    
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    
    const diffX = touchStartX - touchEndX;
    const diffY = touchStartY - touchEndY;
    
    // 只处理水平滑动
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
        const pages = ['home', 'profit-helper', 'management', 'boss-tools'];
        const currentIndex = pages.indexOf(currentPage);
        
        if (diffX > 0 && currentIndex < pages.length - 1) {
            // 向左滑动，显示下一页
            showPage(pages[currentIndex + 1]);
        } else if (diffX < 0 && currentIndex > 0) {
            // 向右滑动，显示上一页
            showPage(pages[currentIndex - 1]);
        }
    }
    
    touchStartX = 0;
    touchStartY = 0;
});

// 添加页面可见性检测
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // 页面隐藏时暂停动画
        document.body.style.animationPlayState = 'paused';
    } else {
        // 页面显示时恢复动画
        document.body.style.animationPlayState = 'running';
        // 重新绘制图表
        drawCharts();
    }
});

// 添加网络状态检测
window.addEventListener('online', function() {
    console.log('网络连接已恢复');
    // 可以在这里添加数据同步逻辑
});

window.addEventListener('offline', function() {
    console.log('网络连接已断开');
    // 可以在这里显示离线提示
});

// 导出函数供HTML调用
window.showPage = showPage;
window.showSubPage = showSubPage;
window.showTool = showTool;
window.generateDiagnosis = generateDiagnosis;
window.showCalculator = showCalculator;
window.calculatePurchase = calculatePurchase;
window.calculatePromotion = calculatePromotion;