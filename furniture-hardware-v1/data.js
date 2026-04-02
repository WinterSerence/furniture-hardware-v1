/**
 * 家具五金配置辅助选择系统 V1.0
 * 五金知识库数据文件
 * 
 * 本文件包含所有五金产品的详细数据，包括：
 * - 合页类
 * - 滑轨类
 * - 拉手类
 * - 连接件类
 * - 辅助五金类
 */

// ============================================
// 五金产品数据定义
// ============================================

/**
 * 合页类五金数据
 * 属性说明：
 * - id: 唯一标识
 * - name: 产品名称
 * - category: 产品类别
 * - suitableFurniture: 适用家具类型数组
 * - suitableStructure: 适用结构形式数组
 * - suitableLoad: 适用承重等级数组
 * - suitableFrequency: 适用使用频率数组
 * - budgetLevel: 预算等级
 * - features: 特点说明
 * - installTips: 安装提示
 * - cautions: 注意事项
 */
const hingeData = [
    {
        id: 'hinge_001',
        name: '普通合页',
        category: '合页类',
        suitableFurniture: ['衣柜', '书柜', '鞋柜', '床头柜', '电视柜', '储物柜'],
        suitableStructure: ['平开门'],
        suitableLoad: ['低', '中'],
        suitableFrequency: ['低', '中'],
        budgetLevel: '经济型',
        features: '结构简单，价格经济，安装方便。适用于一般承重要求的平开门家具，是最常见的合页类型。',
        installTips: '1. 根据门板重量选择合页数量，一般每扇门安装2-3个；\n2. 合页间距应均匀分布；\n3. 安装时注意合页开启方向；\n4. 使用配套螺丝固定，确保牢固。',
        cautions: '1. 不适合重型门板；\n2. 无缓冲功能，关闭时有噪音；\n3. 长期使用可能产生松动，需定期检查紧固。'
    },
    {
        id: 'hinge_002',
        name: '缓冲合页',
        category: '合页类',
        suitableFurniture: ['衣柜', '书柜', '鞋柜', '床头柜', '电视柜', '储物柜'],
        suitableStructure: ['平开门'],
        suitableLoad: ['低', '中', '高'],
        suitableFrequency: ['中', '高'],
        budgetLevel: '标准型',
        features: '内置液压缓冲装置，关门时自动减速，实现静音关闭。有效防止夹手，提升使用体验和安全性。',
        installTips: '1. 缓冲合页通常比普通合页体积大，需预留足够安装空间；\n2. 安装前确认门板厚度是否适配；\n3. 缓冲力度可根据需要调节；\n4. 建议使用电动螺丝刀安装，确保力度均匀。',
        cautions: '1. 缓冲器为精密部件，避免碰撞；\n2. 不适合用于玻璃门；\n3. 低温环境下缓冲效果可能减弱；\n4. 定期检查缓冲功能是否正常。'
    },
    {
        id: 'hinge_003',
        name: '大角度合页',
        category: '合页类',
        suitableFurniture: ['衣柜', '书柜', '储物柜'],
        suitableStructure: ['平开门'],
        suitableLoad: ['中', '高'],
        suitableFrequency: ['中', '高'],
        budgetLevel: '标准型',
        features: '开启角度可达165°或更大，便于取放物品。适合转角柜、L型衣柜等需要大角度开启的场景。',
        installTips: '1. 安装前确认柜体周围有足够的开启空间；\n2. 大角度合页安装位置要求更精确；\n3. 建议配合门板限位器使用；\n4. 注意合页的最大承重能力。',
        cautions: '1. 开启时注意避免门板碰撞墙壁或其他物品；\n2. 大角度开启时门板重量对合页压力增大；\n3. 不适合狭小空间使用。'
    },
    {
        id: 'hinge_004',
        name: '玻璃门合页',
        category: '合页类',
        suitableFurniture: ['书柜', '电视柜', '储物柜'],
        suitableStructure: ['平开门'],
        suitableLoad: ['低', '中'],
        suitableFrequency: ['低', '中', '高'],
        budgetLevel: '标准型',
        features: '专为玻璃门设计，采用夹持式安装，无需在玻璃上打孔。外观简洁美观，适合展示柜、书柜等。',
        installTips: '1. 安装前测量玻璃厚度，选择合适规格；\n2. 夹持力度要适中，过紧会损坏玻璃；\n3. 建议每扇玻璃门安装3个以上合页；\n4. 安装时使用软垫保护玻璃。',
        cautions: '1. 仅适用于钢化玻璃，普通玻璃有破裂风险；\n2. 玻璃门重量有限制，不宜过重；\n3. 定期检查夹持是否松动；\n4. 避免用力过猛开关门。'
    },
    {
        id: 'hinge_005',
        name: '重型缓冲合页',
        category: '合页类',
        suitableFurniture: ['衣柜', '书柜', '储物柜'],
        suitableStructure: ['平开门'],
        suitableLoad: ['高'],
        suitableFrequency: ['高'],
        budgetLevel: '高配型',
        features: '专为重型门板设计，承重能力强，配备强力缓冲系统。适合实木门、大型衣柜门等重型应用场景。',
        installTips: '1. 使用加长螺丝固定，确保承重能力；\n2. 安装位置需要加强板材支撑；\n3. 建议每扇门安装3-4个合页；\n4. 安装后测试缓冲效果和承重稳定性。',
        cautions: '1. 确保柜体板材能承受门板重量；\n2. 重型门板对铰链磨损大，需定期维护；\n3. 缓冲器损坏后应及时更换；\n4. 开关门时避免用力过猛。'
    }
];

/**
 * 滑轨类五金数据
 */
const slideData = [
    {
        id: 'slide_001',
        name: '滚轮滑轨',
        category: '滑轨类',
        suitableFurniture: ['床头柜', '书桌', '电视柜', '储物柜'],
        suitableStructure: ['抽屉式'],
        suitableLoad: ['低'],
        suitableFrequency: ['低'],
        budgetLevel: '经济型',
        features: '采用滚轮滑动结构，价格经济实惠。适合轻型抽屉使用，滑动顺畅但稳定性一般。',
        installTips: '1. 安装时确保滑轨水平；\n2. 左右滑轨需平行对齐；\n3. 抽屉宽度不宜过大；\n4. 安装前测量抽屉侧板高度。',
        cautions: '1. 承重能力有限，不适合重型抽屉；\n2. 长期使用滚轮可能磨损；\n3. 滑动时有一定噪音；\n4. 不具备缓冲功能。'
    },
    {
        id: 'slide_002',
        name: '钢珠滑轨',
        category: '滑轨类',
        suitableFurniture: ['衣柜', '床头柜', '书桌', '电视柜', '储物柜'],
        suitableStructure: ['抽屉式'],
        suitableLoad: ['低', '中'],
        suitableFrequency: ['低', '中', '高'],
        budgetLevel: '经济型',
        features: '采用钢珠轴承结构，滑动顺畅稳定。性价比高，是目前应用最广泛的滑轨类型。',
        installTips: '1. 选择合适长度，一般为抽屉深度或略短；\n2. 安装高度根据抽屉侧板确定；\n3. 确保滑轨完全拉出时不脱落；\n4. 定期清理滑轨内灰尘。',
        cautions: '1. 避免超载使用；\n2. 钢珠脱落会影响滑动；\n3. 潮湿环境需注意防锈；\n4. 不具备静音功能。'
    },
    {
        id: 'slide_003',
        name: '三节滑轨',
        category: '滑轨类',
        suitableFurniture: ['衣柜', '书桌', '电视柜', '储物柜'],
        suitableStructure: ['抽屉式'],
        suitableLoad: ['中', '高'],
        suitableFrequency: ['中', '高'],
        budgetLevel: '标准型',
        features: '三节式全拉出设计，抽屉可完全拉出，方便取物。承重能力强，适合深抽屉使用。',
        installTips: '1. 三节滑轨安装要求精度较高；\n2. 测量抽屉深度选择合适长度；\n3. 安装时注意内外轨配合；\n4. 建议预留5-10mm间隙。',
        cautions: '1. 全拉出时注意抽屉平衡；\n2. 避免拉出后过度下压；\n3. 定期检查滑轨固定螺丝；\n4. 不适合过浅的抽屉。'
    },
    {
        id: 'slide_004',
        name: '隐藏滑轨',
        category: '滑轨类',
        suitableFurniture: ['衣柜', '书桌', '电视柜', '储物柜'],
        suitableStructure: ['抽屉式'],
        suitableLoad: ['中', '高'],
        suitableFrequency: ['中', '高'],
        budgetLevel: '高配型',
        features: '安装在抽屉底部，侧面不可见，美观大方。配合缓冲功能，实现静音关闭，提升档次。',
        installTips: '1. 需要抽屉底部预留安装槽；\n2. 安装精度要求高，建议使用模具定位；\n3. 根据抽屉宽度选择合适承重规格；\n4. 安装后调节高度使抽屉面与柜体平齐。',
        cautions: '1. 对抽屉加工精度要求高；\n2. 安装较复杂，建议专业人员操作；\n3. 价格较高；\n4. 维修更换较麻烦。'
    },
    {
        id: 'slide_005',
        name: '缓冲滑轨',
        category: '滑轨类',
        suitableFurniture: ['衣柜', '床头柜', '书桌', '电视柜', '储物柜'],
        suitableStructure: ['抽屉式'],
        suitableLoad: ['中', '高'],
        suitableFrequency: ['中', '高'],
        budgetLevel: '标准型',
        features: '内置缓冲装置，关闭时自动减速静音。保护抽屉和物品，提升使用体验和安全性。',
        installTips: '1. 缓冲滑轨较普通滑轨体积大；\n2. 安装时预留足够空间；\n3. 缓冲力度可根据需要调节；\n4. 确保缓冲器方向正确。',
        cautions: '1. 缓冲器为精密部件，避免碰撞；\n2. 低温环境缓冲效果可能减弱；\n3. 缓冲器损坏后需整体更换；\n4. 价格高于普通滑轨。'
    },
    {
        id: 'slide_006',
        name: '重型三节滑轨',
        category: '滑轨类',
        suitableFurniture: ['衣柜', '储物柜'],
        suitableStructure: ['抽屉式'],
        suitableLoad: ['高'],
        suitableFrequency: ['高'],
        budgetLevel: '高配型',
        features: '加厚钢材制造，承重可达50kg以上。适合存放重物的抽屉，如工具柜、储物柜等。',
        installTips: '1. 使用加长加粗螺丝固定；\n2. 柜体侧板需有足够强度；\n3. 建议配合加强型抽屉底板；\n4. 安装后进行承重测试。',
        cautions: '1. 确保柜体能承受抽屉满载重量；\n2. 避免超载使用；\n3. 定期检查固定螺丝；\n4. 重载时开关门需注意安全。'
    }
];

/**
 * 拉手类五金数据
 */
const handleData = [
    {
        id: 'handle_001',
        name: '圆钮拉手',
        category: '拉手类',
        suitableFurniture: ['衣柜', '书柜', '鞋柜', '床头柜', '电视柜', '储物柜'],
        suitableStructure: ['平开门', '抽屉式'],
        suitableLoad: ['低', '中', '高'],
        suitableFrequency: ['低', '中', '高'],
        budgetLevel: '经济型',
        features: '造型简洁，安装方便，价格实惠。适合各种风格的家具，是最常见的拉手类型。',
        installTips: '1. 安装位置一般在门板或抽屉面上方1/3处；\n2. 使用配套螺丝，确保长度合适；\n3. 安装时保持拉手水平；\n4. 多个门板的拉手应保持高度一致。',
        cautions: '1. 突出式拉手可能造成磕碰；\n2. 有儿童的家庭建议选择圆角设计；\n3. 定期检查是否松动；\n4. 金属拉手需注意防锈。'
    },
    {
        id: 'handle_002',
        name: '长条拉手',
        category: '拉手类',
        suitableFurniture: ['衣柜', '书柜', '电视柜', '储物柜'],
        suitableStructure: ['平开门', '抽屉式'],
        suitableLoad: ['低', '中', '高'],
        suitableFrequency: ['中', '高'],
        budgetLevel: '标准型',
        features: '线条流畅，现代感强，握持舒适。适合现代简约风格的家具，可用于门板或抽屉。',
        installTips: '1. 长条拉手安装需要两个固定点；\n2. 测量好孔距再打孔；\n3. 安装时确保拉手水平；\n4. 可横向或竖向安装。',
        cautions: '1. 安装孔距需精确；\n2. 较长的拉手可能影响柜门开启；\n3. 定期检查两端固定螺丝；\n4. 避免悬挂重物。'
    },
    {
        id: 'handle_003',
        name: '暗拉手',
        category: '拉手类',
        suitableFurniture: ['衣柜', '书柜', '鞋柜', '电视柜', '储物柜'],
        suitableStructure: ['平开门', '抽屉式'],
        suitableLoad: ['低', '中', '高'],
        suitableFrequency: ['中', '高'],
        budgetLevel: '标准型',
        features: '嵌入式设计，与门板平齐，美观不占空间。适合现代简约风格，避免磕碰。',
        installTips: '1. 需要在门板上开槽安装；\n2. 开槽尺寸要精确；\n3. 安装后表面应与门板平齐；\n4. 建议使用专业工具开槽。',
        cautions: '1. 对门板加工精度要求高；\n2. 开槽会降低门板强度；\n3. 安装较复杂；\n4. 不适合过薄的门板。'
    },
    {
        id: 'handle_004',
        name: '免拉手方案',
        category: '拉手类',
        suitableFurniture: ['衣柜', '书柜', '电视柜', '储物柜'],
        suitableStructure: ['平开门', '抽屉式'],
        suitableLoad: ['低', '中', '高'],
        suitableFrequency: ['中', '高'],
        budgetLevel: '高配型',
        features: '无需安装拉手，通过门板造型或反弹器实现开关。外观简洁，现代感强，清洁方便。',
        installTips: '1. 通常配合反弹器使用；\n2. 门板需要预留开启缝隙；\n3. 门板边缘可做凹槽便于开启；\n4. 安装反弹器需预留空间。',
        cautions: '1. 反弹器质量影响使用体验；\n2. 门板需定期调整；\n3. 老人和儿童可能不习惯；\n4. 维修成本较高。'
    },
    {
        id: 'handle_005',
        name: '隐藏式拉手',
        category: '拉手类',
        suitableFurniture: ['衣柜', '书柜', '储物柜'],
        suitableStructure: ['平开门'],
        suitableLoad: ['低', '中', '高'],
        suitableFrequency: ['中', '高'],
        budgetLevel: '高配型',
        features: '安装在门板边缘，从正面不可见。保持家具外观完整性，适合高端定制家具。',
        installTips: '1. 安装在门板侧边或顶边；\n2. 需要预留足够的开启空间；\n3. 柜体需有相应设计配合；\n4. 建议配合门板造型设计。',
        cautions: '1. 需要在设计阶段规划；\n2. 改装难度大；\n3. 开启力度需要适应；\n4. 价格较高。'
    }
];

/**
 * 连接件类五金数据
 */
const connectorData = [
    {
        id: 'connector_001',
        name: '三合一连接件',
        category: '连接件类',
        suitableFurniture: ['衣柜', '书柜', '鞋柜', '床头柜', '书桌', '电视柜', '储物柜'],
        suitableStructure: ['平开门', '移门', '翻门', '抽屉式', '开放式'],
        suitableLoad: ['低', '中', '高'],
        suitableFrequency: ['低', '中', '高'],
        budgetLevel: '标准型',
        features: '由偏心轮、连接杆、预埋件三部分组成，连接牢固，可拆卸。是板式家具最常用的连接方式。',
        installTips: '1. 使用专用打孔模具定位；\n2. 预埋件需完全打入板内；\n3. 偏心轮箭头指向安装方向；\n4. 锁紧时力度适中。',
        cautions: '1. 打孔精度要求高；\n2. 多次拆卸会影响连接强度；\n3. 预埋件需选用优质塑料；\n4. 建议预留备用孔位。'
    },
    {
        id: 'connector_002',
        name: '木榫连接',
        category: '连接件类',
        suitableFurniture: ['衣柜', '书柜', '鞋柜', '床头柜', '书桌', '电视柜', '储物柜'],
        suitableStructure: ['平开门', '移门', '翻门', '抽屉式', '开放式'],
        suitableLoad: ['低', '中'],
        suitableFrequency: ['低', '中'],
        budgetLevel: '经济型',
        features: '传统连接方式，通过木榫定位配合胶水固定。连接牢固但不可拆卸，适合固定式家具。',
        installTips: '1. 木榫孔需精确对齐；\n2. 使用木工胶增强连接；\n3. 木榫直径应略大于孔径；\n4. 安装后需等待胶水固化。',
        cautions: '1. 连接后不可拆卸；\n2. 对加工精度要求高；\n3. 受潮后可能松动；\n4. 不适合需要拆装的家。'
    },
    {
        id: 'connector_003',
        name: '螺钉连接',
        category: '连接件类',
        suitableFurniture: ['衣柜', '书柜', '鞋柜', '床头柜', '书桌', '电视柜', '储物柜'],
        suitableStructure: ['平开门', '移门', '翻门', '抽屉式', '开放式'],
        suitableLoad: ['低', '中'],
        suitableFrequency: ['低', '中'],
        budgetLevel: '经济型',
        features: '最简单的连接方式，直接使用螺钉固定。安装方便，但连接强度和美观性一般。',
        installTips: '1. 先钻孔再拧螺钉，避免板材开裂；\n2. 使用沉头螺钉保持表面平整；\n3. 螺钉长度要适中；\n4. 可配合木工胶增强。',
        cautions: '1. 多次拆装会导致孔位变大；\n2. 连接强度有限；\n3. 螺钉头外露影响美观；\n4. 不适合承重较大的部位。'
    },
    {
        id: 'connector_004',
        name: '角码连接',
        category: '连接件类',
        suitableFurniture: ['衣柜', '书柜', '书桌', '电视柜', '储物柜'],
        suitableStructure: ['平开门', '移门', '翻门', '抽屉式', '开放式'],
        suitableLoad: ['中', '高'],
        suitableFrequency: ['中', '高'],
        budgetLevel: '标准型',
        features: '金属角码配合螺钉连接，强度高，安装简便。适合承重要求较高的家具，如书桌、书柜等。',
        installTips: '1. 选择合适尺寸的角码；\n2. 角码应紧贴板面；\n3. 使用配套螺钉固定；\n4. 可选择隐藏式角码提升美观。',
        cautions: '1. 角码会影响外观；\n2. 需要预留安装空间；\n3. 选择防锈材质的角码；\n4. 定期检查螺钉是否松动。'
    },
    {
        id: 'connector_005',
        name: '隐形连接件',
        category: '连接件类',
        suitableFurniture: ['衣柜', '书柜', '电视柜', '储物柜'],
        suitableStructure: ['平开门', '移门', '开放式'],
        suitableLoad: ['中', '高'],
        suitableFrequency: ['中', '高'],
        budgetLevel: '高配型',
        features: '从外观完全看不到连接件，美观高端。需要专用设备安装，适合高端定制家具。',
        installTips: '1. 需要专用的CNC加工设备；\n2. 安装精度要求极高；\n3. 建议由专业人员操作；\n4. 严格按照厂家说明安装。',
        cautions: '1. 安装设备成本高；\n2. 对板材要求高；\n3. 维修更换困难；\n4. 价格较高。'
    }
];

/**
 * 辅助五金类数据
 */
const auxiliaryData = [
    {
        id: 'auxiliary_001',
        name: '反弹器',
        category: '辅助五金类',
        suitableFurniture: ['衣柜', '书柜', '电视柜', '储物柜'],
        suitableStructure: ['平开门', '抽屉式'],
        suitableLoad: ['低', '中'],
        suitableFrequency: ['中', '高'],
        budgetLevel: '标准型',
        features: '按压式开门装置，配合免拉手设计使用。轻轻按压即可弹开门板，方便实用。',
        installTips: '1. 安装位置在门板中心；\n2. 调节弹力使门板弹出适当距离；\n3. 确保门板能完全关闭；\n4. 配合磁吸使用效果更好。',
        cautions: '1. 反弹器有一定使用寿命；\n2. 弹力会随时间减弱；\n3. 门板过重会影响效果；\n4. 需要定期调整维护。'
    },
    {
        id: 'auxiliary_002',
        name: '气撑',
        category: '辅助五金类',
        suitableFurniture: ['衣柜', '书柜', '储物柜'],
        suitableStructure: ['翻门'],
        suitableLoad: ['低', '中', '高'],
        suitableFrequency: ['中', '高'],
        budgetLevel: '标准型',
        features: '用于上翻门支撑，可停留在任意角度。方便取物，避免门板突然落下造成危险。',
        installTips: '1. 根据门板重量选择合适规格；\n2. 安装位置要精确计算；\n3. 左右各安装一个保持平衡；\n4. 调节气撑力度使开启轻松。',
        cautions: '1. 气撑有一定压力，安装注意安全；\n2. 低温环境效果可能减弱；\n3. 使用寿命有限，需定期更换；\n4. 关门时需用力按压。'
    },
    {
        id: 'auxiliary_003',
        name: '层板托',
        category: '辅助五金类',
        suitableFurniture: ['衣柜', '书柜', '鞋柜', '电视柜', '储物柜'],
        suitableStructure: ['平开门', '移门', '开放式'],
        suitableLoad: ['低', '中', '高'],
        suitableFrequency: ['低', '中', '高'],
        budgetLevel: '经济型',
        features: '用于支撑活动层板，安装简便，层板高度可调节。是最常用的层板支撑方式。',
        installTips: '1. 同一层板两侧层板托需水平对齐；\n2. 根据层板深度确定安装数量；\n3. 深层板需增加中间支撑；\n4. 使用水平仪确保水平。',
        cautions: '1. 层板托承重有限，不宜超载；\n2. 活动层板可能滑动；\n3. 建议配合层板销使用；\n4. 定期检查是否松动。'
    },
    {
        id: 'auxiliary_004',
        name: '调节脚',
        category: '辅助五金类',
        suitableFurniture: ['衣柜', '书柜', '鞋柜', '书桌', '电视柜', '储物柜'],
        suitableStructure: ['平开门', '移门', '翻门', '抽屉式', '开放式'],
        suitableLoad: ['低', '中', '高'],
        suitableFrequency: ['低', '中', '高'],
        budgetLevel: '经济型',
        features: '用于调整家具高度和水平，适应不平地面。保护家具底部，方便清洁。',
        installTips: '1. 安装位置在家具底部四角；\n2. 大型家具需增加中间支撑；\n3. 调节高度使家具水平；\n4. 调节后锁紧螺母固定。',
        cautions: '1. 调节脚承重有限；\n2. 过高的调节会影响稳定性；\n3. 定期检查是否松动；\n4. 软地面需使用垫片。'
    },
    {
        id: 'auxiliary_005',
        name: '衣通托',
        category: '辅助五金类',
        suitableFurniture: ['衣柜'],
        suitableStructure: ['平开门', '移门', '开放式'],
        suitableLoad: ['中', '高'],
        suitableFrequency: ['中', '高'],
        budgetLevel: '经济型',
        features: '用于支撑挂衣杆，配合衣通使用。安装简便，可根据需要调节高度。',
        installTips: '1. 安装高度根据使用者身高确定；\n2. 左右衣通托需水平对齐；\n3. 使用加长螺丝增强承重；\n4. 配合伸缩衣通使用更灵活。',
        cautions: '1. 承重能力有限，不宜挂放过多衣物；\n2. 衣通托间距不宜过大；\n3. 定期检查是否松动；\n4. 避免集中挂放重物。'
    },
    {
        id: 'auxiliary_006',
        name: '拉篮',
        category: '辅助五金类',
        suitableFurniture: ['衣柜', '鞋柜', '储物柜'],
        suitableStructure: ['平开门', '移门'],
        suitableLoad: ['中', '高'],
        suitableFrequency: ['中', '高'],
        budgetLevel: '高配型',
        features: '金属框架结构，可拉出使用。充分利用柜内空间，方便物品分类存放和取用。',
        installTips: '1. 根据柜体尺寸选择合适规格；\n2. 安装滑轨要水平对齐；\n3. 预留足够的拉出空间；\n4. 固定要牢固可靠。',
        cautions: '1. 拉篮有一定重量，影响承重；\n2. 安装较复杂；\n3. 价格较高；\n4. 需要定期清洁维护。'
    },
    {
        id: 'auxiliary_007',
        name: '裤架',
        category: '辅助五金类',
        suitableFurniture: ['衣柜'],
        suitableStructure: ['平开门', '移门'],
        suitableLoad: ['中'],
        suitableFrequency: ['中', '高'],
        budgetLevel: '标准型',
        features: '专门用于悬挂裤子，可拉出设计方便取用。保持裤子平整，节省空间。',
        installTips: '1. 安装高度要便于取用；\n2. 确保拉出顺畅；\n3. 左右滑轨要平行；\n4. 预留足够的拉出空间。',
        cautions: '1. 承重有限，不宜挂放过多；\n2. 裤架导轨需定期清洁；\n3. 安装需要一定空间；\n4. 价格中等。'
    },
    {
        id: 'auxiliary_008',
        name: '移门滑轮',
        category: '辅助五金类',
        suitableFurniture: ['衣柜', '书柜', '电视柜', '储物柜'],
        suitableStructure: ['移门'],
        suitableLoad: ['低', '中', '高'],
        suitableFrequency: ['中', '高'],
        budgetLevel: '标准型',
        features: '移门的核心五金，决定移门的滑动效果。好的滑轮静音、顺滑、耐用。',
        installTips: '1. 上下滑轮需配套使用；\n2. 安装位置要精确；\n3. 调节高度使门板垂直；\n4. 定期清洁滑轨。',
        cautions: '1. 滑轮质量直接影响使用体验；\n2. 定期检查滑轮磨损；\n3. 门板重量要与滑轮承重匹配；\n4. 避免用力过猛推拉。'
    }
];

// ============================================
// 数据整合
// ============================================

/**
 * 五金产品总数据
 * 将各类五金数据整合为一个对象
 */
const hardwareDatabase = {
    hinge: hingeData,
    slide: slideData,
    handle: handleData,
    connector: connectorData,
    auxiliary: auxiliaryData
};

/**
 * 获取所有五金产品列表
 * @returns {Array} 所有五金产品数组
 */
function getAllHardware() {
    const allHardware = [];
    for (const category in hardwareDatabase) {
        hardwareDatabase[category].forEach(item => {
            allHardware.push(item);
        });
    }
    return allHardware;
}

/**
 * 根据类别获取五金产品
 * @param {string} category - 五金类别
 * @returns {Array} 该类别的五金产品数组
 */
function getHardwareByCategory(category) {
    const categoryMap = {
        '合页类': 'hinge',
        '滑轨类': 'slide',
        '拉手类': 'handle',
        '连接件类': 'connector',
        '辅助五金类': 'auxiliary'
    };
    const key = categoryMap[category];
    return key ? hardwareDatabase[key] : [];
}

/**
 * 根据ID获取五金产品
 * @param {string} id - 产品ID
 * @returns {Object|null} 产品对象或null
 */
function getHardwareById(id) {
    const allHardware = getAllHardware();
    return allHardware.find(item => item.id === id) || null;
}

// ============================================
// 家具类型与结构配置
// ============================================

/**
 * 家具类型配置
 */
const furnitureTypes = [
    { id: 'wardrobe', name: '衣柜', defaultWidth: 1800, defaultHeight: 2200, defaultDepth: 600 },
    { id: 'bookcase', name: '书柜', defaultWidth: 800, defaultHeight: 2000, defaultDepth: 350 },
    { id: 'shoeCabinet', name: '鞋柜', defaultWidth: 1000, defaultHeight: 1000, defaultDepth: 350 },
    { id: 'bedsideCabinet', name: '床头柜', defaultWidth: 500, defaultHeight: 550, defaultDepth: 450 },
    { id: 'desk', name: '书桌', defaultWidth: 1200, defaultHeight: 750, defaultDepth: 600 },
    { id: 'tvCabinet', name: '电视柜', defaultWidth: 1500, defaultHeight: 450, defaultDepth: 450 },
    { id: 'storageCabinet', name: '储物柜', defaultWidth: 800, defaultHeight: 1800, defaultDepth: 400 }
];

/**
 * 结构形式配置
 */
const structureTypes = [
    { id: 'hingedDoor', name: '平开门' },
    { id: 'slidingDoor', name: '移门' },
    { id: 'flipDoor', name: '翻门' },
    { id: 'drawer', name: '抽屉式' },
    { id: 'open', name: '开放式' }
];

/**
 * 承重等级配置
 */
const loadLevels = [
    { id: 'low', name: '低', description: '存放轻量物品，如衣物、书籍等' },
    { id: 'medium', name: '中', description: '存放中等重量物品，如小型电器、杂物等' },
    { id: 'high', name: '高', description: '存放较重物品，如工具、大型电器等' }
];

/**
 * 使用频率配置
 */
const frequencyLevels = [
    { id: 'low', name: '低', description: '偶尔使用，如季节性物品存储' },
    { id: 'medium', name: '中', description: '经常使用，如日常用品存储' },
    { id: 'high', name: '高', description: '频繁使用，如每日取放的物品' }
];

/**
 * 预算等级配置
 */
const budgetLevels = [
    { id: 'economy', name: '经济型', description: '基础功能，性价比高' },
    { id: 'standard', name: '标准型', description: '功能完善，品质可靠' },
    { id: 'premium', name: '高配型', description: '高端配置，体验优越' }
];

/**
 * 风格偏好配置
 */
const stylePreferences = [
    { id: 'simple', name: '简约' },
    { id: 'regular', name: '常规' },
    { id: 'hidden', name: '隐藏式' }
];

/**
 * 板材厚度配置
 */
const boardThickness = [
    { value: 15, name: '15mm' },
    { value: 18, name: '18mm' },
    { value: 22, name: '22mm' },
    { value: 25, name: '25mm' }
];

// ============================================
// 推荐规则配置
// ============================================

/**
 * 推荐评分权重配置
 */
const scoreWeights = {
    furnitureType: 15,      // 家具类型匹配权重
    structure: 20,          // 结构形式匹配权重
    loadLevel: 15,          // 承重等级匹配权重
    frequency: 15,          // 使用频率匹配权重
    budgetLevel: 20,        // 预算等级匹配权重
    silence: 10,            // 静音需求匹配权重
    buffer: 10,             // 缓冲需求匹配权重
    style: 10               // 风格偏好匹配权重
};

/**
 * 预算等级对应关系
 */
const budgetMapping = {
    '经济型': 'economy',
    '标准型': 'standard',
    '高配型': 'premium'
};

/**
 * 结构与五金类别映射
 */
const structureHardwareMap = {
    '平开门': ['合页类', '拉手类', '连接件类', '辅助五金类'],
    '移门': ['辅助五金类', '连接件类'],
    '翻门': ['辅助五金类', '连接件类'],
    '抽屉式': ['滑轨类', '拉手类', '连接件类'],
    '开放式': ['辅助五金类', '连接件类']
};