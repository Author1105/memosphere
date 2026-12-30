    const STORAGE_KEY = 'memosphere:state:v1';
    const APP_VERSION = '1.0.0';
    const CHINA_PATH = '__CHINA_PATH__';

    const THEMES = [
      { id: 'snow', name: '雪原白', hint: '清透、留白、像一页雪地手帐' },
      { id: 'lake', name: '湖蓝', hint: '湿润、安静、像走进一汪深湖' },
      { id: 'night', name: '星夜', hint: '深蓝、微光、像把旅程放进夜空' },
    ];

    const WEATHERS = [
      { id: 'clear', name: '晴', icon: 'sun', fog: 0.05, cloud: 0.22, particle: null },
      { id: 'cloudy', name: '多云', icon: 'cloud', fog: 0.13, cloud: 0.62, particle: null },
      { id: 'rain', name: '雨', icon: 'rain', fog: 0.26, cloud: 0.82, particle: 'rain' },
      { id: 'snow', name: '雪', icon: 'snow', fog: 0.22, cloud: 0.7, particle: 'snow' },
      { id: 'mist', name: '雾', icon: 'fog', fog: 0.44, cloud: 0.5, particle: null },
    ];

    const MOODS = ['雀跃', '平静', '想念', '好奇', '温柔', '被风吹过'];

    const MATERIALS = [
      { id: 'tile', name: '青瓦 / 瓷砖' },
      { id: 'glass', name: '玻璃幕墙' },
      { id: 'brick', name: '暖砖' },
      { id: 'wood', name: '木构' },
      { id: 'stone', name: '石材' },
      { id: 'metal', name: '金属' },
    ];

    const QUALITY = {
      high: { name: '高清', dpr: 2, fps: 60, shadows: true, particles: 1 },
      balanced: { name: '均衡', dpr: 1.5, fps: 48, shadows: true, particles: 0.7 },
      performance: { name: '流畅', dpr: 1.15, fps: 36, shadows: false, particles: 0.45 },
    };

    const CITIES = [
      {
        id: 'dali', name: '大理', en: 'DALI', province: '云南', lon: 100.23, lat: 25.60,
        tagline: '苍山洱海，风花雪月', style: 'lake', terrain: 'mountain', water: true,
        landmark: 'pagoda', landmarkName: '崇圣寺三塔', trees: 'willow', buildings: 'white',
        bestHour: 17.6, bestWeather: 'clear',
        palette: { ground: '#8fa870', water: '#7fa9b8', wall: '#f1eadc', roof: '#4e5d62', accent: '#b75b49', nature: '#5c7d4b', haze: '#d8cbb6' },
        camera: { yaw: 0.62, pitch: 0.29, dist: 42 },
      },
      {
        id: 'shanghai', name: '上海', en: 'SHANGHAI', province: '上海', lon: 121.47, lat: 31.23,
        tagline: '江风穿过万国建筑', style: 'metropolis', terrain: 'coast', water: true,
        landmark: 'glassTower', landmarkName: '东方明珠', trees: 'plane', buildings: 'glass',
        bestHour: 19.9, bestWeather: 'clear',
        palette: { ground: '#8b8b8a', water: '#547b8b', wall: '#8fa4ae', roof: '#4a5560', accent: '#d9b06c', nature: '#55735a', haze: '#b9c3c9' },
        camera: { yaw: 0.4, pitch: 0.27, dist: 45 },
      },
      {
        id: 'hangzhou', name: '杭州', en: 'HANGZHOU', province: '浙江', lon: 120.16, lat: 30.27,
        tagline: '一湖烟雨，半城桂香', style: 'lake', terrain: 'lake', water: true,
        landmark: 'pagoda', landmarkName: '雷峰塔', trees: 'willow', buildings: 'white',
        bestHour: 9.2, bestWeather: 'mist',
        palette: { ground: '#8ea27c', water: '#83a9ae', wall: '#efe9db', roof: '#4f5b5f', accent: '#b4564d', nature: '#5f8055', haze: '#d5ddda' },
        camera: { yaw: 0.5, pitch: 0.25, dist: 38 },
      },
      {
        id: 'chengdu', name: '成都', en: 'CHENGDU', province: '四川', lon: 104.07, lat: 30.67,
        tagline: '茶馆、竹影与慢时光', style: 'oldTown', terrain: 'plain', water: false,
        landmark: 'courtyard', landmarkName: '宽窄巷子', trees: 'bamboo', buildings: 'wood',
        bestHour: 18.3, bestWeather: 'cloudy',
        palette: { ground: '#9b927e', water: '#7f9a9e', wall: '#d9cbb6', roof: '#4a4f4c', accent: '#a74f3d', nature: '#5b7449', haze: '#cec6b6' },
        camera: { yaw: 0.3, pitch: 0.36, dist: 34 },
      },
      {
        id: 'beijing', name: '北京', en: 'BEIJING', province: '北京', lon: 116.40, lat: 39.90,
        tagline: '红墙、灰瓦与鸽哨', style: 'historic', terrain: 'plain', water: false,
        landmark: 'temple', landmarkName: '故宫角楼', trees: 'pine', buildings: 'brick',
        bestHour: 16.4, bestWeather: 'clear',
        palette: { ground: '#a09582', water: '#7f9a9e', wall: '#b74b3f', roof: '#d3a34f', accent: '#8f3a30', nature: '#4c694d', haze: '#d4c7b3' },
        camera: { yaw: 0.52, pitch: 0.32, dist: 40 },
      },
      {
        id: 'xian', name: '西安', en: "XI'AN", province: '陕西', lon: 108.94, lat: 34.34,
        tagline: '城墙以内，长安仍在', style: 'historic', terrain: 'plain', water: false,
        landmark: 'wall', landmarkName: '明城墙', trees: 'pine', buildings: 'brick',
        bestHour: 19.2, bestWeather: 'clear',
        palette: { ground: '#a2957d', water: '#7f9a9e', wall: '#a88e71', roof: '#55504a', accent: '#9b3f31', nature: '#5a6f4c', haze: '#cfc2ac' },
        camera: { yaw: 0.46, pitch: 0.3, dist: 42 },
      },
      {
        id: 'xiamen', name: '厦门', en: 'XIAMEN', province: '福建', lon: 118.09, lat: 24.48,
        tagline: '海风把红屋顶吹亮', style: 'coast', terrain: 'coast', water: true,
        landmark: 'lighthouse', landmarkName: '鼓浪屿灯塔', trees: 'palm', buildings: 'redRoof',
        bestHour: 17.9, bestWeather: 'clear',
        palette: { ground: '#bcae8b', water: '#5d9bad', wall: '#e7d9c4', roof: '#a94e3f', accent: '#c9854f', nature: '#557e53', haze: '#c9d8d8' },
        camera: { yaw: 0.55, pitch: 0.25, dist: 40 },
      },
      {
        id: 'lhasa', name: '拉萨', en: 'LHASA', province: '西藏', lon: 91.13, lat: 29.65,
        tagline: '云在屋顶，光在山上', style: 'highland', terrain: 'snow', water: false,
        landmark: 'palace', landmarkName: '布达拉宫', trees: 'pine', buildings: 'white',
        bestHour: 15.8, bestWeather: 'clear',
        palette: { ground: '#a99a7c', water: '#7f9a9e', wall: '#efe7d6', roof: '#8d3b2e', accent: '#c49a4d', nature: '#5c6e52', haze: '#d8d7cf' },
        camera: { yaw: 0.38, pitch: 0.32, dist: 46 },
      },
      {
        id: 'suzhou', name: '苏州', en: 'SUZHOU', province: '江苏', lon: 120.62, lat: 31.30,
        tagline: '水巷、漏窗与一树桂花', style: 'canal', terrain: 'waterTown', water: true,
        landmark: 'bridge', landmarkName: '枫桥', trees: 'willow', buildings: 'white',
        bestHour: 8.6, bestWeather: 'mist',
        palette: { ground: '#9a9688', water: '#7c9ea3', wall: '#f0ebdf', roof: '#3f4b4f', accent: '#8e5a48', nature: '#5d7a52', haze: '#d7dedb' },
        camera: { yaw: 0.26, pitch: 0.31, dist: 34 },
      },
      {
        id: 'guilin', name: '桂林', en: 'GUILIN', province: '广西', lon: 110.29, lat: 25.27,
        tagline: '江作青罗带，山如碧玉簪', style: 'karst', terrain: 'karst', water: true,
        landmark: 'karst', landmarkName: '象鼻山', trees: 'bamboo', buildings: 'white',
        bestHour: 10.2, bestWeather: 'mist',
        palette: { ground: '#8a9c76', water: '#7aa7a4', wall: '#e8e0cf', roof: '#4b5450', accent: '#9b5c44', nature: '#4f795a', haze: '#d3ddd5' },
        camera: { yaw: 0.6, pitch: 0.24, dist: 40 },
      },
      {
        id: 'sanya', name: '三亚', en: 'SANYA', province: '海南', lon: 109.51, lat: 18.25,
        tagline: '把冬天留在海那边', style: 'coast', terrain: 'coast', water: true,
        landmark: 'lighthouse', landmarkName: '天涯灯塔', trees: 'palm', buildings: 'resort',
        bestHour: 17.2, bestWeather: 'clear',
        palette: { ground: '#d3c39b', water: '#4fa4b6', wall: '#f0e9d8', roof: '#a85a45', accent: '#e0a85a', nature: '#4d8156', haze: '#c6e0e2' },
        camera: { yaw: 0.7, pitch: 0.22, dist: 38 },
      },
      {
        id: 'harbin', name: '哈尔滨', en: 'HARBIN', province: '黑龙江', lon: 126.53, lat: 45.80,
        tagline: '雪落进洋葱顶的夜色', style: 'snow', terrain: 'snow', water: false,
        landmark: 'dome', landmarkName: '圣索菲亚', trees: 'pine', buildings: 'snow',
        bestHour: 19.7, bestWeather: 'snow',
        palette: { ground: '#d9dde2', water: '#8aa1ae', wall: '#d8cbb8', roof: '#5d6b74', accent: '#b98a52', nature: '#5c6d5b', haze: '#dfe5ea' },
        camera: { yaw: 0.35, pitch: 0.3, dist: 40 },
      },
      {
        id: 'chongqing', name: '重庆', en: 'CHONGQING', province: '重庆', lon: 106.55, lat: 29.56,
        tagline: '灯火从江边一直长到山上', style: 'metropolis', terrain: 'mountain', water: true,
        landmark: 'tower', landmarkName: '洪崖洞', trees: 'plane', buildings: 'dense',
        bestHour: 20.4, bestWeather: 'mist',
        palette: { ground: '#8d8378', water: '#597b85', wall: '#8d7d6f', roof: '#494542', accent: '#d39a4d', nature: '#566a4b', haze: '#c2bab1' },
        camera: { yaw: 0.48, pitch: 0.3, dist: 44 },
      },
      {
        id: 'qingdao', name: '青岛', en: 'QINGDAO', province: '山东', lon: 120.38, lat: 36.07,
        tagline: '红瓦、绿树、碧海、蓝天', style: 'coast', terrain: 'coast', water: true,
        landmark: 'lighthouse', landmarkName: '小青岛灯塔', trees: 'pine', buildings: 'redRoof',
        bestHour: 16.9, bestWeather: 'clear',
        palette: { ground: '#a7a18e', water: '#4f8fa5', wall: '#e7d7bd', roof: '#a74c3c', accent: '#c19252', nature: '#4c7451', haze: '#c6d9dc' },
        camera: { yaw: 0.44, pitch: 0.26, dist: 41 },
      },
      {
        id: 'kunming', name: '昆明', en: 'KUNMING', province: '云南', lon: 102.83, lat: 24.88,
        tagline: '四季把花留在这里', style: 'garden', terrain: 'highland', water: true,
        landmark: 'arch', landmarkName: '金马碧鸡坊', trees: 'flower', buildings: 'white',
        bestHour: 10.8, bestWeather: 'clear',
        palette: { ground: '#8fa374', water: '#7fa9b8', wall: '#e9e1cf', roof: '#5b5f56', accent: '#c7665d', nature: '#6a8b4f', haze: '#d7dcc9' },
        camera: { yaw: 0.36, pitch: 0.3, dist: 37 },
      },
      {
        id: 'nanjing', name: '南京', en: 'NANJING', province: '江苏', lon: 118.80, lat: 32.06,
        tagline: '梧桐深处，六朝旧梦', style: 'historic', terrain: 'plain', water: true,
        landmark: 'wall', landmarkName: '明城墙', trees: 'plane', buildings: 'brick',
        bestHour: 17.1, bestWeather: 'cloudy',
        palette: { ground: '#968e7f', water: '#78949a', wall: '#b7a58a', roof: '#53514c', accent: '#98483c', nature: '#5d7150', haze: '#cec7b8' },
        camera: { yaw: 0.42, pitch: 0.3, dist: 39 },
      },
      {
        id: 'wuhan', name: '武汉', en: 'WUHAN', province: '湖北', lon: 114.31, lat: 30.59,
        tagline: '江与桥，过早与晚风', style: 'metropolis', terrain: 'river', water: true,
        landmark: 'bridge', landmarkName: '长江大桥', trees: 'plane', buildings: 'dense',
        bestHour: 18.8, bestWeather: 'cloudy',
        palette: { ground: '#949087', water: '#607f89', wall: '#a99a88', roof: '#4e5352', accent: '#b7654c', nature: '#56704f', haze: '#c9c7c0' },
        camera: { yaw: 0.5, pitch: 0.28, dist: 42 },
      },
      {
        id: 'changsha', name: '长沙', en: 'CHANGSHA', province: '湖南', lon: 112.94, lat: 28.23,
        tagline: '烟火气升到橘子洲头', style: 'metropolis', terrain: 'river', water: true,
        landmark: 'tower', landmarkName: '橘子洲', trees: 'plane', buildings: 'dense',
        bestHour: 20.1, bestWeather: 'clear',
        palette: { ground: '#958b7c', water: '#5e818b', wall: '#a59480', roof: '#4c5151', accent: '#d1794d', nature: '#58734d', haze: '#c9c2b5' },
        camera: { yaw: 0.4, pitch: 0.29, dist: 41 },
      },
      {
        id: 'urumqi', name: '乌鲁木齐', en: 'URUMQI', province: '新疆', lon: 87.62, lat: 43.83,
        tagline: '雪山下的集市与葡萄架', style: 'bazaar', terrain: 'snow', water: false,
        landmark: 'dome', landmarkName: '国际大巴扎', trees: 'poplar', buildings: 'brick',
        bestHour: 18.2, bestWeather: 'clear',
        palette: { ground: '#b09c7e', water: '#7f9a9e', wall: '#c9a97e', roof: '#7a5b45', accent: '#9f4438', nature: '#687250', haze: '#d8c9ad' },
        camera: { yaw: 0.3, pitch: 0.3, dist: 42 },
      },
      {
        id: 'hohhot', name: '呼和浩特', en: 'HOHHOT', province: '内蒙古', lon: 111.75, lat: 40.84,
        tagline: '风把草原吹成一张绿纸', style: 'grassland', terrain: 'grass', water: false,
        landmark: 'yurt', landmarkName: '草原毡房', trees: 'poplar', buildings: 'yurt',
        bestHour: 18.6, bestWeather: 'clear',
        palette: { ground: '#91a567', water: '#7f9a9e', wall: '#e5ddc8', roof: '#7a6248', accent: '#b45a44', nature: '#6d8a4b', haze: '#d4d9bd' },
        camera: { yaw: 0.25, pitch: 0.22, dist: 40 },
      },
      {
        id: 'mohe', name: '漠河', en: 'MOHE', province: '黑龙江', lon: 122.53, lat: 52.97,
        tagline: '中国最北，极光落进雪原', style: 'snow', terrain: 'snow', water: true,
        aurora: true, landmark: 'station', landmarkName: '漠河站', trees: 'pine', buildings: 'snow',
        bestHour: 21.4, bestWeather: 'clear',
        palette: { ground: '#dbe4ea', water: '#8aa9ba', wall: '#d9c9b5', roof: '#5c6b76', accent: '#d99a4e', nature: '#4e6b56', haze: '#dce7ec' },
        camera: { yaw: 0.42, pitch: 0.16, dist: 38 },
      },
    ];

    const CITY_BY_ID = Object.fromEntries(CITIES.map((c) => [c.id, c]));

    const ELEMENT_CATALOG = [
      { type: 'glassTower', name: '玻璃塔楼', cat: '建筑', icon: 'building' },
      { type: 'tower', name: '城市高塔', cat: '建筑', icon: 'tower' },
      { type: 'house', name: '民居', cat: '建筑', icon: 'house' },
      { type: 'shop', name: '临街小铺', cat: '建筑', icon: 'shop' },
      { type: 'pagoda', name: '古塔', cat: '建筑', icon: 'pagoda' },
      { type: 'temple', name: '殿宇', cat: '建筑', icon: 'temple' },
      { type: 'courtyard', name: '四合院', cat: '建筑', icon: 'house' },
      { type: 'dome', name: '穹顶建筑', cat: '建筑', icon: 'dome' },
      { type: 'lighthouse', name: '灯塔', cat: '建筑', icon: 'lighthouse' },
      { type: 'wall', name: '城墙', cat: '建筑', icon: 'wall' },
      { type: 'bridge', name: '石桥', cat: '建筑', icon: 'bridge' },
      { type: 'stiltHouse', name: '水岸吊脚楼', cat: '建筑', icon: 'house' },
      { type: 'yurt', name: '毡房', cat: '建筑', icon: 'yurt' },
      { type: 'station', name: '车站', cat: '建筑', icon: 'building' },
      { type: 'tree', name: '阔叶树', cat: '自然', icon: 'tree' },
      { type: 'pine', name: '松柏', cat: '自然', icon: 'pine' },
      { type: 'willow', name: '垂柳', cat: '自然', icon: 'willow' },
      { type: 'palm', name: '棕榈', cat: '自然', icon: 'palm' },
      { type: 'bamboo', name: '竹丛', cat: '自然', icon: 'bamboo' },
      { type: 'flower', name: '花丛', cat: '自然', icon: 'flower' },
      { type: 'rock', name: '山石', cat: '自然', icon: 'rock' },
      { type: 'person', name: '旅人', cat: '人物', icon: 'person' },
      { type: 'child', name: '小孩', cat: '人物', icon: 'child' },
      { type: 'panda', name: '大熊猫', cat: '动物', icon: 'panda' },
      { type: 'cat', name: '猫', cat: '动物', icon: 'cat' },
      { type: 'dog', name: '狗', cat: '动物', icon: 'dog' },
      { type: 'bird', name: '飞鸟', cat: '动物', icon: 'bird' },
      { type: 'boat', name: '小船', cat: '街道', icon: 'boat' },
      { type: 'dogSled', name: '狗拉雪橇', cat: '街道', icon: 'paw' },
      { type: 'car', name: '汽车', cat: '街道', icon: 'car' },
      { type: 'bus', name: '巴士', cat: '街道', icon: 'bus' },
      { type: 'bike', name: '单车', cat: '街道', icon: 'bike' },
      { type: 'lamp', name: '路灯', cat: '装饰', icon: 'lamp' },
      { type: 'bench', name: '长椅', cat: '装饰', icon: 'bench' },
      { type: 'stall', name: '小摊', cat: '装饰', icon: 'stall' },
      { type: 'lantern', name: '灯笼', cat: '装饰', icon: 'lantern' },
      { type: 'flag', name: '旗幡', cat: '装饰', icon: 'flag' },
      { type: 'sign', name: '路牌', cat: '装饰', icon: 'sign' },
      { type: 'fountain', name: '喷泉', cat: '装饰', icon: 'fountain' },
      { type: 'mailbox', name: '邮筒', cat: '装饰', icon: 'mail' },
      { type: 'photoFrame', name: '记忆相框', cat: '装饰', icon: 'photo' },
    ];

    const TYPE_BY_ID = Object.fromEntries(ELEMENT_CATALOG.map((t) => [t.type, t]));
    const ELEMENT_CATEGORIES = ['建筑', '自然', '人物', '动物', '街道', '装饰'];

    const DEFAULT_TRIP_SEEDS = [
      { cityId: 'hangzhou', date: '2019-04-06', title: '西湖听雨', weather: 'mist', hour: 9.2, mood: '平静', seed: 31,
        notes: '清早从断桥走到白堤，雨丝把湖面缝成一张很细的网。船工说，西湖最好的时候不是晴天，是雨刚停、山色还没干的那一会儿。' },
      { cityId: 'shanghai', date: '2021-10-02', title: '外滩夜色', weather: 'clear', hour: 20.0, mood: '好奇', seed: 72,
        notes: '江对岸的灯一盏盏亮起来，像有人在黑丝绒上撒了一把碎金。轮渡靠岸时，整座城市的倒影被水波揉皱，又慢慢铺平。' },
      { cityId: 'chengdu', date: '2023-06-18', title: '巷陌烟火', weather: 'cloudy', hour: 18.5, mood: '雀跃', seed: 108,
        notes: '在宽窄巷子拐进一条没有名字的小路，竹椅、盖碗茶、刚出锅的糖油果子。老板说，成都的慢不是停下来，是把每一件事都做得有滋有味。' },
      { cityId: 'dali', date: '2024-11-09', title: '苍山洱海', weather: 'clear', hour: 17.5, mood: '温柔', seed: 204,
        notes: '下午的风从苍山下来，掠过洱海，把云吹成一条长长的白线。坐在才村码头看太阳落下去，忽然觉得“远方”不是一个地点，而是一种愿意慢下来的心情。' },
      { cityId: 'harbin', date: '2026-02-14', title: '雪国列车', weather: 'snow', hour: 19.4, mood: '被风吹过', seed: 311,
        notes: '零下二十度，呼出的白气比话还长。索菲亚教堂的洋葱顶落满雪，街边烤红薯的甜味一直跟到中央大街尽头。' },
      { cityId: 'qingdao', date: '2026-08-15', title: '海风与红瓦', weather: 'clear', hour: 17.0, mood: '雀跃', seed: 407,
        notes: '从信号山往下看，红瓦顶一层层铺到海边。傍晚在小青岛吹风，啤酒袋挂在栏杆上，浪把一天的暑气慢慢带走。' },
    ];

    const $ = {
      clamp(v, a, b) { return Math.max(a, Math.min(b, v)); },
      lerp(a, b, t) { return a + (b - a) * t; },
      invLerp(a, b, v) { return a === b ? 0 : (v - a) / (b - a); },
      uid(prefix) {
        return (prefix || 'id') + '-' + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
      },
      hash(str) {
        let h = 2166136261;
        for (let i = 0; i < str.length; i += 1) {
          h ^= str.charCodeAt(i);
          h = Math.imul(h, 16777619);
        }
        return h >>> 0;
      },
      rng(seed) {
        let a = seed >>> 0;
        return function () {
          a |= 0;
          a = (a + 0x6D2B79F5) | 0;
          let t = Math.imul(a ^ (a >>> 15), 1 | a);
          t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
          return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
      },
      pad(n) { return String(n).padStart(2, '0'); },
      dateLabel(iso) {
        if (!iso) return '未定';
        const d = new Date(iso + 'T12:00:00');
        if (Number.isNaN(d.getTime())) return iso;
        return d.getFullYear() + '.' + $.pad(d.getMonth() + 1) + '.' + $.pad(d.getDate());
      },
      shortDate(iso) {
        if (!iso) return '';
        const d = new Date(iso + 'T12:00:00');
        if (Number.isNaN(d.getTime())) return iso;
        return $.pad(d.getMonth() + 1) + ' / ' + $.pad(d.getDate());
      },
      year(iso) {
        const d = new Date(iso + 'T12:00:00');
        return Number.isNaN(d.getTime()) ? '' : String(d.getFullYear());
      },
      hourLabel(hour) {
        const hh = Math.floor(((hour % 24) + 24) % 24);
        const mm = Math.round((hour - Math.floor(hour)) * 60) % 60;
        return $.pad(hh) + ':' + $.pad(mm);
      },
      daysBetween(a, b) {
        const d1 = new Date(a + 'T12:00:00');
        const d2 = new Date(b + 'T12:00:00');
        return Math.max(1, Math.round((d2 - d1) / 86400000) + 1);
      },
      today() {
        const d = new Date();
        return d.getFullYear() + '-' + $.pad(d.getMonth() + 1) + '-' + $.pad(d.getDate());
      },
      esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
      },
      hexToRgb(hex) {
        let s = String(hex || '#888888').replace('#', '');
        if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
        const n = parseInt(s, 16);
        if (!Number.isFinite(n)) return { r: 136, g: 136, b: 136 };
        return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
      },
      rgbToHex(r, g, b) {
        const c = (v) => $.clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0');
        return '#' + c(r) + c(g) + c(b);
      },
      mix(hexA, hexB, t) {
        const a = $.hexToRgb(hexA);
        const b = $.hexToRgb(hexB);
        return $.rgbToHex($.lerp(a.r, b.r, t), $.lerp(a.g, b.g, t), $.lerp(a.b, b.b, t));
      },
      shade(hex, amount) {
        const c = $.hexToRgb(hex);
        if (amount >= 0) return $.rgbToHex($.lerp(c.r, 255, amount), $.lerp(c.g, 255, amount), $.lerp(c.b, 255, amount));
        return $.rgbToHex(c.r * (1 + amount), c.g * (1 + amount), c.b * (1 + amount));
      },
      mixRgb(hex, tint, t) {
        const c = $.hexToRgb(hex);
        return $.rgbToHex($.lerp(c.r, tint.r, t), $.lerp(c.g, tint.g, t), $.lerp(c.b, tint.b, t));
      },
      rgba(hex, a) {
        const c = $.hexToRgb(hex);
        return 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + a + ')';
      },
      kelvinRgb(kelvin) {
        const temp = $.clamp(kelvin, 1000, 12000) / 100;
        let r; let g; let b;
        if (temp <= 66) {
          r = 255;
          g = 99.4708025861 * Math.log(temp) - 161.1195681661;
          b = temp <= 19 ? 0 : 138.5177312231 * Math.log(temp - 10) - 305.0447927307;
        } else {
          r = 329.698727446 * Math.pow(temp - 60, -0.1332047592);
          g = 288.1221695283 * Math.pow(temp - 60, -0.0755148492);
          b = 255;
        }
        return { r: $.clamp(r, 0, 255), g: $.clamp(g, 0, 255), b: $.clamp(b, 0, 255) };
      },
      slug(s) {
        return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'memory';
      },
    };

    const CSS = String.raw`
__CSS__
`;

    function createElement(type, x, z, extra) {
      const base = TYPE_BY_ID[type] || { type, name: '场景元素' };
      return Object.assign({
        id: $.uid('el'),
        type,
        name: base.name,
        x: x == null ? 0 : x,
        z: z == null ? 0 : z,
        scale: 1,
        rotation: 0,
        color: '',
        material: 'tile',
        photoId: null,
        variant: 0,
      }, extra || {});
    }

    function postcardSvg(city, title) {
      const p = city.palette;
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200">
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.haze}"/><stop offset="1" stop-color="${p.water}"/></linearGradient></defs>
        <rect width="320" height="200" fill="url(#s)"/>
        <circle cx="${210 + (city.lon % 9) * 4}" cy="55" r="22" fill="#fff4d8" opacity=".85"/>
        <path d="M0 135 L45 92 L78 124 L112 78 L150 130 L180 98 L218 124 L260 82 L320 132 L320 200 L0 200Z" fill="${p.nature}" opacity=".75"/>
        <path d="M0 152 L55 118 L95 142 L140 112 L193 148 L242 120 L290 146 L320 132 L320 200 L0 200Z" fill="${p.roof}" opacity=".68"/>
        <g opacity=".92">
          <rect x="40" y="146" width="36" height="34" fill="${p.wall}"/>
          <path d="M34 148 L58 128 L82 148Z" fill="${p.roof}"/>
          <rect x="88" y="152" width="24" height="28" fill="${p.wall}"/>
          <path d="M83 154 L100 138 L117 154Z" fill="${p.accent}"/>
          <rect x="224" y="144" width="30" height="36" fill="${p.wall}"/>
          <path d="M218 146 L239 124 L260 146Z" fill="${p.roof}"/>
        </g>
        <rect x="0" y="174" width="320" height="26" fill="${p.ground}" opacity=".82"/>
        <text x="18" y="34" font-family="Georgia, serif" font-size="20" fill="#fff" opacity=".92">${$.esc(title)}</text>
        <text x="18" y="52" font-family="monospace" font-size="9" letter-spacing="3" fill="#fff" opacity=".62">${$.esc(city.en)} · MEMOSPHERE</text>
      </svg>`;
      return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    }

    function createTrip(cityId, date, title, opts) {
      const city = CITY_BY_ID[cityId] || CITIES[0];
      const o = opts || {};
      const seed = o.seed == null ? $.hash(cityId + date + title) % 9999 : o.seed;
      const elements = buildScene(city, seed, o.variant || 0);
      const photos = o.withPostcard === false ? [] : [{
        id: $.uid('photo'),
        dataUrl: postcardSvg(city, title),
        caption: city.name + ' · ' + title,
        createdAt: date,
        kind: 'postcard',
      }];
      const scene = ensureScenePhotos({ elements, photos });
      return {
        id: o.id || $.uid('trip'),
        cityId: city.id,
        title: title || city.name + '的旅行',
        date: date || $.today(),
        endDate: o.endDate || date || $.today(),
        hour: o.hour == null ? city.bestHour : o.hour,
        weather: o.weather || city.bestWeather,
        temperature: o.temperature || 4300,
        mood: o.mood || '平静',
        notes: o.notes || '',
        coverPhotoId: photos[0] ? photos[0].id : null,
        photos,
        elements: scene.elements,
        seed,
        ground: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    }

    function createDefaultState() {
      const trips = DEFAULT_TRIP_SEEDS.map((s, i) => createTrip(s.cityId, s.date, s.title, {
        seed: s.seed, hour: s.hour, weather: s.weather, mood: s.mood, notes: s.notes,
        id: 'trip-seed-' + i,
      }));
      const dali = trips.find((t) => t.cityId === 'dali') || trips[0];
      const daliPhoto = dali.photos[0];
      if (daliPhoto) {
        dali.photos.push({
          id: $.uid('photo'),
          dataUrl: postcardSvg(CITY_BY_ID.dali, '洱海边的下午'),
          caption: '才村码头 · 风把云吹成一条线',
          createdAt: dali.date,
          kind: 'postcard',
        });
      }
      return {
        version: 1,
        activeTripId: dali.id,
        theme: 'snow',
        settings: {
          quality: 'high',
          autoRotate: false,
          grid: false,
          shadows: true,
          fog: true,
          reduceMotion: false,
        },
        feedbacks: [],
        trips,
        updatedAt: new Date().toISOString(),
      };
    }

    function normalizeState(raw) {
      if (!raw || !Array.isArray(raw.trips) || !raw.trips.length) return createDefaultState();
      const state = raw;
      state.trips = state.trips.filter((t) => t && t.id && CITY_BY_ID[t.cityId]).map((t) => {
        if (!Array.isArray(t.elements)) t.elements = buildScene(CITY_BY_ID[t.cityId], t.seed || 1, 0);
        if (!Array.isArray(t.photos)) t.photos = [];
        if (!Array.isArray(t.feedbacks)) t.feedbacks = [];
        if (!t.title) t.title = CITY_BY_ID[t.cityId].name + '的旅行';
        if (!t.date) t.date = $.today();
        t.hour = typeof t.hour === 'number' ? $.clamp(t.hour, 0, 23.99) : CITY_BY_ID[t.cityId].bestHour;
        t.weather = WEATHERS.some((w) => w.id === t.weather) ? t.weather : CITY_BY_ID[t.cityId].bestWeather;
        if (!t.settings || typeof t.settings !== 'object') t.settings = {};
        return t;
      });
      if (!state.trips.length) return createDefaultState();
      state.trips.forEach(function (t) { ensureScenePhotos(t); });
      if (!state.trips.some((t) => t.id === state.activeTripId)) state.activeTripId = state.trips[0].id;
      state.theme = THEMES.some((th) => th.id === state.theme) ? state.theme : 'snow';
      state.settings = Object.assign({ quality: 'high', autoRotate: false, grid: false, shadows: true, fog: true, reduceMotion: false }, state.settings || {});
      if (!QUALITY[state.settings.quality]) state.settings.quality = 'high';
      if (!state.feedbacks) state.feedbacks = [];
      return state;
    }

    function loadState() {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return createDefaultState();
        return normalizeState(JSON.parse(raw));
      } catch (err) {
        console.error('[MemoSphere] failed to load saved journey', err);
        return createDefaultState();
      }
    }

    function persistState(state) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        return { ok: true };
      } catch (err) {
        console.error('[MemoSphere] failed to save journey', err);
        return { ok: false, message: '浏览器存储空间不足，照片可能太大。可先导出旅程备份。' };
      }
    }

    function downloadFile(name, content, mime) {
      const blob = content instanceof Blob ? content : new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    }

    function resizeImage(file, maxEdge) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('照片读取失败'));
        reader.onload = () => {
          const img = new Image();
          img.onerror = () => reject(new Error('照片格式无法识别'));
          img.onload = () => {
            const edge = maxEdge || 900;
            const ratio = Math.min(1, edge / Math.max(img.width, img.height));
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(img.width * ratio));
            canvas.height = Math.max(1, Math.round(img.height * ratio));
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL('image/jpeg', 0.82));
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
    }
