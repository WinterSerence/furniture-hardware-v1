/**
 * 家具五金配置辅助选择系统 V1.0
 * 主逻辑脚本文件
 * 
 * 本文件包含系统的所有核心逻辑：
 * - 页面导航管理
 * - 表单交互处理
 * - 推荐算法（规则评分法）
 * - 结果展示
 * - 方案对比
 * - 五金知识展示
 * - 打印功能
 */

// ============================================
// 全局变量定义
// ============================================

/**
 * 当前用户输入的配置参数
 */
let currentConfig = {
    furnitureType: '',
    structureType: '',
    cabinetWidth: 0,
    cabinetHeight: 0,
    cabinetDepth: 0,
    boardThickness: 18,
    doorCount: 0,
    drawerCount: 0,
    loadLevel: '中',
    frequency: '中',
    budgetLevel: '标准型',
    silenceNeed: '否',
    bufferNeed: '否',
    stylePreference: '常规'
};

/**
 * 当前推荐结果
 */
let currentRecommendation = null;

/**
 * 三种预算方案的对比结果
 */
let comparisonResults = {
    economy: null,
    standard: null,
    premium: null
};

// ============================================
// 页面初始化
// ============================================

/**
 * 页面加载完成后初始化
 */
document.addEventListener('DOMContentLoaded', function() {
    // 初始化导航
    initNavigation();
    
    // 初始化表单交互
    initFormInteractions();
    
    // 初始化知识页
    initKnowledgePage();
    
    // 初始化默认推荐结果
    initDefaultRecommendation();
    
    console.log('家具五金配置辅助选择系统 V1.0 初始化完成');
});

/**
 * 初始化导航功能
 */
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const pageId = this.getAttribute('data-page');
            navigateTo(pageId);
        });
    });
}

/**
 * 页面导航函数
 * @param {string} pageId - 目标页面ID
 */
function navigateTo(pageId) {
    // 隐藏所有页面
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // 显示目标页面
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // 更新导航状态
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageId) {
            link.classList.add('active');
        }
    });
    
    // 滚动到页面顶部
    window.scrollTo(0, 0);
    
    // 特殊页面处理
    if (pageId === 'compare') {
        generateComparison();
    }
}

// ============================================
// 表单交互处理
// ============================================

/**
 * 初始化表单交互
 */
function initFormInteractions() {
    // 家具类型选择事件
    const furnitureTypeSelect = document.getElementById('furnitureType');
    if (furnitureTypeSelect) {
        furnitureTypeSelect.addEventListener('change', function() {
            currentConfig.furnitureType = this.value;
            updateDefaultValues(this.value);
        });
    }
    
    // 结构形式选择事件
    const structureTypeSelect = document.getElementById('structureType');
    if (structureTypeSelect) {
        structureTypeSelect.addEventListener('change', function() {
            currentConfig.structureType = this.value;
        });
    }
    
    // 尺寸输入事件
    const widthInput = document.getElementById('cabinetWidth');
    const heightInput = document.getElementById('cabinetHeight');
    const depthInput = document.getElementById('cabinetDepth');
    
    if (widthInput) {
        widthInput.addEventListener('input', function() {
            currentConfig.cabinetWidth = parseInt(this.value) || 0;
        });
    }
    
    if (heightInput) {
        heightInput.addEventListener('input', function() {
            currentConfig.cabinetHeight = parseInt(this.value) || 0;
        });
    }
    
    if (depthInput) {
        depthInput.addEventListener('input', function() {
            currentConfig.cabinetDepth = parseInt(this.value) || 0;
        });
    }
    
    // 板材厚度选择事件
    const boardThicknessSelect = document.getElementById('boardThickness');
    if (boardThicknessSelect) {
        boardThicknessSelect.addEventListener('change', function() {
            currentConfig.boardThickness = parseInt(this.value) || 18;
        });
    }
    
    // 门板数量输入事件
    const doorCountInput = document.getElementById('doorCount');
    if (doorCountInput) {
        doorCountInput.addEventListener('input', function() {
            currentConfig.doorCount = parseInt(this.value) || 0;
        });
    }
    
    // 抽屉数量输入事件
    const drawerCountInput = document.getElementById('drawerCount');
    if (drawerCountInput) {
        drawerCountInput.addEventListener('input', function() {
            currentConfig.drawerCount = parseInt(this.value) || 0;
        });
    }
    
    // 初始化单选按钮组
    initRadioGroups();
}

/**
 * 初始化单选按钮组交互
 */
function initRadioGroups() {
    const radioGroups = ['loadLevel', 'frequency', 'budgetLevel', 'silenceNeed', 'bufferNeed', 'stylePreference'];
    
    radioGroups.forEach(groupId => {
        const container = document.getElementById(groupId);
        if (!container) return;
        
        const items = container.querySelectorAll('.radio-item');
        items.forEach(item => {
            item.addEventListener('click', function() {
                // 移除同组其他项的active类
                items.forEach(i => i.classList.remove('active'));
                // 添加当前项的active类
                this.classList.add('active');
                
                // 更新配置
                const value = this.getAttribute('data-value');
                currentConfig[groupId] = value;
                
                // 同步radio input
                const radio = this.querySelector('input[type="radio"]');
                if (radio) {
                    radio.checked = true;
                }
            });
        });
    });
}

/**
 * 根据家具类型更新默认值
 * @param {string} furnitureType - 家具类型
 */
function updateDefaultValues(furnitureType) {
    const typeConfig = furnitureTypes.find(t => t.name === furnitureType);
    if (!typeConfig) return;
    
    // 更新尺寸默认值
    const widthInput = document.getElementById('cabinetWidth');
    const heightInput = document.getElementById('cabinetHeight');
    const depthInput = document.getElementById('cabinetDepth');
    
    if (widthInput && !widthInput.value) {
        widthInput.value = typeConfig.defaultWidth;
        currentConfig.cabinetWidth = typeConfig.defaultWidth;
    }
    
    if (heightInput && !heightInput.value) {
        heightInput.value = typeConfig.defaultHeight;
        currentConfig.cabinetHeight = typeConfig.defaultHeight;
    }
    
    if (depthInput && !depthInput.value) {
        depthInput.value = typeConfig.defaultDepth;
        currentConfig.cabinetDepth = typeConfig.defaultDepth;
    }
    
    // 根据家具类型设置默认门板和抽屉数量
    const doorCountInput = document.getElementById('doorCount');
    const drawerCountInput = document.getElementById('drawerCount');
    
    switch (furnitureType) {
        case '衣柜':
            if (doorCountInput) {
                doorCountInput.value = 2;
                currentConfig.doorCount = 2;
            }
            break;
        case '床头柜':
            if (drawerCountInput) {
                drawerCountInput.value = 2;
                currentConfig.drawerCount = 2;
            }
            break;
        case '书桌':
            if (drawerCountInput) {
                drawerCountInput.value = 3;
                currentConfig.drawerCount = 3;
            }
            break;
    }
}

/**
 * 重置表单
 */
function resetForm() {
    // 重置配置对象
    currentConfig = {
        furnitureType: '',
        structureType: '',
        cabinetWidth: 0,
        cabinetHeight: 0,
        cabinetDepth: 0,
        boardThickness: 18,
        doorCount: 0,
        drawerCount: 0,
        loadLevel: '中',
        frequency: '中',
        budgetLevel: '标准型',
        silenceNeed: '否',
        bufferNeed: '否',
        stylePreference: '常规'
    };
    
    // 重置表单元素
    document.getElementById('configForm').reset();
    
    // 重置单选按钮组状态
    resetRadioGroups();
    
    // 提示用户
    alert('表单已重置');
}

/**
 * 重置单选按钮组状态
 */
function resetRadioGroups() {
    const defaultValues = {
        loadLevel: '中',
        frequency: '中',
        budgetLevel: '标准型',
        silenceNeed: '否',
        bufferNeed: '否',
        stylePreference: '常规'
    };
    
    for (const [groupId, defaultValue] of Object.entries(defaultValues)) {
        const container = document.getElementById(groupId);
        if (!container) continue;
        
        const items = container.querySelectorAll('.radio-item');
        items.forEach(item => {
            const value = item.getAttribute('data-value');
            if (value === defaultValue) {
                item.classList.add('active');
                const radio = item.querySelector('input[type="radio"]');
                if (radio) radio.checked = true;
            } else {
                item.classList.remove('active');
            }
        });
    }
}

// ============================================
// 推荐算法
// ============================================

/**
 * 生成推荐方案
 */
function generateRecommendation() {
    // 验证必填字段
    if (!validateForm()) {
        return;
    }
    
    // 收集表单数据
    collectFormData();
    
    // 计算推荐结果
    currentRecommendation = calculateRecommendation(currentConfig);
    
    // 生成三种预算方案的对比结果
    generateAllBudgetRecommendations();
    
    // 显示结果页
    displayRecommendationResult();
    
    // 导航到结果页
    navigateTo('result');
}

/**
 * 验证表单
 * @returns {boolean} 验证是否通过
 */
function validateForm() {
    if (!currentConfig.furnitureType && !document.getElementById('furnitureType').value) {
        alert('请选择家具类型');
        return false;
    }
    
    if (!currentConfig.structureType && !document.getElementById('structureType').value) {
        alert('请选择结构形式');
        return false;
    }
    
    return true;
}

/**
 * 收集表单数据
 */
function collectFormData() {
    currentConfig.furnitureType = document.getElementById('furnitureType').value;
    currentConfig.structureType = document.getElementById('structureType').value;
    currentConfig.cabinetWidth = parseInt(document.getElementById('cabinetWidth').value) || 0;
    currentConfig.cabinetHeight = parseInt(document.getElementById('cabinetHeight').value) || 0;
    currentConfig.cabinetDepth = parseInt(document.getElementById('cabinetDepth').value) || 0;
    currentConfig.boardThickness = parseInt(document.getElementById('boardThickness').value) || 18;
    currentConfig.doorCount = parseInt(document.getElementById('doorCount').value) || 0;
    currentConfig.drawerCount = parseInt(document.getElementById('drawerCount').value) || 0;
}

/**
 * 计算推荐方案（核心推荐算法）
 * @param {Object} config - 用户配置参数
 * @returns {Object} 推荐结果
 */
function calculateRecommendation(config) {
    const result = {
        config: { ...config },
        primary: null,
        alternatives: [],
        hardwareByCategory: {},
        reasons: [],
        installTips: [],
        warnings: []
    };
    
    // 获取适合当前结构的五金类别
    const suitableCategories = structureHardwareMap[config.structureType] || [];
    
    // 对每个五金类别进行推荐
    suitableCategories.forEach(category => {
        const hardwareList = getHardwareByCategory(category);
        if (hardwareList.length === 0) return;
        
        // 计算每个五金的得分
        const scoredHardware = hardwareList.map(hw => ({
            ...hw,
            score: calculateHardwareScore(hw, config)
        }));
        
        // 按得分排序
        scoredHardware.sort((a, b) => b.score - a.score);
        
        // 取前三个作为推荐
        const topThree = scoredHardware.slice(0, 3);
        
        result.hardwareByCategory[category] = topThree;
    });
    
    // 确定主推荐方案
    result.primary = buildPrimaryRecommendation(result.hardwareByCategory, config);
    
    // 确定备选方案
    result.alternatives = buildAlternativeRecommendations(result.hardwareByCategory, config);
    
    // 生成推荐理由
    result.reasons = generateReasons(result, config);
    
    // 生成安装注意事项
    result.installTips = generateInstallTips(result.hardwareByCategory);
    
    // 生成风险提示
    result.warnings = generateWarnings(result, config);
    
    return result;
}

/**
 * 计算单个五金产品的得分
 * @param {Object} hardware - 五金产品
 * @param {Object} config - 用户配置
 * @returns {number} 得分（0-100）
 */
function calculateHardwareScore(hardware, config) {
    let score = 0;
    
    // 家具类型匹配（15分）
    if (hardware.suitableFurniture.includes(config.furnitureType)) {
        score += scoreWeights.furnitureType;
    }
    
    // 结构形式匹配（20分）
    if (hardware.suitableStructure.includes(config.structureType)) {
        score += scoreWeights.structure;
    }
    
    // 承重等级匹配（15分）
    if (hardware.suitableLoad.includes(config.loadLevel)) {
        score += scoreWeights.loadLevel;
    }
    
    // 使用频率匹配（15分）
    if (hardware.suitableFrequency.includes(config.frequency)) {
        score += scoreWeights.frequency;
    }
    
    // 预算等级匹配（20分）
    if (hardware.budgetLevel === config.budgetLevel) {
        score += scoreWeights.budgetLevel;
    } else if (
        (hardware.budgetLevel === '经济型' && config.budgetLevel === '标准型') ||
        (hardware.budgetLevel === '标准型' && (config.budgetLevel === '经济型' || config.budgetLevel === '高配型')) ||
        (hardware.budgetLevel === '高配型' && config.budgetLevel === '标准型')
    ) {
        score += scoreWeights.budgetLevel * 0.5;
    }
    
    // 静音需求匹配（10分）
    if (config.silenceNeed === '是') {
        if (hardware.name.includes('缓冲') || hardware.name.includes('静音')) {
            score += scoreWeights.silence;
        }
    } else {
        score += scoreWeights.silence * 0.5;
    }
    
    // 缓冲需求匹配（10分）
    if (config.bufferNeed === '是') {
        if (hardware.name.includes('缓冲')) {
            score += scoreWeights.buffer;
        }
    } else {
        score += scoreWeights.buffer * 0.5;
    }
    
    // 风格偏好匹配（10分）
    if (config.stylePreference === '隐藏式') {
        if (hardware.name.includes('隐藏') || hardware.name.includes('暗') || hardware.name.includes('免拉手')) {
            score += scoreWeights.style;
        }
    } else if (config.stylePreference === '简约') {
        if (hardware.name.includes('简约') || hardware.budgetLevel === '经济型') {
            score += scoreWeights.style;
        }
    } else {
        score += scoreWeights.style * 0.7;
    }
    
    return score;
}

/**
 * 构建主推荐方案
 * @param {Object} hardwareByCategory - 分类五金推荐
 * @param {Object} config - 用户配置
 * @returns {Object} 主推荐方案
 */
function buildPrimaryRecommendation(hardwareByCategory, config) {
    const primary = {
        name: config.budgetLevel + '方案',
        budgetLevel: config.budgetLevel,
        items: []
    };
    
    for (const category in hardwareByCategory) {
        if (hardwareByCategory[category].length > 0) {
            primary.items.push(hardwareByCategory[category][0]);
        }
    }
    
    return primary;
}

/**
 * 构建备选方案
 * @param {Object} hardwareByCategory - 分类五金推荐
 * @param {Object} config - 用户配置
 * @returns {Array} 备选方案数组
 */
function buildAlternativeRecommendations(hardwareByCategory, config) {
    const alternatives = [];
    
    // 经济型方案
    const economyPlan = {
        name: '经济型方案',
        budgetLevel: '经济型',
        items: []
    };
    
    // 高配型方案
    const premiumPlan = {
        name: '高配型方案',
        budgetLevel: '高配型',
        items: []
    };
    
    for (const category in hardwareByCategory) {
        const items = hardwareByCategory[category];
        
        // 找经济型选项
        const economyItem = items.find(item => item.budgetLevel === '经济型') || items[items.length - 1];
        if (economyItem) {
            economyPlan.items.push(economyItem);
        }
        
        // 找高配型选项
        const premiumItem = items.find(item => item.budgetLevel === '高配型') || items[0];
        if (premiumItem) {
            premiumPlan.items.push(premiumItem);
        }
    }
    
    // 根据当前预算等级决定备选方案
    if (config.budgetLevel === '经济型') {
        alternatives.push(economyPlan);
        alternatives.push(premiumPlan);
    } else if (config.budgetLevel === '高配型') {
        alternatives.push(economyPlan);
        alternatives.push(premiumPlan);
    } else {
        alternatives.push(economyPlan);
        alternatives.push(premiumPlan);
    }
    
    return alternatives;
}

/**
 * 生成推荐理由
 * @param {Object} result - 推荐结果
 * @param {Object} config - 用户配置
 * @returns {Array} 推荐理由数组
 */
function generateReasons(result, config) {
    const reasons = [];
    
    // 家具类型匹配理由
    reasons.push(`针对${config.furnitureType}的特点，选择了最适合的五金配置`);
    
    // 结构形式匹配理由
    reasons.push(`${config.structureType}结构需要特定的五金支持，所选五金完全匹配`);
    
    // 承重需求理由
    if (config.loadLevel === '高') {
        reasons.push('考虑到高承重需求，选择了承重能力强的五金产品');
    } else if (config.loadLevel === '低') {
        reasons.push('承重需求较低，可以选择性价比更高的经济型五金');
    }
    
    // 使用频率理由
    if (config.frequency === '高') {
        reasons.push('高频使用场景下，选择了耐用性更好的五金产品');
    }
    
    // 静音/缓冲需求理由
    if (config.silenceNeed === '是' || config.bufferNeed === '是') {
        reasons.push('根据静音/缓冲需求，优先选择了带缓冲功能的五金');
    }
    
    // 风格偏好理由
    if (config.stylePreference === '隐藏式') {
        reasons.push('隐藏式风格偏好下，推荐了暗拉手或免拉手方案');
    }
    
    // 预算匹配理由
    reasons.push(`${config.budgetLevel}预算范围内，选择了性价比最优的配置方案`);
    
    return reasons;
}

/**
 * 生成安装注意事项
 * @param {Object} hardwareByCategory - 分类五金推荐
 * @returns {Array} 安装注意事项数组
 */
function generateInstallTips(hardwareByCategory) {
    const tips = [];
    
    for (const category in hardwareByCategory) {
        const items = hardwareByCategory[category];
        if (items.length > 0) {
            const topItem = items[0];
            if (topItem.installTips) {
                const itemTips = topItem.installTips.split('\n');
                itemTips.forEach(tip => {
                    if (tip.trim() && !tips.includes(tip.trim())) {
                        tips.push(`【${topItem.name}】${tip.trim()}`);
                    }
                });
            }
        }
    }
    
    // 添加通用安装提示
    tips.push('安装前请仔细阅读产品说明书，确认配件齐全');
    tips.push('建议使用专业工具进行安装，确保安装质量');
    tips.push('安装完成后请进行功能测试，确保五金运作正常');
    
    return tips;
}

/**
 * 生成风险提示
 * @param {Object} result - 推荐结果
 * @param {Object} config - 用户配置
 * @returns {Array} 风险提示数组
 */
function generateWarnings(result, config) {
    const warnings = [];
    
    // 高承重风险
    if (config.loadLevel === '高') {
        warnings.push('高承重需求下，请确保柜体板材强度足够，必要时加强支撑');
    }
    
    // 大尺寸风险
    if (config.cabinetWidth > 2000 || config.cabinetHeight > 2400) {
        warnings.push('柜体尺寸较大，需要注意五金的承重能力和安装稳定性');
    }
    
    // 移门结构风险
    if (config.structureType === '移门') {
        warnings.push('移门安装需要精确测量，门板重量需与滑轮承重匹配');
    }
    
    // 翻门结构风险
    if (config.structureType === '翻门') {
        warnings.push('翻门气撑有使用寿命限制，需定期检查更换');
    }
    
    // 缓冲五金风险
    if (config.bufferNeed === '是') {
        warnings.push('缓冲五金为精密部件，避免碰撞和过度用力');
    }
    
    // 板材厚度风险
    if (config.boardThickness < 18) {
        warnings.push('板材厚度较薄，部分五金可能需要特殊安装方式');
    }
    
    // 通用风险提示
    if (warnings.length === 0) {
        warnings.push('请按照安装说明正确安装，如有疑问请咨询专业人员');
    }
    
    return warnings;
}

/**
 * 生成三种预算方案的推荐结果
 */
function generateAllBudgetRecommendations() {
    // 经济型方案
    const economyConfig = { ...currentConfig, budgetLevel: '经济型' };
    comparisonResults.economy = calculateRecommendation(economyConfig);
    
    // 标准型方案
    const standardConfig = { ...currentConfig, budgetLevel: '标准型' };
    comparisonResults.standard = calculateRecommendation(standardConfig);
    
    // 高配型方案
    const premiumConfig = { ...currentConfig, budgetLevel: '高配型' };
    comparisonResults.premium = calculateRecommendation(premiumConfig);
}

// ============================================
// 结果展示
// ============================================

/**
 * 显示推荐结果
 */
function displayRecommendationResult() {
    if (!currentRecommendation) return;
    
    // 显示配置摘要
    displaySummary();
    
    // 显示主推荐方案
    displayPrimaryRecommendation();
    
    // 显示备选方案
    displayAlternativeRecommendations();
    
    // 显示五金分类推荐
    displayHardwareByCategory();
    
    // 显示推荐理由
    displayReasons();
    
    // 显示安装注意事项
    displayInstallTips();
    
    // 显示风险提示
    displayWarnings();
}

/**
 * 显示配置摘要
 */
function displaySummary() {
    const summaryGrid = document.getElementById('summaryGrid');
    if (!summaryGrid) return;
    
    const summaryItems = [
        { label: '家具类型', value: currentConfig.furnitureType },
        { label: '结构形式', value: currentConfig.structureType },
        { label: '柜体尺寸', value: `${currentConfig.cabinetWidth}×${currentConfig.cabinetHeight}×${currentConfig.cabinetDepth}mm` },
        { label: '板厚', value: `${currentConfig.boardThickness}mm` },
        { label: '门板数量', value: `${currentConfig.doorCount}扇` },
        { label: '抽屉数量', value: `${currentConfig.drawerCount}个` },
        { label: '承重等级', value: currentConfig.loadLevel },
        { label: '使用频率', value: currentConfig.frequency },
        { label: '预算等级', value: currentConfig.budgetLevel }
    ];
    
    summaryGrid.innerHTML = summaryItems.map(item => `
        <div class="summary-item">
            <div class="summary-item-label">${item.label}</div>
            <div class="summary-item-value">${item.value}</div>
        </div>
    `).join('');
}

/**
 * 显示主推荐方案
 */
function displayPrimaryRecommendation() {
    const container = document.getElementById('primaryRecommendation');
    if (!container || !currentRecommendation.primary) return;
    
    const primary = currentRecommendation.primary;
    
    container.innerHTML = `
        <h4 style="margin-bottom: 16px; font-size: 18px;">${primary.name}</h4>
        <div class="hardware-items">
            ${primary.items.map(item => createHardwareItemHtml(item)).join('')}
        </div>
    `;
}

/**
 * 显示备选方案
 */
function displayAlternativeRecommendations() {
    const container = document.getElementById('alternativeRecommendations');
    if (!container || !currentRecommendation.alternatives) return;
    
    container.innerHTML = currentRecommendation.alternatives.map(alt => `
        <div class="alternative-card">
            <div class="alternative-card-header">
                <span class="alternative-card-title">${alt.name}</span>
                <span class="alternative-card-badge ${alt.budgetLevel === '经济型' ? 'economy' : alt.budgetLevel === '高配型' ? 'premium' : ''}">${alt.budgetLevel}</span>
            </div>
            <div class="hardware-items">
                ${alt.items.map(item => createHardwareItemHtml(item, true)).join('')}
            </div>
        </div>
    `).join('');
}

/**
 * 显示五金分类推荐
 */
function displayHardwareByCategory() {
    const container = document.getElementById('hardwareCategoryResults');
    if (!container || !currentRecommendation.hardwareByCategory) return;
    
    let html = '';
    
    for (const category in currentRecommendation.hardwareByCategory) {
        const items = currentRecommendation.hardwareByCategory[category];
        if (items.length === 0) continue;
        
        html += `
            <div class="hardware-category-section">
                <h4 class="hardware-category-title">${category}</h4>
                <div class="hardware-items">
                    ${items.map(item => createHardwareItemHtml(item)).join('')}
                </div>
            </div>
        `;
    }
    
    container.innerHTML = html;
}

/**
 * 创建五金项HTML
 * @param {Object} item - 五金产品
 * @param {boolean} compact - 是否紧凑显示
 * @returns {string} HTML字符串
 */
function createHardwareItemHtml(item, compact = false) {
    const budgetClass = item.budgetLevel === '经济型' ? 'economy' : 
                        item.budgetLevel === '标准型' ? 'standard' : 'premium';
    
    if (compact) {
        return `
            <div class="hardware-item">
                <div class="hardware-item-header">
                    <span class="hardware-item-name">${item.name}</span>
                    <span class="hardware-item-budget ${budgetClass}">${item.budgetLevel}</span>
                </div>
            </div>
        `;
    }
    
    return `
        <div class="hardware-item">
            <div class="hardware-item-header">
                <span class="hardware-item-name">${item.name}</span>
                <span class="hardware-item-budget ${budgetClass}">${item.budgetLevel}</span>
            </div>
            <p class="hardware-item-desc">${item.features ? item.features.substring(0, 80) + '...' : ''}</p>
            ${item.score ? `<p class="text-muted" style="font-size: 12px;">匹配度：${Math.round(item.score)}分</p>` : ''}
        </div>
    `;
}

/**
 * 显示推荐理由
 */
function displayReasons() {
    const container = document.getElementById('reasonList');
    if (!container || !currentRecommendation.reasons) return;
    
    container.innerHTML = currentRecommendation.reasons.map(reason => `
        <li>${reason}</li>
    `).join('');
}

/**
 * 显示安装注意事项
 */
function displayInstallTips() {
    const container = document.getElementById('installTipsList');
    if (!container || !currentRecommendation.installTips) return;
    
    container.innerHTML = currentRecommendation.installTips.map(tip => `
        <li>${tip}</li>
    `).join('');
}

/**
 * 显示风险提示
 */
function displayWarnings() {
    const container = document.getElementById('warningList');
    if (!container || !currentRecommendation.warnings) return;
    
    container.innerHTML = currentRecommendation.warnings.map(warning => `
        <li>${warning}</li>
    `).join('');
}

// ============================================
// 方案对比
// ============================================

/**
 * 生成方案对比表格
 */
function generateComparison() {
    const tableBody = document.getElementById('compareTableBody');
    if (!tableBody) return;
    
    // 如果没有配置数据，使用默认推荐
    if (!comparisonResults.economy) {
        generateAllBudgetRecommendations();
    }
    
    const categories = ['合页类', '滑轨类', '拉手类', '连接件类', '辅助五金类'];
    let html = '';
    
    categories.forEach(category => {
        const economyItems = comparisonResults.economy.hardwareByCategory[category] || [];
        const standardItems = comparisonResults.standard.hardwareByCategory[category] || [];
        const premiumItems = comparisonResults.premium.hardwareByCategory[category] || [];
        
        if (economyItems.length === 0 && standardItems.length === 0 && premiumItems.length === 0) {
            return;
        }
        
        html += `
            <tr>
                <td class="category-cell" rowspan="3">${category}</td>
                <td class="item-cell">推荐产品</td>
                <td>${economyItems[0] ? economyItems[0].name : '-'}</td>
                <td>${standardItems[0] ? standardItems[0].name : '-'}</td>
                <td>${premiumItems[0] ? premiumItems[0].name : '-'}</td>
            </tr>
            <tr>
                <td class="item-cell">特点</td>
                <td>${economyItems[0] ? economyItems[0].features.substring(0, 50) + '...' : '-'}</td>
                <td>${standardItems[0] ? standardItems[0].features.substring(0, 50) + '...' : '-'}</td>
                <td>${premiumItems[0] ? premiumItems[0].features.substring(0, 50) + '...' : '-'}</td>
            </tr>
            <tr>
                <td class="item-cell">注意事项</td>
                <td>${economyItems[0] ? economyItems[0].cautions.substring(0, 50) + '...' : '-'}</td>
                <td>${standardItems[0] ? standardItems[0].cautions.substring(0, 50) + '...' : '-'}</td>
                <td>${premiumItems[0] ? premiumItems[0].cautions.substring(0, 50) + '...' : '-'}</td>
            </tr>
        `;
    });
    
    tableBody.innerHTML = html;
}

// ============================================
// 五金知识页
// ============================================

/**
 * 初始化知识页
 */
function initKnowledgePage() {
    const navItems = document.querySelectorAll('.knowledge-nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            // 更新导航状态
            navItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            
            // 显示对应内容
            const category = this.getAttribute('data-category');
            displayKnowledgeContent(category);
        });
    });
    
    // 默认显示全部
    displayKnowledgeContent('all');
}

/**
 * 显示知识内容
 * @param {string} category - 五金类别
 */
function displayKnowledgeContent(category) {
    const container = document.getElementById('knowledgeContent');
    if (!container) return;
    
    let categories = [];
    if (category === 'all') {
        categories = ['合页类', '滑轨类', '拉手类', '连接件类', '辅助五金类'];
    } else {
        categories = [category];
    }
    
    let html = '';
    
    categories.forEach(cat => {
        const hardwareList = getHardwareByCategory(cat);
        if (hardwareList.length === 0) return;
        
        html += `
            <div class="knowledge-category">
                <h3 class="knowledge-category-title">${cat}</h3>
                <div class="knowledge-cards">
                    ${hardwareList.map(item => createKnowledgeCardHtml(item)).join('')}
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

/**
 * 创建知识卡片HTML
 * @param {Object} item - 五金产品
 * @returns {string} HTML字符串
 */
function createKnowledgeCardHtml(item) {
    const budgetClass = item.budgetLevel === '经济型' ? 'tag-success' : 
                        item.budgetLevel === '标准型' ? 'tag-primary' : 'tag-warning';
    
    return `
        <div class="knowledge-card">
            <div class="knowledge-card-header">
                <span class="knowledge-card-title">${item.name}</span>
                <span class="knowledge-card-badge ${budgetClass}">${item.budgetLevel}</span>
            </div>
            <div class="knowledge-card-section">
                <h4 class="knowledge-card-section-title">产品特点</h4>
                <p class="knowledge-card-section-content">${item.features}</p>
            </div>
            <div class="knowledge-card-section">
                <h4 class="knowledge-card-section-title">适用家具</h4>
                <p class="knowledge-card-section-content">${item.suitableFurniture.join('、')}</p>
            </div>
            <div class="knowledge-card-section">
                <h4 class="knowledge-card-section-title">适用结构</h4>
                <p class="knowledge-card-section-content">${item.suitableStructure.join('、')}</p>
            </div>
            <div class="knowledge-card-section">
                <h4 class="knowledge-card-section-title">安装提示</h4>
                <p class="knowledge-card-section-content">${item.installTips}</p>
            </div>
            <div class="knowledge-card-section">
                <h4 class="knowledge-card-section-title">注意事项</h4>
                <p class="knowledge-card-section-content">${item.cautions}</p>
            </div>
        </div>
    `;
}

// ============================================
// 打印功能
// ============================================

/**
 * 打印配置结果
 */
function printResult() {
    // 确保有推荐结果
    if (!currentRecommendation) {
        alert('请先生成推荐方案');
        return;
    }
    
    // 调用浏览器打印功能
    window.print();
}

// ============================================
// 初始化默认推荐
// ============================================

/**
 * 初始化默认推荐结果
 */
function initDefaultRecommendation() {
    // 使用默认配置生成初始推荐
    const defaultConfig = {
        furnitureType: '衣柜',
        structureType: '平开门',
        cabinetWidth: 1800,
        cabinetHeight: 2200,
        cabinetDepth: 600,
        boardThickness: 18,
        doorCount: 2,
        drawerCount: 0,
        loadLevel: '中',
        frequency: '中',
        budgetLevel: '标准型',
        silenceNeed: '否',
        bufferNeed: '否',
        stylePreference: '常规'
    };
    
    currentConfig = { ...defaultConfig };
    currentRecommendation = calculateRecommendation(defaultConfig);
    generateAllBudgetRecommendations();
}

// ============================================
// 工具函数
// ============================================

/**
 * 防抖函数
 * @param {Function} func - 要执行的函数
 * @param {number} wait - 等待时间（毫秒）
 * @returns {Function} 防抖后的函数
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * 格式化日期
 * @param {Date} date - 日期对象
 * @returns {string} 格式化后的日期字符串
 */
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

/**
 * 深拷贝对象
 * @param {Object} obj - 要拷贝的对象
 * @returns {Object} 拷贝后的对象
 */
function deepClone(obj) {
    if (obj === null || typeof obj !== 'object') {
        return obj;
    }
    
    if (obj instanceof Date) {
        return new Date(obj.getTime());
    }
    
    if (obj instanceof Array) {
        return obj.map(item => deepClone(item));
    }
    
    if (typeof obj === 'object') {
        const clonedObj = {};
        for (const key in obj) {
            if (obj.hasOwnProperty(key)) {
                clonedObj[key] = deepClone(obj[key]);
            }
        }
        return clonedObj;
    }
}

/**
 * 显示消息提示
 * @param {string} message - 消息内容
 * @param {string} type - 消息类型（success, error, warning, info）
 */
function showMessage(message, type = 'info') {
    alert(message);
}

// ============================================
// 导出函数（供HTML调用）
// ============================================

// 这些函数已经在全局作用域中定义，可以直接在HTML中调用
// - navigateTo(pageId)
// - resetForm()
// - generateRecommendation()
// - printResult()