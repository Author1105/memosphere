window.__ModuleLoader__.load({
  id: '@local/memosphere',
  factory(require) {
    const React = require('react');
    const {
      useState, useEffect, useMemo, useRef, useCallback, useLayoutEffect,
    } = React;
    const h = React.createElement;

    // ---------------------------------------------------------------------
    // MemoSphere · a four-dimensional travel atelier
    // Self-contained WebGL-free 3D diorama renderer + editorial travel UI.
    // ---------------------------------------------------------------------

    const STORAGE_KEY = 'memosphere:state:v1';
    const APP_VERSION = '1.0.0';
    const CHINA_PATH = 'M483.1,137.8 486.8,135.2 488.0,135.3 487.7,134.7 493.9,132.3 494.1,131.3 497.2,130.7 497.9,129.1 501.8,126.3 502.0,123.9 503.2,122.5 504.2,123.0 505.4,121.9 508.3,125.1 515.2,125.6 516.3,126.4 518.1,124.2 515.5,120.0 524.0,119.7 526.4,117.9 527.6,115.5 529.4,116.4 529.8,115.5 530.9,115.7 532.7,110.0 536.2,111.1 536.0,112.9 537.6,114.5 538.4,113.8 539.5,115.7 538.8,114.9 539.1,113.3 537.3,112.7 544.1,110.6 543.7,109.8 545.7,106.1 545.7,105.0 544.6,104.7 545.7,99.5 543.8,92.9 542.5,91.5 547.4,90.2 551.0,86.6 560.8,89.8 562.5,88.7 562.5,85.7 565.5,83.7 565.5,81.7 567.4,80.6 567.7,78.4 569.6,77.5 569.2,76.6 569.9,76.0 569.0,75.2 570.5,73.6 571.0,70.2 572.4,68.9 572.0,66.7 575.6,65.2 577.6,62.8 575.5,60.2 576.6,57.4 580.5,55.6 572.3,56.2 566.2,58.8 562.4,58.7 559.5,60.6 558.1,60.6 557.1,62.8 542.6,62.9 541.8,60.7 539.7,58.9 541.4,57.0 540.7,54.9 539.3,55.0 538.6,53.9 539.9,51.2 535.8,51.3 531.1,47.1 529.6,47.0 529.2,45.8 525.2,46.4 524.5,45.4 522.2,45.2 522.7,44.4 522.0,44.0 513.5,44.1 510.9,41.7 510.6,39.4 511.6,37.6 509.1,36.6 508.7,32.4 505.3,29.4 505.9,26.8 504.3,27.2 505.2,25.9 504.1,25.7 504.5,24.6 503.0,24.0 503.6,22.9 501.1,20.5 501.9,18.6 499.6,17.9 500.8,17.0 496.5,13.7 497.9,12.3 496.5,12.4 495.2,11.0 493.8,11.4 494.4,10.1 493.2,9.2 488.9,8.0 486.4,9.0 477.2,5.1 471.7,4.4 449.7,7.1 441.9,12.3 442.3,14.1 445.9,13.5 448.4,14.6 447.4,16.8 448.8,18.4 447.6,20.7 442.4,23.2 441.1,26.4 439.4,27.9 439.4,29.1 433.6,36.1 435.7,36.4 435.6,38.3 433.2,40.1 428.5,40.7 421.4,44.8 411.4,41.5 403.0,54.9 403.2,57.4 400.5,58.4 400.9,60.8 404.2,63.2 407.2,61.2 412.1,61.0 417.5,63.6 421.5,59.8 428.4,60.1 430.3,62.3 433.6,63.4 433.8,64.6 439.0,68.0 440.9,71.0 440.8,73.3 435.8,74.0 431.6,72.2 430.5,73.1 426.1,72.6 420.9,74.8 417.9,74.2 417.4,76.4 412.5,76.2 410.2,77.1 407.3,80.3 407.4,82.2 406.4,83.1 399.0,86.1 391.5,86.1 387.5,90.4 383.0,92.5 375.8,91.6 372.0,89.3 367.1,89.5 364.5,92.2 362.6,96.4 366.8,100.6 367.6,103.1 359.0,106.7 353.6,112.2 345.4,115.3 339.0,116.0 326.3,115.4 310.4,120.5 303.7,124.2 299.2,123.4 299.3,121.2 293.2,122.0 289.1,121.2 282.6,118.5 276.6,117.7 274.2,115.0 265.5,113.3 253.1,114.3 231.6,112.0 224.4,112.7 224.1,111.0 219.7,107.2 216.4,99.9 214.6,99.7 215.4,97.0 211.6,97.5 209.0,96.6 197.9,90.3 186.2,89.8 173.7,88.1 171.8,84.2 172.2,82.7 175.1,79.8 173.9,76.9 175.5,74.4 175.3,72.8 173.9,70.4 170.8,67.9 169.1,63.6 166.8,62.8 166.2,61.2 163.4,61.6 161.6,59.6 157.1,60.1 155.8,58.8 153.1,58.2 152.0,56.0 147.0,54.2 148.0,52.8 144.8,51.2 146.4,50.2 145.6,48.3 142.0,49.2 139.0,48.4 137.0,48.7 135.5,50.1 136.3,51.7 134.1,54.6 126.9,55.8 125.0,58.1 124.5,59.5 126.0,67.1 124.6,69.4 122.1,69.3 119.2,71.4 117.3,69.9 109.8,70.3 101.5,67.8 96.2,80.2 95.2,80.6 94.5,83.8 97.0,85.7 97.2,88.0 91.3,87.7 90.0,86.2 81.9,88.7 74.6,89.5 72.6,90.9 73.6,92.1 75.2,91.6 77.3,93.7 77.2,98.7 80.5,105.1 79.9,106.7 81.0,108.2 77.1,109.7 79.1,111.1 76.0,111.7 75.1,113.7 76.3,117.4 75.2,118.0 74.9,119.7 72.9,119.6 71.5,121.1 67.4,121.9 61.2,125.3 56.7,126.2 56.4,127.7 53.7,128.5 53.2,129.8 44.9,129.7 43.8,130.5 41.8,135.4 39.9,136.6 39.4,135.6 34.1,137.2 34.3,135.3 33.1,133.4 29.8,135.5 26.2,134.8 25.7,135.6 26.8,136.6 24.8,136.5 21.7,139.1 18.6,139.1 17.0,141.7 18.0,144.0 17.2,145.2 13.8,146.2 16.9,149.9 15.6,151.4 16.6,153.9 18.5,154.8 19.8,153.2 22.3,153.5 26.3,155.2 25.8,158.3 27.7,162.3 26.6,163.3 28.9,166.4 26.8,167.7 23.1,167.6 23.0,169.3 26.2,169.4 26.6,170.6 27.9,169.8 31.4,170.5 31.8,172.8 33.4,172.3 35.6,173.3 37.4,177.7 36.3,179.3 37.7,179.8 38.3,181.8 41.9,180.8 42.3,182.3 43.9,183.5 47.8,184.8 56.5,185.1 55.3,186.3 55.4,187.7 57.1,190.3 57.8,193.8 64.8,196.7 63.6,198.6 61.3,199.1 62.4,202.7 61.5,203.5 65.8,208.2 67.2,214.0 64.1,216.7 62.4,215.2 62.0,213.0 58.8,214.7 59.9,217.0 59.5,218.7 62.2,220.5 61.2,221.8 63.0,223.9 62.0,224.7 62.1,226.4 65.3,230.1 67.5,230.3 68.1,229.3 69.9,230.7 70.6,230.2 72.8,231.7 74.0,234.0 79.4,235.4 83.1,237.5 84.0,239.8 85.2,239.9 85.3,238.5 86.4,238.0 86.6,235.8 93.0,236.5 93.6,239.3 97.2,240.4 99.6,243.1 103.7,244.3 106.7,248.3 109.6,246.8 111.5,247.1 112.3,247.6 112.6,251.1 114.2,251.5 114.8,252.6 118.3,254.3 120.8,253.2 121.4,253.8 120.6,256.6 125.1,257.5 126.2,256.3 128.8,260.9 130.0,260.8 129.6,259.1 130.6,258.3 130.9,260.3 132.6,261.0 134.0,259.0 135.2,259.0 140.1,261.9 144.7,262.0 145.6,260.7 148.2,261.4 148.6,260.4 153.1,258.9 154.2,259.3 155.4,261.5 154.4,265.3 156.3,267.9 158.1,266.3 157.3,265.3 158.6,262.0 163.7,257.6 171.0,259.8 172.1,259.2 175.0,261.4 177.6,259.4 179.1,260.0 180.4,261.1 179.8,261.8 180.7,262.3 180.2,264.6 184.1,265.3 184.6,266.1 185.2,267.3 184.2,268.9 185.0,271.5 190.0,270.5 194.2,271.2 198.4,270.6 200.9,269.5 201.0,268.3 205.0,264.2 210.6,262.6 214.2,260.6 215.3,258.6 218.4,257.2 223.3,257.7 223.5,258.6 224.7,258.4 230.9,262.6 232.3,261.1 233.6,261.2 233.8,259.9 232.8,259.3 233.2,257.6 234.8,256.7 235.2,254.6 236.3,254.8 237.4,256.7 238.4,256.4 240.5,258.6 242.1,264.8 243.2,264.5 243.3,263.3 245.7,264.5 246.4,273.8 245.4,277.6 245.8,278.7 244.5,278.8 245.7,281.4 244.1,281.6 242.1,284.6 240.8,283.8 240.5,286.2 238.7,287.9 237.7,287.3 236.6,289.2 237.3,291.5 235.0,292.6 234.9,295.6 236.2,295.5 236.1,297.0 237.1,297.4 234.9,300.7 236.0,301.6 240.0,299.1 247.3,298.5 245.4,300.4 245.4,302.0 246.4,302.2 247.3,303.8 246.6,304.6 247.6,305.7 247.4,307.9 249.4,309.1 253.3,309.3 253.6,310.7 252.5,310.7 252.7,311.6 251.3,312.6 251.9,315.1 250.7,316.1 249.8,318.4 250.4,318.9 257.3,319.5 257.5,323.0 258.8,323.0 258.8,325.0 259.8,325.3 261.6,324.7 262.9,325.5 267.9,322.3 268.8,327.7 271.7,327.5 273.8,328.5 274.5,327.5 273.5,326.6 273.7,324.2 274.4,323.8 271.8,317.6 273.0,315.2 273.9,314.9 275.1,316.2 278.5,315.8 280.7,312.3 285.5,315.6 288.2,311.9 290.1,314.1 291.1,312.1 294.1,315.0 295.5,311.9 296.8,311.6 297.9,313.1 299.9,311.5 301.2,311.7 302.3,310.3 301.8,308.9 305.8,307.4 306.6,306.1 308.9,309.3 310.3,309.4 311.7,310.8 314.2,310.1 316.2,311.4 317.6,310.5 320.5,312.0 318.0,315.4 319.1,317.4 319.2,320.4 322.0,320.5 322.2,321.8 324.9,322.7 325.3,324.0 329.9,323.5 332.2,324.9 333.4,324.0 333.3,325.1 337.0,323.2 341.7,324.3 340.8,325.4 341.7,326.1 345.4,325.3 346.0,324.4 348.6,325.6 347.4,326.5 346.4,330.7 348.9,337.9 352.8,337.4 354.6,335.8 353.2,331.8 351.3,331.1 351.5,329.5 356.9,326.3 367.7,324.0 367.6,322.9 369.3,322.1 371.3,322.9 372.1,322.0 374.0,322.4 375.3,320.8 376.6,321.6 378.0,318.7 379.7,321.3 382.4,319.2 382.2,317.9 383.4,315.8 382.5,315.9 384.0,314.7 383.4,312.7 385.4,315.6 389.9,314.0 391.1,315.6 392.2,314.9 391.1,313.4 392.9,312.1 393.3,314.2 394.5,314.6 397.4,311.8 400.9,313.5 401.2,312.5 400.6,312.4 401.6,311.3 403.2,312.7 407.6,310.5 409.4,310.7 410.0,308.7 412.2,308.0 413.0,305.0 418.3,304.2 420.2,301.2 422.4,299.9 424.7,297.3 423.7,295.8 424.3,294.3 425.4,294.9 427.9,293.9 428.9,294.8 430.4,292.2 429.2,291.6 432.3,291.2 431.7,290.7 432.5,290.6 432.6,289.6 431.4,289.1 432.3,288.3 431.6,287.4 433.1,287.9 432.7,288.6 433.6,288.9 433.5,289.9 433.6,287.8 434.9,288.4 435.9,287.5 433.7,286.1 434.4,285.3 435.7,285.9 435.7,284.8 436.6,285.1 436.4,285.9 437.4,286.3 437.7,285.5 437.9,286.7 438.6,285.3 439.5,286.0 440.4,285.4 439.6,283.3 438.6,285.2 436.8,283.7 437.9,283.1 439.1,279.9 438.0,278.3 441.2,276.5 439.7,274.2 437.7,273.8 438.5,272.7 440.4,273.6 441.1,272.2 442.2,272.3 440.0,274.8 442.9,273.6 442.1,271.4 443.7,270.9 444.2,269.1 446.6,268.4 448.1,263.2 450.3,261.0 452.6,261.8 450.7,260.5 451.3,259.0 453.2,259.7 455.3,257.0 456.6,257.5 457.2,255.9 455.8,253.4 457.9,251.4 456.4,248.3 459.7,249.5 459.9,248.9 460.0,244.2 458.5,243.5 461.3,241.0 457.4,240.1 451.3,234.4 457.1,231.8 459.1,231.9 461.2,234.0 459.9,233.0 459.5,229.3 454.0,224.9 454.8,224.1 458.3,225.6 459.8,225.4 458.7,220.4 455.0,218.2 454.4,215.4 450.4,213.9 450.6,211.4 449.3,207.3 444.5,196.9 438.3,194.3 436.7,193.3 437.2,192.7 435.9,192.5 436.4,192.1 434.6,192.0 434.3,190.2 436.3,188.8 436.2,187.7 437.4,187.0 438.5,184.1 440.9,183.6 440.9,182.4 441.7,182.9 442.2,181.3 444.4,180.3 442.7,179.0 443.3,178.0 444.9,178.0 444.2,179.5 448.2,178.7 448.0,176.1 449.2,175.3 449.6,176.3 450.5,175.3 450.6,174.5 449.4,173.8 451.1,174.3 456.0,171.7 455.3,172.1 456.8,172.8 456.6,172.0 460.1,170.4 461.6,171.6 464.9,171.0 465.4,169.6 464.3,169.6 464.5,168.7 465.7,168.1 465.3,167.0 466.6,166.1 461.5,165.6 461.4,164.4 456.1,165.6 454.4,163.7 452.8,164.2 452.1,162.8 448.3,161.7 443.7,163.1 443.9,164.4 440.2,166.2 440.6,167.4 439.2,168.7 435.4,168.8 434.3,167.2 433.2,167.6 432.4,166.8 432.3,163.8 434.9,162.6 433.6,161.9 432.2,159.1 429.7,158.5 428.3,159.4 423.4,158.0 422.3,157.2 422.8,156.2 421.2,156.3 419.9,154.7 420.8,153.0 419.9,151.7 421.8,151.4 421.7,149.4 423.5,147.8 427.7,150.9 428.8,150.3 428.5,148.7 431.7,148.8 435.3,145.9 434.9,145.0 435.8,142.7 437.4,141.1 446.1,138.0 447.3,135.4 449.2,133.3 451.1,132.9 450.5,131.9 452.0,131.3 455.9,131.8 458.3,131.1 459.6,133.2 461.4,133.3 462.4,135.2 459.5,137.6 460.0,138.7 458.0,140.6 455.1,142.0 454.9,143.8 452.9,144.5 453.3,146.3 455.5,147.1 457.5,146.4 456.2,147.4 456.6,149.2 456.2,148.5 455.5,149.7 454.2,149.4 451.6,150.8 452.1,152.8 457.3,151.3 456.5,150.5 457.0,149.9 459.3,150.3 458.6,149.6 460.6,149.4 461.5,148.4 461.1,147.9 463.4,146.1 471.7,142.5 476.7,141.7 479.3,141.8 479.8,142.5ZM350.6,339.7 346.5,339.9 345.0,341.3 343.2,340.8 341.8,343.0 337.1,346.5 337.1,355.1 345.8,358.6 347.3,358.1 347.6,356.6 350.3,356.2 351.9,353.9 354.2,353.5 355.8,347.1 359.4,343.9 359.2,342.4 358.5,339.8 355.9,338.4ZM445.7,315.6 447.5,317.6 448.1,320.7 449.5,321.2 451.1,313.5 452.7,312.3 454.8,308.6 456.7,299.0 458.9,294.7 458.6,291.6 460.1,290.0 456.5,287.1 451.0,289.6 442.5,303.0 441.8,309.3 442.8,310.0 444.1,314.4Z';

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
.ms-app {
  --ms-bg: #eef3f8;
  --ms-bg-2: #e2ebf3;
  --ms-panel: rgba(255, 255, 255, 0.78);
  --ms-panel-strong: rgba(255, 255, 255, 0.94);
  --ms-panel-solid: #ffffff;
  --ms-ink: #172435;
  --ms-muted: #6c7d90;
  --ms-faint: #9aa8b7;
  --ms-line: rgba(31, 57, 83, 0.12);
  --ms-line-strong: rgba(31, 57, 83, 0.22);
  --ms-accent: #4b87ad;
  --ms-accent-2: #c79a59;
  --ms-accent-soft: rgba(75, 135, 173, 0.11);
  --ms-accent-ink: #1e5d80;
  --ms-glow: rgba(96, 161, 197, 0.3);
  --ms-danger: #b04a42;
  --ms-shadow: 0 22px 60px -28px rgba(26, 48, 70, 0.38);
  --ms-stage: #101820;
  --ms-radius: 14px;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
  color: var(--ms-ink);
  background: var(--ms-bg);
  font-family: "Microsoft YaHei", "PingFang SC", "Segoe UI", system-ui, -apple-system, sans-serif;
  font-size: 13px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

.ms-app[data-theme="snow"] {
  background:
    radial-gradient(1100px 620px at 78% -8%, rgba(160, 203, 228, 0.31), transparent 62%),
    radial-gradient(800px 460px at 4% 105%, rgba(191, 212, 226, 0.42), transparent 68%),
    linear-gradient(145deg, #f7fafc 0%, #edf3f8 52%, #e6eef5 100%);
}

.ms-app[data-theme="lake"] {
  --ms-bg: #072832;
  --ms-bg-2: #0a3441;
  --ms-panel: rgba(8, 39, 50, 0.72);
  --ms-panel-strong: rgba(11, 48, 59, 0.9);
  --ms-panel-solid: #0c3643;
  --ms-ink: #e8f6f7;
  --ms-muted: #93b8be;
  --ms-faint: #6f9aa2;
  --ms-line: rgba(164, 226, 230, 0.16);
  --ms-line-strong: rgba(164, 226, 230, 0.28);
  --ms-accent: #59d2cd;
  --ms-accent-2: #e3c27e;
  --ms-accent-soft: rgba(77, 205, 200, 0.13);
  --ms-accent-ink: #8ae7e1;
  --ms-glow: rgba(66, 211, 205, 0.28);
  --ms-danger: #ec8a7d;
  --ms-shadow: 0 26px 70px -30px rgba(0, 0, 0, 0.7);
  background:
    radial-gradient(1000px 600px at 80% -10%, rgba(46, 142, 151, 0.38), transparent 62%),
    radial-gradient(780px 540px at -5% 100%, rgba(20, 91, 102, 0.6), transparent 68%),
    linear-gradient(150deg, #082b36 0%, #093642 52%, #061f29 100%);
}

.ms-app[data-theme="night"] {
  --ms-bg: #060a17;
  --ms-bg-2: #0b1026;
  --ms-panel: rgba(13, 18, 40, 0.74);
  --ms-panel-strong: rgba(18, 24, 51, 0.92);
  --ms-panel-solid: #111635;
  --ms-ink: #ebedff;
  --ms-muted: #9ba2ca;
  --ms-faint: #7179a6;
  --ms-line: rgba(161, 170, 230, 0.17);
  --ms-line-strong: rgba(161, 170, 230, 0.3);
  --ms-accent: #a78bfa;
  --ms-accent-2: #efc77d;
  --ms-accent-soft: rgba(151, 122, 245, 0.15);
  --ms-accent-ink: #c5b4ff;
  --ms-glow: rgba(166, 137, 250, 0.32);
  --ms-danger: #ef8e91;
  --ms-shadow: 0 28px 80px -32px rgba(0, 0, 0, 0.82);
  background:
    radial-gradient(1000px 620px at 82% -8%, rgba(103, 83, 188, 0.35), transparent 60%),
    radial-gradient(760px 520px at 4% 104%, rgba(54, 59, 126, 0.38), transparent 65%),
    linear-gradient(152deg, #070b1a 0%, #0c1129 54%, #050813 100%);
}

.ms-app[data-theme="night"]::before,
.ms-app[data-theme="lake"]::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.55;
  background-image:
    radial-gradient(1px 1px at 18% 16%, rgba(255, 255, 255, 0.86), transparent 60%),
    radial-gradient(1px 1px at 72% 9%, rgba(255, 255, 255, 0.6), transparent 60%),
    radial-gradient(1.4px 1.4px at 42% 28%, rgba(255, 255, 255, 0.7), transparent 60%),
    radial-gradient(1px 1px at 87% 34%, rgba(255, 255, 255, 0.46), transparent 60%),
    radial-gradient(1px 1px at 6% 44%, rgba(255, 255, 255, 0.5), transparent 60%);
  background-size: 100% 100%;
}

.ms-app *,
.ms-app *::before,
.ms-app *::after {
  box-sizing: border-box;
}

.ms-app button,
.ms-app input,
.ms-app textarea,
.ms-app select {
  font: inherit;
  color: inherit;
}

.ms-app button {
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  cursor: pointer;
}

.ms-app button:focus-visible,
.ms-app input:focus-visible,
.ms-app textarea:focus-visible,
.ms-app select:focus-visible,
.ms-app [tabindex]:focus-visible {
  outline: 2px solid var(--ms-accent);
  outline-offset: 2px;
}

.ms-app ::selection {
  background: var(--ms-accent);
  color: #ffffff;
}

.ms-app ::-webkit-scrollbar {
  width: 7px;
  height: 7px;
}
.ms-app ::-webkit-scrollbar-track { background: transparent; }
.ms-app ::-webkit-scrollbar-thumb {
  background: var(--ms-line-strong);
  border-radius: 20px;
}
.ms-app ::-webkit-scrollbar-thumb:hover { background: var(--ms-muted); }

/* ------------------------------------------------------------------ */
/* Top bar                                                             */
/* ------------------------------------------------------------------ */

.ms-top {
  position: relative;
  z-index: 30;
  flex: 0 0 auto;
  min-height: 58px;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 9px 18px;
  border-bottom: 1px solid var(--ms-line);
  background: var(--ms-panel);
  backdrop-filter: blur(22px) saturate(130%);
  -webkit-backdrop-filter: blur(22px) saturate(130%);
}

.ms-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 214px;
}

.ms-brand-mark {
  width: 35px;
  height: 35px;
  border-radius: 11px;
  display: grid;
  place-items: center;
  background: linear-gradient(145deg, rgba(84, 151, 182, 0.18), rgba(84, 151, 182, 0.02));
  border: 1px solid var(--ms-line);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28);
  overflow: hidden;
}

.ms-brand-copy { display: flex; flex-direction: column; line-height: 1.16; }
.ms-brand-name {
  font-family: "Noto Serif SC", "Songti SC", "SimSun", Georgia, serif;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0.3px;
}
.ms-brand-sub {
  font-size: 9px;
  letter-spacing: 2.2px;
  color: var(--ms-muted);
  text-transform: uppercase;
  margin-top: 2px;
}

.ms-top-context {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--ms-muted);
  font-size: 11px;
}
.ms-top-context .ms-dot { width: 4px; height: 4px; border-radius: 50%; background: var(--ms-accent); }
.ms-top-context strong {
  color: var(--ms-ink);
  font-weight: 600;
  font-size: 12px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ms-top-actions { display: flex; align-items: center; gap: 8px; flex: 0 0 auto; }

.ms-theme-switch {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border: 1px solid var(--ms-line);
  border-radius: 999px;
  background: var(--ms-accent-soft);
}
.ms-theme-dot {
  width: 25px;
  height: 25px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: var(--ms-muted);
  transition: transform 0.18s ease, background 0.18s ease, color 0.18s ease;
}
.ms-theme-dot span {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 1px solid rgba(20, 30, 40, 0.16);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.55);
}
.ms-theme-dot[data-theme-id="snow"] span { background: linear-gradient(145deg, #ffffff, #c9dcea); }
.ms-theme-dot[data-theme-id="lake"] span { background: linear-gradient(145deg, #67d8d2, #0d5b68); }
.ms-theme-dot[data-theme-id="night"] span { background: linear-gradient(145deg, #b49aff, #1a1c4c); }
.ms-theme-dot:hover { transform: translateY(-1px); }
.ms-theme-dot.is-active {
  background: var(--ms-panel-strong);
  color: var(--ms-accent);
  box-shadow: 0 1px 5px rgba(20, 30, 40, 0.15);
}

.ms-icon-btn,
.ms-ghost-btn,
.ms-primary-btn,
.ms-soft-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border-radius: 9px;
  transition: background 0.16s ease, border-color 0.16s ease, transform 0.16s ease, color 0.16s ease;
  white-space: nowrap;
}

.ms-icon-btn {
  width: 32px;
  height: 32px;
  border: 1px solid var(--ms-line);
  color: var(--ms-muted);
  background: transparent;
}
.ms-icon-btn:hover { color: var(--ms-ink); background: var(--ms-accent-soft); border-color: var(--ms-line-strong); }

.ms-ghost-btn {
  height: 32px;
  padding: 0 11px;
  border: 1px solid var(--ms-line);
  color: var(--ms-muted);
  font-size: 11.5px;
}
.ms-ghost-btn:hover { color: var(--ms-ink); border-color: var(--ms-line-strong); background: var(--ms-accent-soft); }
.ms-ghost-btn.is-active {
  color: var(--ms-accent-ink);
  border-color: var(--ms-accent);
  background: var(--ms-accent-soft);
}

.ms-primary-btn {
  height: 33px;
  padding: 0 14px;
  background: var(--ms-accent);
  color: #ffffff;
  font-weight: 600;
  font-size: 12px;
  box-shadow: 0 8px 18px -10px var(--ms-glow);
}
.ms-primary-btn:hover { filter: brightness(1.06); transform: translateY(-1px); }
.ms-primary-btn:active { transform: translateY(0); }
.ms-app[data-theme="snow"] .ms-primary-btn { color: #ffffff; }

.ms-soft-btn {
  height: 29px;
  padding: 0 10px;
  background: var(--ms-accent-soft);
  color: var(--ms-accent-ink);
  font-size: 11px;
}
.ms-soft-btn:hover { background: var(--ms-accent); color: #ffffff; }

.ms-left-toggle { display: none; }

/* ------------------------------------------------------------------ */
/* Three-column body                                                   */
/* ------------------------------------------------------------------ */

.ms-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 300px minmax(0, 1fr) 306px;
  position: relative;
  z-index: 1;
}

.ms-left,
.ms-right {
  min-width: 0;
  min-height: 0;
  background: var(--ms-panel);
  backdrop-filter: blur(24px) saturate(125%);
  -webkit-backdrop-filter: blur(24px) saturate(125%);
}

.ms-left {
  border-right: 1px solid var(--ms-line);
  display: flex;
  flex-direction: column;
}

.ms-right {
  border-left: 1px solid var(--ms-line);
  overflow-y: auto;
  padding: 16px 15px 22px;
}

.ms-tabs {
  flex: 0 0 auto;
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 2px;
  padding: 7px 8px 8px;
  border-bottom: 1px solid var(--ms-line);
}
.ms-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  padding: 7px 2px 6px;
  border-radius: 9px;
  color: var(--ms-muted);
  font-size: 9.5px;
  letter-spacing: 0.2px;
  transition: background 0.15s ease, color 0.15s ease;
}
.ms-tab svg { opacity: 0.82; }
.ms-tab:hover { color: var(--ms-ink); background: var(--ms-accent-soft); }
.ms-tab.is-active { color: var(--ms-accent-ink); background: var(--ms-accent-soft); }
.ms-tab.is-active svg { opacity: 1; }

.ms-left-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 14px 13px 22px;
}

.ms-section { margin-bottom: 18px; }
.ms-section:last-child { margin-bottom: 0; }
.ms-section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 9px;
}
.ms-section-title {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: var(--ms-muted);
  text-transform: uppercase;
}
.ms-section-hint { font-size: 10px; color: var(--ms-faint); }

.ms-catalog-group { margin-bottom: 12px; }
.ms-catalog-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 10px;
  color: var(--ms-muted);
  margin: 8px 0 6px;
}
.ms-catalog-label::after {
  content: "";
  flex: 1;
  height: 1px;
  background: var(--ms-line);
}
.ms-palette-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
}
.ms-palette-btn {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  padding: 7px 8px;
  border: 1px solid var(--ms-line);
  border-radius: 9px;
  background: var(--ms-panel-strong);
  text-align: left;
  transition: border-color 0.15s ease, transform 0.15s ease, background 0.15s ease;
}
.ms-palette-btn:hover {
  border-color: var(--ms-accent);
  background: var(--ms-accent-soft);
  transform: translateY(-1px);
}
.ms-palette-btn .ms-ico { color: var(--ms-accent); flex: 0 0 auto; }
.ms-palette-btn span {
  font-size: 11px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ms-layer-list { display: flex; flex-direction: column; gap: 2px; max-height: 330px; overflow-y: auto; padding-right: 2px; }
.ms-layer {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 6px 7px;
  border-radius: 8px;
  text-align: left;
  border: 1px solid transparent;
  transition: background 0.14s ease, border-color 0.14s ease;
}
.ms-layer:hover { background: var(--ms-accent-soft); }
.ms-layer.is-selected { background: var(--ms-accent-soft); border-color: var(--ms-line-strong); }
.ms-layer-ico {
  width: 24px;
  height: 24px;
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  border-radius: 7px;
  background: var(--ms-panel-solid);
  border: 1px solid var(--ms-line);
  color: var(--ms-accent);
}
.ms-layer-copy { flex: 1; min-width: 0; }
.ms-layer-name {
  font-size: 11.5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ms-layer-meta { font-size: 9.5px; color: var(--ms-faint); }
.ms-layer-del {
  width: 22px;
  height: 22px;
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  border-radius: 6px;
  color: var(--ms-faint);
  opacity: 0;
}
.ms-layer:hover .ms-layer-del { opacity: 1; }
.ms-layer-del:hover { color: var(--ms-danger); background: rgba(180, 70, 60, 0.1); }

.ms-inspector {
  border: 1px solid var(--ms-line);
  border-radius: 12px;
  background: var(--ms-panel-strong);
  padding: 11px;
  margin-top: 8px;
}
.ms-inspector-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 9px;
}
.ms-inspector-name {
  font-family: "Noto Serif SC", "Songti SC", Georgia, serif;
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ms-inspector-actions { display: flex; gap: 4px; }

.ms-field { margin-bottom: 9px; }
.ms-field:last-child { margin-bottom: 0; }
.ms-field label {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: 10px;
  color: var(--ms-muted);
  margin-bottom: 4px;
}
.ms-field label em { font-style: normal; color: var(--ms-faint); font-size: 9px; }
.ms-input,
.ms-textarea,
.ms-select {
  width: 100%;
  border: 1px solid var(--ms-line);
  border-radius: 8px;
  background: var(--ms-panel-solid);
  color: var(--ms-ink);
  padding: 7px 9px;
  font-size: 11.5px;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.ms-input:hover,
.ms-textarea:hover,
.ms-select:hover { border-color: var(--ms-line-strong); }
.ms-input:focus,
.ms-textarea:focus,
.ms-select:focus {
  outline: none;
  border-color: var(--ms-accent);
  box-shadow: 0 0 0 3px var(--ms-accent-soft);
}
.ms-textarea { min-height: 78px; resize: vertical; line-height: 1.65; }
.ms-row { display: flex; gap: 7px; align-items: center; }
.ms-row > * { min-width: 0; }
.ms-row .ms-input { flex: 1; }

.ms-range {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 4px;
  border-radius: 99px;
  background: linear-gradient(90deg, var(--ms-accent) var(--range-p, 50%), var(--ms-line) var(--range-p, 50%));
  outline: none;
  cursor: pointer;
  margin: 7px 0;
}
.ms-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--ms-panel-solid);
  border: 2px solid var(--ms-accent);
  box-shadow: 0 1px 5px rgba(10, 25, 40, 0.28);
}
.ms-range::-moz-range-thumb {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--ms-panel-solid);
  border: 2px solid var(--ms-accent);
}

.ms-swatch-row { display: flex; flex-wrap: wrap; gap: 5px; align-items: center; }
.ms-swatch {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 1px solid rgba(20, 30, 40, 0.16);
  transform: scale(0.94);
  transition: transform 0.14s ease, box-shadow 0.14s ease;
}
.ms-swatch:hover { transform: scale(1.08); }
.ms-swatch.is-active { transform: scale(1.08); box-shadow: 0 0 0 2px var(--ms-panel-solid), 0 0 0 3px var(--ms-accent); }
.ms-color-input {
  width: 24px;
  height: 24px;
  padding: 0;
  border: 1px solid var(--ms-line);
  border-radius: 6px;
  background: transparent;
  cursor: pointer;
}

.ms-chip-row { display: flex; flex-wrap: wrap; gap: 5px; }
.ms-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 26px;
  padding: 0 9px;
  border: 1px solid var(--ms-line);
  border-radius: 999px;
  color: var(--ms-muted);
  font-size: 10.5px;
  background: var(--ms-panel-solid);
  transition: all 0.15s ease;
}
.ms-chip:hover { border-color: var(--ms-line-strong); color: var(--ms-ink); }
.ms-chip.is-active {
  background: var(--ms-accent);
  border-color: var(--ms-accent);
  color: #ffffff;
}
.ms-app[data-theme="snow"] .ms-chip.is-active { color: #ffffff; }

.ms-segmented {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  padding: 3px;
  border: 1px solid var(--ms-line);
  border-radius: 9px;
  background: var(--ms-accent-soft);
  gap: 2px;
}
.ms-segmented button {
  padding: 6px 4px;
  border-radius: 7px;
  color: var(--ms-muted);
  font-size: 10.5px;
}
.ms-segmented button.is-active {
  color: var(--ms-ink);
  background: var(--ms-panel-solid);
  box-shadow: 0 1px 5px rgba(10, 20, 30, 0.12);
  font-weight: 600;
}

.ms-toggle-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 0;
  font-size: 11px;
  color: var(--ms-muted);
}
.ms-switch {
  width: 32px;
  height: 18px;
  border-radius: 99px;
  padding: 2px;
  background: var(--ms-line-strong);
  transition: background 0.18s ease;
  flex: 0 0 auto;
}
.ms-switch::after {
  content: "";
  display: block;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.28);
  transition: transform 0.18s ease;
}
.ms-switch[aria-checked="true"] { background: var(--ms-accent); }
.ms-switch[aria-checked="true"]::after { transform: translateX(14px); }

.ms-empty {
  padding: 20px 12px;
  text-align: center;
  color: var(--ms-faint);
  font-size: 11px;
  border: 1px dashed var(--ms-line);
  border-radius: 10px;
}

.ms-stat-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 7px;
}
.ms-stat {
  padding: 9px 8px;
  border: 1px solid var(--ms-line);
  border-radius: 10px;
  background: var(--ms-panel-strong);
  text-align: center;
}
.ms-stat strong {
  display: block;
  font-family: "Noto Serif SC", "Songti SC", Georgia, serif;
  font-size: 18px;
  line-height: 1.1;
  color: var(--ms-accent-ink);
}
.ms-stat span { font-size: 9.5px; color: var(--ms-faint); }

/* ------------------------------------------------------------------ */
/* Map                                                                 */
/* ------------------------------------------------------------------ */

.ms-map-wrap {
  border: 1px solid var(--ms-line);
  border-radius: 13px;
  background:
    radial-gradient(120% 100% at 30% 0%, var(--ms-accent-soft), transparent 62%),
    var(--ms-panel-strong);
  padding: 8px;
  overflow: hidden;
}
.ms-map-svg { display: block; width: 100%; height: auto; overflow: visible; }
.ms-map-outline {
  fill: var(--ms-accent-soft);
  stroke: var(--ms-accent);
  stroke-width: 1.1;
  stroke-linejoin: round;
  opacity: 0.9;
}
.ms-map-river {
  fill: none;
  stroke: var(--ms-accent);
  stroke-width: 0.8;
  stroke-dasharray: 3 4;
  opacity: 0.28;
}
.ms-map-dot { cursor: pointer; }
.ms-map-dot circle {
  fill: var(--ms-panel-solid);
  stroke: var(--ms-muted);
  stroke-width: 1;
  transition: all 0.16s ease;
}
.ms-map-dot:hover circle { fill: var(--ms-accent); stroke: var(--ms-accent); }
.ms-map-dot.is-active circle { fill: var(--ms-accent); stroke: var(--ms-accent-2); stroke-width: 2; }
.ms-map-dot text {
  font-size: 13px;
  fill: var(--ms-ink);
  pointer-events: none;
  font-family: "Microsoft YaHei", "PingFang SC", sans-serif;
  paint-order: stroke;
  stroke: var(--ms-panel-solid);
  stroke-width: 3px;
  stroke-linejoin: round;
}
.ms-map-dot.is-active text { fill: var(--ms-ink); font-weight: 700; }
.ms-map-pin {
  fill: var(--ms-accent-2);
  stroke: var(--ms-panel-solid);
  stroke-width: 1.4;
  filter: drop-shadow(0 2px 3px rgba(10, 20, 30, 0.35));
}
.ms-map-coord {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 4px 2px;
  font-size: 10px;
  color: var(--ms-faint);
  border-top: 1px dashed var(--ms-line);
  margin-top: 5px;
}
.ms-map-coord strong { color: var(--ms-ink); font-weight: 600; }

.ms-city-list { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 8px; }
.ms-city-pill {
  padding: 4px 8px;
  border: 1px solid var(--ms-line);
  border-radius: 99px;
  font-size: 10px;
  color: var(--ms-muted);
}
.ms-city-pill:hover { border-color: var(--ms-accent); color: var(--ms-accent-ink); }
.ms-city-pill.is-active { background: var(--ms-accent); border-color: var(--ms-accent); color: #ffffff; }

/* ------------------------------------------------------------------ */
/* Stage                                                               */
/* ------------------------------------------------------------------ */

.ms-stage {
  position: relative;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  background: var(--ms-stage);
  isolation: isolate;
}
.ms-stage canvas {
  display: block;
  width: 100%;
  height: 100%;
  touch-action: none;
  cursor: grab;
}
.ms-stage-shade {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 2;
  background:
    linear-gradient(180deg, rgba(6, 12, 18, 0.35) 0%, rgba(6, 12, 18, 0.08) 18%, transparent 32%, transparent 62%, rgba(5, 10, 15, 0.55) 88%, rgba(4, 8, 12, 0.78) 100%),
    linear-gradient(90deg, rgba(4, 9, 14, 0.22), transparent 18%, transparent 82%, rgba(4, 9, 14, 0.22));
}

.ms-stage-top {
  position: absolute;
  z-index: 5;
  top: 14px;
  left: 17px;
  right: 17px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  pointer-events: none;
}
.ms-stage-top > * { pointer-events: auto; }

.ms-scene-heading { min-width: 0; color: #f7f3e9; text-shadow: 0 2px 18px rgba(0, 0, 0, 0.55); }
.ms-scene-kicker {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 8.5px;
  letter-spacing: 3.1px;
  color: rgba(249, 238, 217, 0.72);
  text-transform: uppercase;
  margin-bottom: 4px;
}
.ms-scene-kicker::before {
  content: "";
  width: 18px;
  height: 1px;
  background: rgba(240, 204, 147, 0.7);
}
.ms-scene-title {
  margin: 0;
  font-family: "Noto Serif SC", "Songti SC", "SimSun", Georgia, serif;
  font-size: clamp(22px, 2.35vw, 34px);
  font-weight: 600;
  letter-spacing: 0.02em;
  line-height: 1.16;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ms-scene-sub {
  margin-top: 5px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
  font-size: 10.5px;
  color: rgba(247, 242, 230, 0.8);
}
.ms-scene-sub .ms-dot { width: 3px; height: 3px; border-radius: 50%; background: rgba(245, 220, 170, 0.8); }
.ms-scene-sub .ms-coord {
  font-family: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
  font-size: 9px;
  letter-spacing: 0.2px;
  color: rgba(247, 242, 230, 0.58);
}

.ms-stage-clock {
  min-width: 118px;
  padding: 9px 11px 10px;
  border: 1px solid rgba(255, 245, 225, 0.18);
  border-radius: 13px;
  background: rgba(12, 20, 27, 0.48);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  color: #f8f3e8;
  box-shadow: 0 14px 38px -22px rgba(0, 0, 0, 0.65);
}
.ms-clock-time {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 25px;
  line-height: 1;
  letter-spacing: 0.02em;
}
.ms-clock-label {
  margin-top: 4px;
  font-size: 8.5px;
  letter-spacing: 1.6px;
  color: rgba(248, 241, 224, 0.62);
  text-transform: uppercase;
}
.ms-clock-weather {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 7px;
  padding-top: 7px;
  border-top: 1px solid rgba(255, 245, 225, 0.14);
  font-size: 10.5px;
  color: rgba(248, 241, 224, 0.84);
}
.ms-clock-weather svg { color: #f0ca8d; }

.ms-stage-tools {
  position: absolute;
  z-index: 5;
  left: 17px;
  top: 104px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.ms-tool {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border: 1px solid rgba(255, 246, 228, 0.16);
  border-radius: 9px;
  background: rgba(11, 19, 26, 0.52);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  color: rgba(250, 244, 232, 0.78);
  transition: all 0.15s ease;
}
.ms-tool:hover {
  color: #fff7e8;
  border-color: rgba(255, 219, 154, 0.55);
  background: rgba(32, 44, 52, 0.72);
}
.ms-tool.is-active {
  color: #1d2a31;
  background: #f3d49a;
  border-color: #f3d49a;
}
.ms-tool-divider { width: 22px; height: 1px; background: rgba(255, 246, 228, 0.14); margin: 3px auto; }

.ms-stage-bottom {
  position: absolute;
  z-index: 5;
  left: 17px;
  bottom: 174px;
  right: 17px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px;
  pointer-events: none;
}
.ms-stage-bottom > * { pointer-events: auto; }
.ms-stage-hud {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 9px;
  border-radius: 8px;
  border: 1px solid rgba(255, 245, 225, 0.14);
  background: rgba(9, 16, 22, 0.5);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: rgba(245, 238, 223, 0.62);
  font-size: 9px;
  letter-spacing: 0.25px;
}
.ms-stage-hud b { color: rgba(255, 241, 214, 0.92); font-weight: 600; }
.ms-stage-hud .ms-hud-sep { width: 1px; height: 10px; background: rgba(255, 245, 225, 0.16); }

.ms-stage-tip {
  color: rgba(245, 238, 223, 0.55);
  font-size: 9.5px;
  letter-spacing: 0.2px;
  text-shadow: 0 1px 5px rgba(0, 0, 0, 0.6);
}
.ms-stage-tip kbd {
  display: inline-block;
  padding: 1px 4px;
  border: 1px solid rgba(255, 245, 225, 0.2);
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.06);
  font: inherit;
  font-size: 8.5px;
}

/* ------------------------------------------------------------------ */
/* Timeline                                                            */
/* ------------------------------------------------------------------ */

.ms-timeline {
  position: absolute;
  z-index: 6;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 42px 17px 13px;
  background: linear-gradient(180deg, transparent, rgba(6, 12, 17, 0.72) 38%, rgba(5, 10, 14, 0.9));
  pointer-events: none;
}
.ms-timeline > * { pointer-events: auto; }

.ms-timeline-shell {
  border: 1px solid rgba(255, 245, 225, 0.14);
  border-radius: 15px;
  background: rgba(11, 19, 26, 0.7);
  backdrop-filter: blur(20px) saturate(120%);
  -webkit-backdrop-filter: blur(20px) saturate(120%);
  box-shadow: 0 20px 50px -26px rgba(0, 0, 0, 0.75);
  padding: 9px 11px 10px;
}

.ms-timeline-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 6px;
}
.ms-timeline-title {
  display: flex;
  align-items: center;
  gap: 7px;
  color: rgba(250, 243, 230, 0.9);
  font-size: 10.5px;
  letter-spacing: 0.7px;
}
.ms-timeline-title svg { color: #e9c184; opacity: 0.9; }
.ms-timeline-title em {
  font-style: normal;
  color: rgba(244, 236, 220, 0.45);
  font-size: 9px;
  letter-spacing: 0.2px;
}
.ms-timeline-add {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 9px;
  border: 1px solid rgba(244, 214, 159, 0.34);
  border-radius: 99px;
  color: #f3d49a;
  font-size: 9.5px;
  transition: all 0.15s ease;
}
.ms-timeline-add:hover { background: rgba(243, 212, 154, 0.16); border-color: rgba(243, 212, 154, 0.68); }

.ms-timeline-track {
  display: flex;
  align-items: stretch;
  gap: 7px;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 2px 1px 3px;
  scrollbar-width: thin;
}
.ms-timeline-track::-webkit-scrollbar { height: 4px; }
.ms-timeline-track::-webkit-scrollbar-thumb { background: rgba(255, 235, 202, 0.2); }

.ms-node-wrap {
  position: relative;
  flex: 0 0 auto;
  min-width: 118px;
  max-width: 158px;
  display: flex;
}

.ms-node {
  position: relative;
  flex: 1 1 auto;
  width: 100%;
  min-width: 0;
  padding: 7px 20px 7px 21px;
  border: 1px solid rgba(255, 245, 225, 0.11);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.035);
  text-align: left;
  color: rgba(246, 240, 227, 0.7);
  transition: all 0.17s ease;
}
.ms-node:hover { background: rgba(255, 255, 255, 0.08); border-color: rgba(255, 232, 190, 0.28); }
.ms-node.is-active {
  background: linear-gradient(145deg, rgba(243, 212, 154, 0.2), rgba(243, 212, 154, 0.06));
  border-color: rgba(243, 212, 154, 0.66);
  box-shadow: 0 6px 22px -12px rgba(243, 200, 130, 0.7);
}
.ms-node-delete {
  position: absolute;
  z-index: 3;
  top: 3px;
  right: 3px;
  width: 16px;
  height: 16px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 1px solid rgba(255, 245, 225, 0.18);
  background: rgba(8, 13, 18, 0.64);
  color: rgba(250, 240, 224, 0.55);
  opacity: 0;
  transition: opacity 0.15s ease, color 0.15s ease, background 0.15s ease;
}
.ms-node-wrap:hover .ms-node-delete,
.ms-node.is-active + .ms-node-delete,
.ms-node-delete:focus-visible { opacity: 1; }
.ms-node-delete:hover {
  color: #ffffff;
  background: var(--ms-danger);
  border-color: var(--ms-danger);
}
.ms-node-dot {
  position: absolute;
  left: 8px;
  top: 13px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: rgba(243, 212, 154, 0.55);
  box-shadow: 0 0 0 3px rgba(243, 212, 154, 0.08);
}
.ms-node.is-active .ms-node-dot {
  background: #f3d49a;
  box-shadow: 0 0 0 3px rgba(243, 212, 154, 0.2), 0 0 12px rgba(243, 212, 154, 0.7);
}
.ms-node-date {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 8.5px;
  letter-spacing: 0.6px;
  color: rgba(246, 236, 216, 0.48);
}
.ms-node.is-active .ms-node-date { color: rgba(250, 230, 191, 0.7); }
.ms-node-title {
  margin-top: 2px;
  font-family: "Noto Serif SC", "Songti SC", Georgia, serif;
  font-size: 12px;
  font-weight: 600;
  color: rgba(250, 245, 234, 0.9);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ms-node.is-active .ms-node-title { color: #fff3d7; }
.ms-node-meta {
  margin-top: 3px;
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 8.5px;
  color: rgba(246, 236, 216, 0.42);
  white-space: nowrap;
}
.ms-node-meta svg { opacity: 0.7; }

/* ------------------------------------------------------------------ */
/* Right panel                                                         */
/* ------------------------------------------------------------------ */

.ms-cover {
  position: relative;
  height: 150px;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--ms-line);
  background: linear-gradient(135deg, var(--ms-bg-2), var(--ms-accent-soft));
  box-shadow: var(--ms-shadow);
}
.ms-cover img { width: 100%; height: 100%; object-fit: cover; display: block; }
.ms-cover::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 28%, rgba(6, 12, 16, 0.72));
}
.ms-cover-copy {
  position: absolute;
  z-index: 2;
  left: 12px;
  right: 12px;
  bottom: 10px;
  color: #f8f1e2;
}
.ms-cover-copy small {
  display: block;
  font-size: 8px;
  letter-spacing: 2.4px;
  color: rgba(250, 236, 208, 0.6);
  text-transform: uppercase;
}
.ms-cover-copy strong {
  display: block;
  margin-top: 2px;
  font-family: "Noto Serif SC", "Songti SC", Georgia, serif;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.2;
}
.ms-cover-badge {
  position: absolute;
  z-index: 2;
  top: 9px;
  right: 9px;
  padding: 3px 7px;
  border-radius: 99px;
  border: 1px solid rgba(255, 245, 225, 0.24);
  background: rgba(8, 14, 18, 0.42);
  backdrop-filter: blur(8px);
  color: rgba(250, 240, 220, 0.8);
  font-size: 8px;
  letter-spacing: 0.8px;
}

.ms-right-title {
  margin: 17px 0 9px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 9.5px;
  letter-spacing: 1.5px;
  color: var(--ms-muted);
  text-transform: uppercase;
}
.ms-right-title::after {
  content: "";
  flex: 1;
  height: 1px;
  background: var(--ms-line);
}
.ms-right-title span { flex: 0 0 auto; }

.ms-meta-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7px;
}
.ms-meta-card {
  padding: 8px 9px;
  border: 1px solid var(--ms-line);
  border-radius: 10px;
  background: var(--ms-panel-strong);
}
.ms-meta-card small { display: block; font-size: 8.5px; color: var(--ms-faint); letter-spacing: 0.4px; }
.ms-meta-card strong {
  display: block;
  margin-top: 2px;
  font-family: "Noto Serif SC", "Songti SC", Georgia, serif;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ms-note-preview {
  position: relative;
  padding: 10px 11px;
  border-left: 2px solid var(--ms-accent);
  border-radius: 0 9px 9px 0;
  background: var(--ms-accent-soft);
  color: var(--ms-muted);
  font-size: 11px;
  line-height: 1.75;
  white-space: pre-wrap;
  max-height: 130px;
  overflow: hidden;
}
.ms-note-preview::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 28px;
  background: linear-gradient(transparent, var(--ms-panel));
  pointer-events: none;
}
.ms-link-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 7px;
  color: var(--ms-accent-ink);
  font-size: 10.5px;
}
.ms-link-btn:hover { text-decoration: underline; }

.ms-photo-strip {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 5px;
}
.ms-photo-thumb {
  position: relative;
  aspect-ratio: 1 / 1;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--ms-line);
  background: var(--ms-bg-2);
}
.ms-photo-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.ms-photo-thumb:hover img { transform: scale(1.05); }
.ms-photo-thumb img { transition: transform 0.3s ease; }
.ms-photo-thumb .ms-photo-count {
  position: absolute;
  right: 4px;
  bottom: 4px;
  min-width: 15px;
  height: 15px;
  padding: 0 4px;
  border-radius: 99px;
  background: rgba(7, 12, 16, 0.6);
  color: #fff;
  font-size: 8px;
  display: grid;
  place-items: center;
}

.ms-quote {
  margin: 11px 0 0;
  padding: 0;
  font-family: "Noto Serif SC", "Songti SC", Georgia, serif;
  font-size: 12.5px;
  line-height: 1.8;
  color: var(--ms-muted);
}
.ms-quote::before { content: "“"; color: var(--ms-accent); font-size: 22px; line-height: 0; vertical-align: -4px; margin-right: 2px; }

.ms-right-foot {
  margin-top: 16px;
  padding-top: 10px;
  border-top: 1px dashed var(--ms-line);
  color: var(--ms-faint);
  font-size: 9px;
  line-height: 1.7;
}

/* ------------------------------------------------------------------ */
/* Photo gallery                                                       */
/* ------------------------------------------------------------------ */

.ms-upload {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-height: 84px;
  padding: 12px;
  border: 1px dashed var(--ms-line-strong);
  border-radius: 11px;
  color: var(--ms-faint);
  font-size: 10.5px;
  text-align: center;
  cursor: pointer;
  transition: all 0.16s ease;
  background: var(--ms-panel-strong);
}
.ms-upload:hover { border-color: var(--ms-accent); color: var(--ms-accent-ink); background: var(--ms-accent-soft); }
.ms-upload input { display: none; }
.ms-upload svg { color: var(--ms-accent); opacity: 0.8; }

.ms-gallery-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.ms-gallery-card {
  border: 1px solid var(--ms-line);
  border-radius: 10px;
  overflow: hidden;
  background: var(--ms-panel-strong);
}
.ms-gallery-img {
  position: relative;
  aspect-ratio: 4 / 3;
  background: var(--ms-bg-2);
  cursor: pointer;
  overflow: hidden;
}
.ms-gallery-img img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.3s ease; }
.ms-gallery-img:hover img { transform: scale(1.04); }
.ms-gallery-body { padding: 7px 7px 8px; }
.ms-gallery-caption {
  width: 100%;
  border: 0;
  background: transparent;
  padding: 0;
  font-size: 10px;
  color: var(--ms-ink);
  line-height: 1.4;
}
.ms-gallery-caption:focus { outline: none; border-bottom: 1px solid var(--ms-accent); }
.ms-gallery-actions { display: flex; gap: 3px; margin-top: 6px; }
.ms-gallery-actions button {
  flex: 1;
  height: 22px;
  display: grid;
  place-items: center;
  border-radius: 5px;
  border: 1px solid var(--ms-line);
  color: var(--ms-muted);
  font-size: 9px;
}
.ms-gallery-actions button:hover { color: var(--ms-accent-ink); border-color: var(--ms-accent); background: var(--ms-accent-soft); }
.ms-gallery-actions button.is-danger:hover { color: var(--ms-danger); border-color: var(--ms-danger); background: rgba(180, 70, 60, 0.08); }

/* ------------------------------------------------------------------ */
/* Feedback                                                            */
/* ------------------------------------------------------------------ */

.ms-feedback-hero {
  position: relative;
  padding: 13px;
  border-radius: 12px;
  border: 1px solid var(--ms-line);
  background:
    radial-gradient(120% 100% at 100% 0%, var(--ms-accent-soft), transparent 60%),
    var(--ms-panel-strong);
  margin-bottom: 12px;
}
.ms-feedback-hero h4 {
  margin: 0;
  font-family: "Noto Serif SC", "Songti SC", Georgia, serif;
  font-size: 15px;
  font-weight: 600;
}
.ms-feedback-hero p { margin: 5px 0 0; color: var(--ms-muted); font-size: 10.5px; line-height: 1.65; }

.ms-rating {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 7px 0;
  border-bottom: 1px dashed var(--ms-line);
}
.ms-rating:last-of-type { border-bottom: 0; }
.ms-rating-label { font-size: 10.5px; color: var(--ms-muted); }
.ms-rating-scale { display: flex; gap: 3px; }
.ms-rating-scale button {
  width: 21px;
  height: 21px;
  border-radius: 6px;
  border: 1px solid var(--ms-line);
  color: var(--ms-faint);
  font-size: 9.5px;
  background: var(--ms-panel-solid);
}
.ms-rating-scale button:hover { border-color: var(--ms-accent); color: var(--ms-accent-ink); }
.ms-rating-scale button.is-active {
  background: var(--ms-accent);
  border-color: var(--ms-accent);
  color: #ffffff;
}

.ms-feedback-list { display: flex; flex-direction: column; gap: 7px; }
.ms-feedback-item {
  padding: 9px 10px;
  border: 1px solid var(--ms-line);
  border-radius: 9px;
  background: var(--ms-panel-strong);
}
.ms-feedback-item-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 10px;
  color: var(--ms-muted);
}
.ms-feedback-item-head strong { color: var(--ms-ink); font-size: 11px; }
.ms-feedback-score {
  color: var(--ms-accent-2);
  letter-spacing: 1px;
  font-size: 9px;
}
.ms-feedback-item p { margin: 4px 0 0; font-size: 10.5px; color: var(--ms-muted); line-height: 1.6; white-space: pre-wrap; }

/* ------------------------------------------------------------------ */
/* Modals                                                              */
/* ------------------------------------------------------------------ */

.ms-modal-backdrop {
  position: absolute;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(3, 7, 11, 0.6);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  animation: ms-fade 0.2s ease-out;
}
.ms-modal {
  width: min(600px, 100%);
  max-height: calc(100% - 32px);
  overflow-y: auto;
  border: 1px solid var(--ms-line-strong);
  border-radius: 18px;
  background: var(--ms-panel-solid);
  color: var(--ms-ink);
  box-shadow: 0 36px 100px -30px rgba(0, 0, 0, 0.68);
  padding: 21px;
  animation: ms-rise 0.24s cubic-bezier(0.22, 0.9, 0.3, 1);
}
.ms-modal.ms-modal-wide { width: min(780px, 100%); }
.ms-modal.ms-modal-photo { width: min(900px, 100%); padding: 12px; background: #0a1016; color: #f6efe0; }
.ms-modal.ms-modal-photo .ms-modal-title { color: #f8f1e2; }
.ms-modal.ms-modal-photo .ms-modal-sub { color: rgba(246, 239, 224, 0.62); }
.ms-modal.ms-modal-photo .ms-modal-close { color: rgba(246, 239, 224, 0.7); border-color: rgba(246, 239, 224, 0.16); }
.ms-modal-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}
.ms-modal-kicker {
  font-size: 8.5px;
  letter-spacing: 2.4px;
  color: var(--ms-accent-2);
  text-transform: uppercase;
}
.ms-modal-title {
  margin: 3px 0 0;
  font-family: "Noto Serif SC", "Songti SC", Georgia, serif;
  font-size: 21px;
  font-weight: 600;
  line-height: 1.25;
}
.ms-modal-sub { margin: 4px 0 0; color: var(--ms-muted); font-size: 11px; line-height: 1.6; }
.ms-modal-close {
  width: 30px;
  height: 30px;
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  border-radius: 8px;
  border: 1px solid var(--ms-line);
  color: var(--ms-muted);
}
.ms-modal-close:hover { color: var(--ms-ink); background: var(--ms-accent-soft); }

.ms-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 12px; }
.ms-form-grid .ms-full { grid-column: 1 / -1; }
.ms-form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px solid var(--ms-line);
}

.ms-city-choice-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  max-height: 220px;
  overflow-y: auto;
  padding-right: 2px;
}
.ms-city-choice {
  padding: 7px 8px;
  border: 1px solid var(--ms-line);
  border-radius: 8px;
  text-align: left;
  background: var(--ms-panel-strong);
  transition: all 0.15s ease;
}
.ms-city-choice:hover { border-color: var(--ms-accent); }
.ms-city-choice.is-active { border-color: var(--ms-accent); background: var(--ms-accent-soft); }
.ms-city-choice strong { display: block; font-size: 11px; }
.ms-city-choice span { display: block; font-size: 8.5px; color: var(--ms-faint); margin-top: 1px; }

.ms-lightbox-img { display: block; width: 100%; max-height: 72vh; object-fit: contain; border-radius: 10px; background: #05090d; }
.ms-lightbox-caption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 6px 2px;
  color: rgba(245, 238, 225, 0.8);
  font-size: 11px;
}
.ms-lightbox-caption button { color: #f3d49a; font-size: 10px; }

.ms-toast {
  position: absolute;
  z-index: 2000;
  left: 50%;
  bottom: 26px;
  transform: translateX(-50%);
  min-width: 200px;
  max-width: min(520px, 90vw);
  padding: 9px 14px;
  border-radius: 10px;
  border: 1px solid rgba(255, 245, 225, 0.16);
  background: rgba(12, 20, 27, 0.9);
  backdrop-filter: blur(14px);
  color: #f6efdf;
  font-size: 11px;
  line-height: 1.5;
  box-shadow: 0 18px 50px -18px rgba(0, 0, 0, 0.7);
  animation: ms-toast-in 0.25s ease-out;
}
.ms-toast.is-error { border-color: rgba(232, 126, 118, 0.42); color: #ffd9d4; }

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */

.ms-divider { height: 1px; background: var(--ms-line); margin: 12px 0; }
.ms-muted { color: var(--ms-muted); }
.ms-faint { color: var(--ms-faint); }
.ms-mono { font-family: "SFMono-Regular", Consolas, "Liberation Mono", monospace; }
.ms-serif { font-family: "Noto Serif SC", "Songti SC", Georgia, serif; }
.ms-nowrap { white-space: nowrap; }
.ms-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.ms-weather-row { display: flex; gap: 5px; flex-wrap: wrap; }
.ms-weather-btn {
  flex: 1;
  min-width: 48px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  padding: 6px 4px;
  border: 1px solid var(--ms-line);
  border-radius: 8px;
  color: var(--ms-muted);
  font-size: 9px;
  background: var(--ms-panel-strong);
}
.ms-weather-btn:hover { border-color: var(--ms-accent); color: var(--ms-ink); }
.ms-weather-btn.is-active { border-color: var(--ms-accent); background: var(--ms-accent-soft); color: var(--ms-accent-ink); }
.ms-weather-btn svg { opacity: 0.85; }

.ms-kelvin-preview {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 9px;
  border: 1px solid var(--ms-line);
  border-radius: 9px;
  background: var(--ms-panel-strong);
  margin-top: 6px;
}
.ms-kelvin-dot {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  box-shadow: 0 0 14px currentColor;
  flex: 0 0 auto;
}
.ms-kelvin-copy { flex: 1; min-width: 0; }
.ms-kelvin-copy strong { display: block; font-size: 11px; }
.ms-kelvin-copy span { font-size: 9px; color: var(--ms-faint); }

/* Animations -------------------------------------------------------- */

@keyframes ms-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes ms-rise { from { transform: translateY(10px) scale(0.985); opacity: 0; } to { transform: none; opacity: 1; } }
@keyframes ms-toast-in { from { transform: translate(-50%, 8px); opacity: 0; } to { transform: translate(-50%, 0); opacity: 1; } }
@keyframes ms-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }

.ms-scene-flash {
  position: absolute;
  inset: 0;
  z-index: 4;
  pointer-events: none;
  background: radial-gradient(circle at 50% 55%, rgba(255, 244, 220, 0.34), transparent 66%);
  animation: ms-flash 1.1s ease-out forwards;
}
@keyframes ms-flash {
  0% { opacity: 0; }
  18% { opacity: 0.9; }
  100% { opacity: 0; }
}

.ms-presenting-badge {
  position: absolute;
  z-index: 7;
  top: 14px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 5px 11px;
  border: 1px solid rgba(243, 212, 154, 0.3);
  border-radius: 999px;
  background: rgba(10, 17, 23, 0.62);
  backdrop-filter: blur(14px);
  color: rgba(250, 240, 219, 0.84);
  font-size: 8.5px;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  box-shadow: 0 8px 28px -12px rgba(0, 0, 0, 0.65);
  pointer-events: none;
}
.ms-presenting-badge em {
  font-style: normal;
  letter-spacing: 0.4px;
  color: rgba(250, 240, 219, 0.5);
  text-transform: none;
}
.ms-live-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #f3d49a;
  box-shadow: 0 0 8px rgba(243, 212, 154, 0.9);
  animation: ms-pulse 1.6s ease-in-out infinite;
}

/* Responsive -------------------------------------------------------- */

@media (max-width: 1360px) {
  .ms-body { grid-template-columns: 286px minmax(0, 1fr) 286px; }
  .ms-brand { min-width: 190px; }
}

@media (max-width: 1200px) {
  .ms-body { grid-template-columns: 286px minmax(0, 1fr); }
  .ms-right { display: none; }
  .ms-brand { min-width: 170px; }
  .ms-top-context { display: none; }
}

@media (max-width: 980px) {
  .ms-body { grid-template-columns: minmax(0, 1fr); }
  .ms-left {
    position: absolute;
    z-index: 18;
    inset: 0 auto 0 0;
    width: 300px;
    transform: translateX(-102%);
    transition: transform 0.24s cubic-bezier(0.22, 0.9, 0.3, 1);
    box-shadow: 24px 0 60px -24px rgba(0, 0, 0, 0.55);
  }
  .ms-left.is-open { transform: none; }
  .ms-left-toggle { display: inline-flex; }
  .ms-stage-title { font-size: 22px; }
  .ms-stage-clock { min-width: 96px; }
  .ms-timeline { padding: 34px 10px 10px; }
  .ms-timeline-shell { padding: 8px; border-radius: 13px; }
  .ms-node-wrap { min-width: 102px; max-width: 142px; }
  .ms-stage-tip { display: none; }
  .ms-stage-bottom { bottom: 148px; }
}

@media (max-width: 640px) {
  .ms-top { padding: 7px 10px; gap: 8px; }
  .ms-brand-sub { display: none; }
  .ms-brand { min-width: 0; flex: 1; }
  .ms-theme-switch { display: none; }
  .ms-top-actions .ms-ghost-btn span { display: none; }
  .ms-scene-sub { display: none; }
  .ms-scene-title { font-size: 20px; }
  .ms-stage-top { left: 10px; right: 10px; }
  .ms-stage-tools { left: 10px; top: 86px; }
  .ms-stage-clock { min-width: 80px; padding: 7px 8px; }
  .ms-clock-time { font-size: 20px; }
  .ms-timeline { padding: 30px 7px 8px; }
  .ms-stage-bottom { bottom: 132px; }
  .ms-form-grid { grid-template-columns: 1fr; }
  .ms-city-choice-grid { grid-template-columns: 1fr 1fr; }
  .ms-stage-hud { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  .ms-app *, .ms-app *::before, .ms-app *::after {
    animation-duration: 0.001ms !important;
    transition-duration: 0.001ms !important;
  }
}

@media (hover: none) {
  .ms-node-delete { opacity: 0.55; }
}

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

    function pick(rng, list) {
      return list[Math.floor(rng() * list.length) % list.length];
    }

    function buildingTypeFor(city, rng, index, heightBias) {
      const style = city.buildings;
      if (style === 'glass') {
        if (index === 0) return 'glassTower';
        if (index < 3) return 'tower';
        return rng() > 0.55 ? 'shop' : 'house';
      }
      if (style === 'dense') {
        if (index < 2) return 'tower';
        if (index < 5) return 'house';
        return rng() > 0.5 ? 'shop' : 'house';
      }
      if (style === 'redRoof') return rng() > 0.5 ? 'house' : 'shop';
      if (style === 'wood') return rng() > 0.5 ? 'shop' : 'house';
      if (style === 'brick') {
        if (index === 0 && rng() > 0.4) return 'temple';
        return rng() > 0.6 ? 'shop' : 'house';
      }
      if (style === 'white') return rng() > 0.78 ? 'pagoda' : 'house';
      if (style === 'snow') return rng() > 0.72 ? 'dome' : 'house';
      if (style === 'yurt') return 'yurt';
      if (style === 'resort') return 'house';
      return heightBias ? 'tower' : 'house';
    }

    function buildScene(city, seed, variant) {
      const rng = $.rng(seed + (variant || 0) * 977);
      const elements = [];
      const add = (type, x, z, extra) => {
        const el = createElement(type, x, z, extra);
        if (!extra || !extra.material) {
          if (type === 'glassTower' || type === 'tower') el.material = 'glass';
          else if (type === 'house' || type === 'shop' || type === 'stiltHouse') {
            el.material = city.style === 'historic' ? 'brick' : (city.buildings === 'glass' ? 'glass' : 'wood');
          } else if (type === 'wall' || type === 'bridge' || type === 'lighthouse' || type === 'palace' || type === 'dome' || type === 'station') el.material = 'stone';
          else if (type === 'temple' || type === 'pagoda') el.material = 'tile';
        }
        el.variant = Math.floor(rng() * 4);
        elements.push(el);
        return el;
      };
      const jitter = (n) => (rng() - 0.5) * n;
      const scaleFor = (min, max) => min + rng() * (max - min);

      // Hero landmark: the first thing a traveller remembers.
      const heroType = city.landmark;
      const heroColor = heroType === 'temple' ? city.palette.accent : (heroType === 'wall' ? '#9d907a' : city.palette.wall);
      const hero = add(heroType, 0, -7.2, {
        name: city.landmarkName,
        scale: heroType === 'wall' ? 1.2 : 1.15,
        material: city.style === 'historic' ? 'tile' : 'stone',
        color: heroColor,
      });
      hero.isHero = true;

      // Back row: a readable skyline.
      const backXs = [-18.5, -6.2, 6.2, 18.5];
      backXs.forEach((x, i) => {
        const type = i === 1 || i === 2 ? (city.buildings === 'glass' ? 'glassTower' : buildingTypeFor(city, rng, i, true)) : buildingTypeFor(city, rng, i + 4, false);
        add(type, x + jitter(1.4), -17 + jitter(1.4), {
          scale: type === 'glassTower' || type === 'tower' ? scaleFor(0.88, 1.16) : scaleFor(0.78, 1.06),
          material: type === 'glassTower' || type === 'tower' ? 'glass' : (city.material || 'tile'),
          color: city.palette.wall,
        });
      });

      // Side streets frame the view without blocking the landmark.
      add(buildingTypeFor(city, rng, 1, false), -13.2 + jitter(1), -6.5 + jitter(1), { scale: scaleFor(0.7, 0.92), color: city.palette.wall });
      add(buildingTypeFor(city, rng, 2, false), 13.2 + jitter(1), -6.5 + jitter(1), { scale: scaleFor(0.7, 0.92), color: city.palette.wall });
      add(buildingTypeFor(city, rng, 3, false), -19.5, 2 + jitter(1.4), { scale: scaleFor(0.58, 0.8), color: city.palette.wall });
      add(buildingTypeFor(city, rng, 4, false), 19.5, 2 + jitter(1.4), { scale: scaleFor(0.58, 0.8), color: city.palette.wall });

      const isMohe = city.id === 'mohe';
      if (isMohe) {
        add('shop', -11.4, -2.4, { name: '最北邮局', scale: 0.98, color: '#d8b07a', rotation: 0.1 });
        add('shop', 11.5, -2.2, { name: '暖灯小卖部', scale: 0.94, color: '#d79a4e', rotation: -0.12 });
        add('dogSled', 7.2, 3.0, { name: '狗拉雪橇', scale: 1.15, color: '#7a5b43', rotation: -0.25 });
        add('mailbox', -5.6, 5.9, { name: '最北邮筒', scale: 1.05, color: '#b84b3d' });
      }

      // Waterfront / canal edge.
      if (city.water) {
        if (isMohe) {
          add('pier', -4.5, 15.2, { scale: 0.9, color: '#6c5843' });
        } else {
          add('boat', -7 + jitter(3), 20 + jitter(3), { scale: scaleFor(0.75, 1.05), color: city.palette.roof });
          add('boat', 8 + jitter(3), 23 + jitter(3), { scale: scaleFor(0.65, 0.95), color: city.palette.accent });
        }
        if (city.style === 'canal' || city.style === 'waterTown') {
          add('bridge', 4 + jitter(2), 12.4, { scale: 1.0, color: city.palette.roof });
        }
        if (city.style === 'coast' || city.style === 'lake') {
          add('pier', -3, 14.8, { scale: 1.05, color: city.palette.roof });
        }
      }

      // Nature: trees and garden details.
      const treeType = city.trees === 'bamboo' ? 'bamboo' : city.trees === 'palm' ? 'palm' : city.trees === 'pine' ? 'pine' : city.trees === 'willow' ? 'willow' : city.trees === 'flower' ? 'flower' : 'tree';
      const treeSpots = [
        [-22, -8], [-16.5, 8], [-8.5, 9.4], [8.5, 9.8], [16, 8.2], [22, -7.5],
        [-24, -1], [23.5, -2], [-20, -13], [20, -13], [-9.5, -12], [9.5, -12.5],
        [-4.5, 10.4], [5, 10.8], [12.5, -2], [-12.5, -1.5],
      ];
      treeSpots.forEach((pos, i) => {
        if (i > 2 && rng() < 0.18) return;
        const type = isMohe ? 'pine' : (i === 2 || i === 3 ? treeType : (rng() > 0.72 ? treeType : pick(rng, [treeType, 'tree', 'flower'])));
        add(type, pos[0] + jitter(1.6), pos[1] + jitter(1.2), {
          scale: scaleFor(0.72, 1.18),
          color: city.palette.nature,
        });
      });

      // Street furniture: lamps, benches, signs, stalls.
      [-14, -9.5, -5, 5, 9.5, 14].forEach((x, i) => {
        add('lamp', x, 6.8 + (i % 2) * 1.2, { scale: 0.9 + rng() * 0.25, color: '#3e4a50' });
      });
      add('bench', -5.5, 5.2, { scale: 1, color: '#6f5a44', rotation: rng() * 0.6 - 0.3 });
      add('bench', 5.4, 5.0, { scale: 1, color: '#6f5a44', rotation: -0.4 });
      add('sign', -2.9, 7.4, { scale: 0.95, color: city.palette.accent, name: city.name + ' · 旧城路牌' });
      add('stall', -8.4, 4.2, { scale: 0.9, color: city.palette.accent, rotation: 0.25 });
      add('stall', 8.6, 4.0, { scale: 0.88, color: city.palette.roof, rotation: -0.3 });
      add('lantern', -6.2, 1.8, { scale: 0.85, color: '#b9473c' });
      add('lantern', 6.0, 1.6, { scale: 0.85, color: '#b9473c' });
      add('flag', 10.8, 5.8, { scale: 0.85, color: city.palette.accent });
      if (!isMohe) add('fountain', 0, 2.6, { scale: 0.95, color: '#b9c8c8' });

      if (city.id === 'kunming') add('flower', 3.8, 4.1, { scale: 1.2, color: '#d97782' });
      if (city.id === 'hohhot') {
        add('yurt', -12, 4, { scale: 0.75, color: city.palette.wall });
        add('yurt', 13, 3, { scale: 0.7, color: city.palette.wall });
      }

      // People make the square feel inhabited.
      if (isMohe) {
        const group = [
          [-3.8, 3.6, 1.05], [-1.9, 4.4, 0.98], [0.1, 3.9, 1.02], [2.1, 4.6, 0.96],
          [3.9, 3.8, 1.04], [-2.9, 5.8, 0.94], [3.0, 5.9, 1.0],
        ];
        const colors = ['#b85647', '#d8b36a', '#678b88', '#8b6d9d', '#d7c3a2', '#5b7f82', '#b06a55'];
        group.forEach((p, i) => {
          add('person', p[0] + jitter(0.4), p[1] + jitter(0.35), {
            name: i === 0 ? '我' : '旅伴 ' + i,
            scale: p[2],
            color: colors[i],
            rotation: (i - 3) * 0.22,
            variant: i % 4,
          });
        });
        // Other travellers, further back in the snow.
        [[-9.2, 8.6, 0.94], [9.6, 8.9, 0.9], [-6.6, 9.4, 0.96], [6.2, 9.8, 0.92]].forEach((p, i) => {
          add('person', p[0] + jitter(0.5), p[1] + jitter(0.4), {
            name: '游客 ' + (i + 1),
            scale: p[2],
            color: pick(rng, ['#c7d1d6', '#b8c6cc', '#d6c5b1', '#9baebd']),
            rotation: rng() * 6.28,
            variant: (i + 1) % 4,
          });
        });
      } else {
        const peopleSpots = [
          [-4.8, 3.2, 0.95], [-2.1, 4.4, 0.88], [2.6, 3.8, 1.0], [4.9, 4.6, 0.92],
          [-7.2, 6.4, 1.03], [7.4, 6.8, 0.96], [0.4, 7.2, 0.9], [-10.4, 2.6, 0.98],
        ];
        peopleSpots.forEach((p, i) => {
          if (i > 5 && rng() < 0.28) return;
          add(i === 2 ? 'child' : 'person', p[0] + jitter(1), p[1] + jitter(0.9), {
            scale: p[2] * scaleFor(0.94, 1.08),
            color: pick(rng, [city.palette.accent, '#d7c3a2', '#4f6f7a', '#b56b58', '#e0d6c4', '#596b53']),
            rotation: rng() * Math.PI * 2,
          });
        });
        // The person you travelled with: a small, readable human anchor.
        add('person', -1.9, 4.7, {
          name: '同行的你',
          scale: 1.06,
          color: city.palette.accent,
          rotation: 0.4,
          variant: 3,
        });
      }

      // Small lives: cats, dogs, birds, and the odd panda.
      add('cat', 3.2, 6.6, { scale: 0.8, color: '#8b6f55' });
      if (rng() > 0.35) add('dog', -11.2, 5.8, { scale: 0.9, color: '#8b6a4b' });
      add('bird', -12, 13, { scale: 0.8, color: '#4f5b62' });
      add('bird', 9, 15, { scale: 0.62, color: '#4f5b62' });
      if (city.id === 'chengdu') add('panda', 5.8, 1.2, { scale: 1.0, color: '#f0ede4' });

      // Traffic on the edges, never in the pedestrian centre.
      add('car', -16.5, 4.4, { scale: 0.9, color: pick(rng, ['#9f4d42', '#405d6b', '#d8c6a4']), rotation: Math.PI / 2 + jitter(0.2) });
      add(rng() > 0.5 ? 'bus' : 'car', 17.2, 4.0, { scale: 0.88, color: pick(rng, ['#4f7280', '#b56b52']), rotation: -Math.PI / 2 + jitter(0.2) });
      add('bike', -7.8, 8.2, { scale: 0.9, color: '#526d6b', rotation: 0.4 });

      // Memory frame: the bridge between the log and the 3D scene.
      add('photoFrame', 5.8, 7.6, { scale: 1.0, name: '记忆相框', rotation: -0.18, photoId: null });

      return elements;
    }

    function ensureScenePhotos(trip) {
      if (!trip || !trip.photos || !trip.photos.length) return trip;
      const frame = (trip.elements || []).find((e) => e.type === 'photoFrame');
      if (frame && !frame.photoId) frame.photoId = trip.photos[0].id;
      return trip;
    }

    function scenePhotoIds(trip) {
      return new Set((trip.photos || []).map((p) => p.id));
    }

    function elementCountByCategory(elements) {
      const counts = {};
      ELEMENT_CATEGORIES.forEach((c) => { counts[c] = 0; });
      (elements || []).forEach((e) => {
        const t = TYPE_BY_ID[e.type];
        const cat = t ? t.cat : '装饰';
        counts[cat] = (counts[cat] || 0) + 1;
      });
      return counts;
    }

    const SKY_KEYS = [
      { h: 0, top: '#05091a', bottom: '#111a34', sun: '#8fa8dc', amb: 0.38, tint: '#7e92c8' },
      { h: 4.4, top: '#101b36', bottom: '#5c5774', sun: '#d7b2a0', amb: 0.42, tint: '#9c8fb8' },
      { h: 6.2, top: '#6f8fb4', bottom: '#f0c2a4', sun: '#ffe0b0', amb: 0.52, tint: '#ffd0a8' },
      { h: 8.4, top: '#8cbbd7', bottom: '#d7e8e8', sun: '#fff5dc', amb: 0.64, tint: '#fff0d0' },
      { h: 12, top: '#7fb6dc', bottom: '#dcebed', sun: '#fffaf0', amb: 0.72, tint: '#fff8e8' },
      { h: 15.6, top: '#91b8cd', bottom: '#eee1c8', sun: '#ffe6b8', amb: 0.64, tint: '#ffd8a8' },
      { h: 17.8, top: '#6d7ca8', bottom: '#efa77e', sun: '#ffb277', amb: 0.54, tint: '#ffb080' },
      { h: 19.4, top: '#26315d', bottom: '#935f73', sun: '#e2a08e', amb: 0.46, tint: '#d69a90' },
      { h: 21.2, top: '#0a1029', bottom: '#1d2542', sun: '#b7c4e8', amb: 0.4, tint: '#8f9dcc' },
      { h: 24, top: '#05091a', bottom: '#111a34', sun: '#8fa8dc', amb: 0.38, tint: '#7e92c8' },
    ];

    const DIM = {
      glassTower: { w: 3.2, h: 15, d: 3.2 },
      tower: { w: 2.8, h: 11, d: 2.8 },
      house: { w: 3.6, h: 3.2, d: 2.9 },
      shop: { w: 3.8, h: 3.0, d: 2.7 },
      pagoda: { w: 2.8, h: 8.4, d: 2.8 },
      temple: { w: 5.6, h: 4.2, d: 4.2 },
      courtyard: { w: 5.8, h: 3.0, d: 5.2 },
      dome: { w: 4.2, h: 4.4, d: 4.2 },
      lighthouse: { w: 2.2, h: 8.4, d: 2.2 },
      wall: { w: 16, h: 2.8, d: 1.6 },
      bridge: { w: 12, h: 1.8, d: 3.2 },
      stiltHouse: { w: 4.2, h: 4.0, d: 3.4 },
      yurt: { w: 3.8, h: 2.2, d: 3.8 },
      station: { w: 7.4, h: 4.2, d: 5.4 },
      dogSled: { w: 2.6, h: 1.5, d: 1.2 },
      mailbox: { w: 0.7, h: 1.3, d: 0.6 },
      palace: { w: 7.4, h: 10.5, d: 5.4 },
      arch: { w: 5.6, h: 5.4, d: 1.4 },
      karst: { w: 5.4, h: 13, d: 4.6 },
      tree: { w: 1.2, h: 4.2, d: 1.2 },
      pine: { w: 1.1, h: 5.2, d: 1.1 },
      willow: { w: 1.2, h: 4.4, d: 1.2 },
      palm: { w: 1.0, h: 5.6, d: 1.0 },
      bamboo: { w: 1.0, h: 4.0, d: 1.0 },
      flower: { w: 1.2, h: 1.0, d: 1.2 },
      rock: { w: 2.4, h: 1.8, d: 2.0 },
      person: { w: 0.72, h: 1.72, d: 0.4 },
      child: { w: 0.56, h: 1.18, d: 0.34 },
      panda: { w: 0.82, h: 0.95, d: 0.7 },
      cat: { w: 0.55, h: 0.48, d: 0.38 },
      dog: { w: 0.72, h: 0.7, d: 0.42 },
      bird: { w: 0.8, h: 0.5, d: 0.2 },
      boat: { w: 4.2, h: 1.5, d: 1.8 },
      car: { w: 2.8, h: 1.3, d: 1.3 },
      bus: { w: 5.4, h: 2.2, d: 1.7 },
      bike: { w: 1.4, h: 1.2, d: 0.5 },
      lamp: { w: 0.34, h: 3.4, d: 0.34 },
      bench: { w: 1.8, h: 0.8, d: 0.6 },
      stall: { w: 2.6, h: 2.2, d: 1.5 },
      lantern: { w: 0.6, h: 2.6, d: 0.6 },
      flag: { w: 0.8, h: 3.8, d: 0.3 },
      sign: { w: 1.1, h: 2.1, d: 0.3 },
      fountain: { w: 3.6, h: 1.3, d: 3.6 },
      photoFrame: { w: 1.8, h: 2.4, d: 0.3 },
      pier: { w: 7, h: 0.6, d: 2.8 },
    };

    class SceneRenderer {
      constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d', { alpha: false });
        this.width = 800;
        this.height = 600;
        this.dpr = 1;
        this.camera = { yaw: 0.5, pitch: 0.3, dist: 40, tx: 0, ty: 1.4, tz: 0 };
        this.goal = Object.assign({}, this.camera);
        this.fly = null;
        this.fov = 52 * Math.PI / 180;
        this.clock = 0;
        this.scene = null;
        this.city = CITIES[0];
        this.elements = [];
        this.settings = { quality: 'high', shadows: true, fog: true, grid: false, autoRotate: false };
        this.hour = 17;
        this.weather = 'clear';
        this.temperature = 4300;
        this.sky = SKY_KEYS[0];
        this.lightDir = { x: 0.5, y: 0.8, z: 0.3 };
        this.lightTint = { r: 255, g: 240, b: 220 };
        this.ambient = 0.6;
        this.night = 0;
        this.selectedId = null;
        this.moveMode = false;
        this.hoverId = null;
        this.primitives = [];
        this.hits = new Map();
        this.images = new Map();
        this.photoMap = new Map();
        this.photoImages = new Map();
        this.particles = [];
        this.stars = [];
        this.cloudSeed = [];
        this.raf = null;
        this.running = false;
        this.lastFrame = 0;
        this.lastRender = 0;
        this.fps = 60;
        this.fpsCount = 0;
        this.fpsStarted = 0;
        this.drawCalls = 0;
        this.onStats = null;
        this.onElementMove = null;
        this.drag = null;
        this.pointer = null;
        this.pointers = new Map();
        this.pinch = null;
        this.touch = false;
        this.dirty = true;
        this.renderedOnce = false;
        this.lastInteraction = (typeof performance !== 'undefined' ? performance.now() : Date.now());
        this._bind();
        this._seedAtmosphere();
        this.resize();
      }

      _bind() {
        this._onDown = (e) => this.pointerDown(e);
        this._onMove = (e) => this.pointerMove(e);
        this._onUp = (e) => this.pointerUp(e);
        this._onWheel = (e) => this.wheel(e);
        this._onLeave = () => { this.pointer = null; this.canvas.style.cursor = 'grab'; };
        this._onDouble = () => this.resetCamera();
        this.canvas.addEventListener('pointerdown', this._onDown);
        this.canvas.addEventListener('pointermove', this._onMove);
        this.canvas.addEventListener('pointerup', this._onUp);
        this.canvas.addEventListener('pointercancel', this._onUp);
        this.canvas.addEventListener('pointerleave', this._onLeave);
        this.canvas.addEventListener('wheel', this._onWheel, { passive: false });
        this.canvas.addEventListener('dblclick', this._onDouble);
      }

      _seedAtmosphere() {
        const r = $.rng(20261124);
        this.stars = Array.from({ length: 150 }, () => ({
          x: r(), y: r() * 0.7, s: 0.5 + r() * 1.8, p: r() * 6.28,
        }));
        this.cloudSeed = Array.from({ length: 9 }, (_, i) => ({
          x: r(), y: 0.08 + r() * 0.36, w: 0.1 + r() * 0.24, h: 0.018 + r() * 0.04, speed: 0.001 + r() * 0.003, a: 0.12 + r() * 0.28, i,
        }));
        this.particles = Array.from({ length: 160 }, (_, i) => ({
          x: r(), y: r(), z: r(), s: 0.4 + r() * 1.8, p: r() * 6.28, i,
        }));
      }

      setStatsListener(fn) { this.onStats = fn; }

      setSelected(id) {
        this.selectedId = id;
        this.dirty = true;
        this.lastInteraction = performance.now();
      }

      setMoveMode(on) {
        this.moveMode = !!on;
        this.canvas.style.cursor = on ? 'crosshair' : 'grab';
        this.dirty = true;
      }

      setScene(trip, settings, options) {
        const opts = options || {};
        const prevId = this.scene ? this.scene.id : null;
        const prevCityId = this.city ? this.city.id : null;
        this.scene = trip;
        this.city = CITY_BY_ID[trip.cityId] || CITIES[0];
        this.elements = (trip.elements || []).slice();
        this.settings = Object.assign({}, this.settings, settings || {});
        this.hour = typeof trip.hour === 'number' ? trip.hour : this.city.bestHour;
        this.weather = trip.weather || this.city.bestWeather;
        this.temperature = trip.temperature || 4300;
        this.selectedId = opts.selectedId === undefined ? this.selectedId : opts.selectedId;
        this._loadPhotos(trip);
        this._updateLight();
        if (prevId !== trip.id || opts.resetCamera || prevCityId !== this.city.id) {
          const c = this.city.camera || { yaw: 0.5, pitch: 0.3, dist: 40 };
          this.fly = {
            from: Object.assign({}, this.camera),
            to: { yaw: c.yaw, pitch: c.pitch, dist: c.dist, tx: 0, ty: 1.4, tz: 0 },
            t: 0,
            dur: opts.instant ? 0.001 : 0.85,
          };
        }
        this.dirty = true;
      }

      _loadPhotos(trip) {
        const photos = (trip && trip.photos) || [];
        const ids = new Set(photos.map((p) => p.id));
        photos.forEach((photo) => {
          if (!photo || !photo.dataUrl) return;
          this.photoMap.set(photo.id, photo);
          if (this.photoImages.has(photo.id)) return;
          const img = new Image();
          img.onload = () => { this.dirty = true; };
          img.onerror = () => {};
          img.src = photo.dataUrl;
          this.photoImages.set(photo.id, img);
        });
        Array.from(this.photoImages.keys()).forEach((id) => {
          if (!ids.has(id)) {
            this.photoImages.delete(id);
            this.photoMap.delete(id);
          }
        });
      }

      _updateLight() {
        const hour = this.hour;
        let a = SKY_KEYS[0];
        let b = SKY_KEYS[SKY_KEYS.length - 1];
        for (let i = 0; i < SKY_KEYS.length - 1; i += 1) {
          if (hour >= SKY_KEYS[i].h && hour <= SKY_KEYS[i + 1].h) { a = SKY_KEYS[i]; b = SKY_KEYS[i + 1]; break; }
        }
        const t = $.clamp($.invLerp(a.h, b.h, hour), 0, 1);
        this.sky = {
          top: $.mix(a.top, b.top, t),
          bottom: $.mix(a.bottom, b.bottom, t),
          sun: $.mix(a.sun, b.sun, t),
          amb: $.lerp(a.amb, b.amb, t),
          tint: $.mix(a.tint, b.tint, t),
          hour,
        };
        this.ambient = this.sky.amb;
        this.night = $.clamp(Math.max(hour >= 19 ? (hour - 19) / 2.4 : 0, hour < 5.5 ? (5.5 - hour) / 2.4 : 0), 0, 1);
        const dayProgress = $.clamp((hour - 6) / 12, 0, 1);
        const angle = dayProgress * Math.PI;
        const sy = Math.sin(angle);
        const sx = Math.cos(angle);
        this.lightDir = { x: sx, y: Math.max(0.08, sy), z: 0.36 };
        const len = Math.hypot(this.lightDir.x, this.lightDir.y, this.lightDir.z) || 1;
        this.lightDir = { x: this.lightDir.x / len, y: this.lightDir.y / len, z: this.lightDir.z / len };
        const kelvin = $.kelvinRgb(this.temperature);
        this.lightTint = { r: kelvin.r, g: kelvin.g, b: kelvin.b };
      }

      resize() {
        const parent = this.canvas.parentElement;
        if (!parent) return;
        const w = Math.max(280, parent.clientWidth || 800);
        const h = Math.max(240, parent.clientHeight || 600);
        const q = QUALITY[this.settings.quality] || QUALITY.high;
        const dpr = Math.min(window.devicePixelRatio || 1, q.dpr);
        if (this.width === w && this.height === h && this.dpr === dpr) return;
        this.width = w;
        this.height = h;
        this.dpr = dpr;
        this.canvas.width = Math.round(w * dpr);
        this.canvas.height = Math.round(h * dpr);
        this.canvas.style.width = w + 'px';
        this.canvas.style.height = h + 'px';
        this.dirty = true;
      }

      start() {
        if (this.running) return;
        this.running = true;
        this.lastFrame = performance.now();
        this.fpsStarted = this.lastFrame;
        const loop = (now) => {
          if (!this.running) return;
          this.raf = window.requestAnimationFrame(loop);
          if (document.hidden) return;
          const q = QUALITY[this.settings.quality] || QUALITY.high;
          const motion = this.settings.autoRotate || this.fly || this.drag || (this.weather === 'rain' || this.weather === 'snow');
          if (this.renderedOnce && !motion && !this.dirty && now - this.lastInteraction > 2200) return;
          const minDelta = 1000 / q.fps;
          if (now - this.lastRender < minDelta) return;
          const dt = Math.min(0.05, (now - this.lastFrame) / 1000) || 0.016;
          this.lastFrame = now;
          this.lastRender = now;
          this.render(now, dt);
          this.dirty = false;
          this.renderedOnce = true;
          this.fpsCount += 1;
          const elapsed = now - this.fpsStarted;
          if (elapsed > 600) {
            this.fps = Math.round((this.fpsCount * 1000) / elapsed);
            this.fpsCount = 0;
            this.fpsStarted = now;
            if (this.onStats) this.onStats({ fps: this.fps, calls: this.drawCalls, elements: this.elements.length, dpr: this.dpr });
          }
        };
        this.raf = window.requestAnimationFrame(loop);
      }

      stop() {
        this.running = false;
        if (this.raf) window.cancelAnimationFrame(this.raf);
        this.raf = null;
      }

      destroy() {
        this.stop();
        this.canvas.removeEventListener('pointerdown', this._onDown);
        this.canvas.removeEventListener('pointermove', this._onMove);
        this.canvas.removeEventListener('pointerup', this._onUp);
        this.canvas.removeEventListener('pointercancel', this._onUp);
        this.canvas.removeEventListener('pointerleave', this._onLeave);
        this.canvas.removeEventListener('wheel', this._onWheel);
        this.canvas.removeEventListener('dblclick', this._onDouble);
      }

      updateCamera(dt) {
        if (this.fly) {
          this.fly.t += dt / Math.max(0.02, this.fly.dur);
          const t = $.clamp(this.fly.t, 0, 1);
          const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
          ['yaw', 'pitch', 'dist', 'tx', 'ty', 'tz'].forEach((k) => {
            this.camera[k] = $.lerp(this.fly.from[k], this.fly.to[k], e);
          });
          if (t >= 1) { this.fly = null; this.goal = Object.assign({}, this.camera); }
        } else if (this.settings.autoRotate && !this.drag) {
          this.camera.yaw += dt * 0.06;
          this.goal.yaw = this.camera.yaw;
        }
        this.camera.pitch = $.clamp(this.camera.pitch, 0.06, 1.05);
        this.camera.dist = $.clamp(this.camera.dist, 12, 95);
        this.camera.y = this.camera.ty + this.camera.dist * Math.sin(this.camera.pitch);
        this.camera.x = this.camera.tx + this.camera.dist * Math.cos(this.camera.pitch) * Math.sin(this.camera.yaw);
        this.camera.z = this.camera.tz + this.camera.dist * Math.cos(this.camera.pitch) * Math.cos(this.camera.yaw);
        if (this.camera.y < 0.8) this.camera.y = 0.8;
        const target = { x: this.camera.tx, y: this.camera.ty, z: this.camera.tz };
        const pos = { x: this.camera.x, y: this.camera.y, z: this.camera.z };
        const fwd = this._norm({ x: target.x - pos.x, y: target.y - pos.y, z: target.z - pos.z });
        const right = this._norm(this._cross(fwd, { x: 0, y: 1, z: 0 }));
        const up = this._cross(right, fwd);
        this.basis = { pos, fwd, right, up, target };
        this.focal = (this.height / 2) / Math.tan(this.fov / 2);
        this.horizonY = (this.height / 2) - this.focal * Math.tan(this.camera.pitch);
        this.fovTan = Math.tan(this.fov / 2);
      }

      _norm(v) {
        const l = Math.hypot(v.x, v.y, v.z) || 1;
        return { x: v.x / l, y: v.y / l, z: v.z / l };
      }

      _cross(a, b) {
        return { x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x };
      }

      _dot(a, b) { return a.x * b.x + a.y * b.y + a.z * b.z; }

      toCam(p) {
        const dx = p.x - this.basis.pos.x;
        const dy = p.y - this.basis.pos.y;
        const dz = p.z - this.basis.pos.z;
        return {
          x: dx * this.basis.right.x + dy * this.basis.right.y + dz * this.basis.right.z,
          y: dx * this.basis.up.x + dy * this.basis.up.y + dz * this.basis.up.z,
          z: dx * this.basis.fwd.x + dy * this.basis.fwd.y + dz * this.basis.fwd.z,
        };
      }

      projectCam(c) {
        return {
          x: this.width / 2 + (c.x / c.z) * this.focal,
          y: this.height / 2 - (c.y / c.z) * this.focal,
          z: c.z,
        };
      }

      project(p) {
        const c = this.toCam(p);
        if (c.z <= 0.18) return null;
        return this.projectCam(c);
      }

      _clipNear(points) {
        const near = 0.18;
        const out = [];
        for (let i = 0; i < points.length; i += 1) {
          const cur = points[i];
          const prev = points[(i + points.length - 1) % points.length];
          const curIn = cur.z >= near;
          const prevIn = prev.z >= near;
          if (curIn) {
            if (!prevIn) {
              const t = (near - prev.z) / (cur.z - prev.z);
              out.push({ x: $.lerp(prev.x, cur.x, t), y: $.lerp(prev.y, cur.y, t), z: near });
            }
            out.push(cur);
          } else if (prevIn) {
            const t = (near - prev.z) / (cur.z - prev.z);
            out.push({ x: $.lerp(prev.x, cur.x, t), y: $.lerp(prev.y, cur.y, t), z: near });
          }
        }
        return out;
      }

      _screenPoints(worldPts) {
        const camPts = worldPts.map((p) => this.toCam(p));
        const clipped = this._clipNear(camPts);
        if (clipped.length < 3) return null;
        return clipped.map((c) => this.projectCam(c));
      }

      _screenLine(a, b) {
        let ca = this.toCam(a);
        let cb = this.toCam(b);
        const near = 0.18;
        if (ca.z < near && cb.z < near) return null;
        if (ca.z < near) {
          const t = (near - ca.z) / (cb.z - ca.z);
          ca = { x: $.lerp(ca.x, cb.x, t), y: $.lerp(ca.y, cb.y, t), z: near };
        } else if (cb.z < near) {
          const t = (near - cb.z) / (ca.z - cb.z);
          cb = { x: $.lerp(cb.x, ca.x, t), y: $.lerp(cb.y, ca.y, t), z: near };
        }
        return [this.projectCam(ca), this.projectCam(cb)];
      }

      addPoly(worldPts, fill, opts) {
        if (!fill) return;
        const pts = this._screenPoints(worldPts);
        if (!pts) return;
        let depth = 0;
        let minX = Infinity; let minY = Infinity; let maxX = -Infinity; let maxY = -Infinity;
        for (let i = 0; i < pts.length; i += 1) {
          const p = pts[i];
          depth += p.z;
          if (p.x < minX) minX = p.x;
          if (p.y < minY) minY = p.y;
          if (p.x > maxX) maxX = p.x;
          if (p.y > maxY) maxY = p.y;
        }
        depth /= pts.length;
        if (maxX < -80 || minX > this.width + 80 || maxY < -80 || minY > this.height + 80) return;
        const prim = {
          kind: 'poly', pts, fill, depth,
          stroke: opts && opts.stroke, lineWidth: opts && opts.lineWidth,
          alpha: opts && opts.alpha == null ? 1 : opts.alpha,
          elemId: opts && opts.elemId, noHit: opts && opts.noHit,
          glow: opts && opts.glow,
        };
        this.primitives.push(prim);
        if (!prim.noHit && prim.elemId) this._recordHit(prim.elemId, minX, minY, maxX, maxY, depth);
      }

      addLine(a, b, color, width, opts) {
        const seg = this._screenLine(a, b);
        if (!seg) return;
        const depth = (this.toCam(a).z + this.toCam(b).z) / 2;
        const prim = {
          kind: 'line', a: seg[0], b: seg[1], stroke: color,
          lineWidth: width || 1, depth,
          alpha: opts && opts.alpha == null ? 1 : opts.alpha,
          elemId: opts && opts.elemId, dash: opts && opts.dash,
        };
        this.primitives.push(prim);
        if (prim.elemId && !(opts && opts.noHit)) {
          this._recordHit(prim.elemId, Math.min(seg[0].x, seg[1].x) - 2, Math.min(seg[0].y, seg[1].y) - 2, Math.max(seg[0].x, seg[1].x) + 2, Math.max(seg[0].y, seg[1].y) + 2, depth);
        }
      }

      addEllipse(x, y, z, rx, ry, fill, opts) {
        const p = this.project({ x, y, z });
        if (!p) return;
        const r = this.focal / p.z;
        const prim = {
          kind: 'ellipse', x: p.x, y: p.y, rx: rx * r, ry: ry * r,
          fill, depth: p.z, alpha: opts && opts.alpha == null ? 1 : opts.alpha,
          elemId: opts && opts.elemId, stroke: opts && opts.stroke,
          lineWidth: opts && opts.lineWidth, rotation: opts && opts.rotation,
        };
        this.primitives.push(prim);
        if (prim.elemId) this._recordHit(prim.elemId, p.x - prim.rx, p.y - prim.ry, p.x + prim.rx, p.y + prim.ry, p.z);
      }

      addSprite(x, y, z, w, h, drawFn, opts) {
        const p = this.project({ x, y, z });
        if (!p) return;
        const scale = this.focal / p.z;
        const wpx = w * scale;
        const hpx = h * scale;
        if (wpx < 0.4 || hpx < 0.4) return;
        const prim = {
          kind: 'sprite', x: p.x, bottom: p.y, w: wpx, h: hpx, depth: p.z,
          draw: drawFn, alpha: opts && opts.alpha == null ? 1 : opts.alpha,
          elemId: opts && opts.elemId,
        };
        this.primitives.push(prim);
        if (prim.elemId) this._recordHit(prim.elemId, p.x - wpx / 2, p.y - hpx, p.x + wpx / 2, p.y + 2, p.z);
      }

      addImage(x, y, z, w, h, img, opts) {
        const p = this.project({ x, y, z });
        if (!p) return;
        const scale = this.focal / p.z;
        const prim = {
          kind: 'image', x: p.x, bottom: p.y, w: w * scale, h: h * scale,
          depth: p.z, img, alpha: opts && opts.alpha == null ? 1 : opts.alpha,
          elemId: opts && opts.elemId, caption: opts && opts.caption,
        };
        this.primitives.push(prim);
        if (prim.elemId) this._recordHit(prim.elemId, p.x - prim.w / 2, p.y - prim.h, p.x + prim.w / 2, p.y + 2, p.z);
      }

      _recordHit(id, minX, minY, maxX, maxY, depth) {
        const prev = this.hits.get(id);
        if (!prev) {
          this.hits.set(id, { minX, minY, maxX, maxY, depth });
        } else {
          prev.minX = Math.min(prev.minX, minX);
          prev.minY = Math.min(prev.minY, minY);
          prev.maxX = Math.max(prev.maxX, maxX);
          prev.maxY = Math.max(prev.maxY, maxY);
          prev.depth = Math.min(prev.depth, depth);
        }
      }

      render(now, dt) {
        this.clock = now / 1000;
        this.resize();
        this.updateCamera(dt);
        this._updateLight();
        this.hits = new Map();
        this.primitives = [];
        this.drawCalls = 0;
        const ctx = this.ctx;
        ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
        ctx.clearRect(0, 0, this.width, this.height);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        this.drawSky(ctx);
        this.drawMountains(ctx);
        if (this.city.aurora && this.night > 0.14) this.drawAurora(ctx, $.clamp(this.horizonY, this.height * 0.08, this.height * 0.78));
        this.drawGround(ctx);
        if (this.city.water) this.drawWater(ctx);
        if (this.settings.grid) this.drawGrid(ctx);
        if (this.settings.shadows && (QUALITY[this.settings.quality] || QUALITY.high).shadows) this.drawShadows(ctx);
        this.drawSceneElements(ctx);
        this.primitives.sort((a, b) => b.depth - a.depth);
        this.drawPrimitives(ctx);
        this.drawParticles(ctx);
        this.drawAtmosphere(ctx);
        this.drawSelection(ctx);
      }

      drawPrimitives(ctx) {
        for (let i = 0; i < this.primitives.length; i += 1) {
          const p = this.primitives[i];
          ctx.globalAlpha = p.alpha == null ? 1 : p.alpha;
          if (p.kind === 'poly') {
            if (!p.pts.length) continue;
            ctx.beginPath();
            ctx.moveTo(p.pts[0].x, p.pts[0].y);
            for (let j = 1; j < p.pts.length; j += 1) ctx.lineTo(p.pts[j].x, p.pts[j].y);
            ctx.closePath();
            if (p.glow) {
              ctx.shadowColor = p.glow;
              ctx.shadowBlur = 14;
            }
            ctx.fillStyle = p.fill;
            ctx.fill();
            ctx.shadowBlur = 0;
            if (p.stroke) {
              ctx.strokeStyle = p.stroke;
              ctx.lineWidth = p.lineWidth || 0.6;
              ctx.stroke();
            }
            this.drawCalls += 1;
          } else if (p.kind === 'line') {
            ctx.beginPath();
            ctx.moveTo(p.a.x, p.a.y);
            ctx.lineTo(p.b.x, p.b.y);
            ctx.strokeStyle = p.stroke;
            ctx.lineWidth = p.lineWidth || 1;
            if (p.dash) ctx.setLineDash(p.dash); else ctx.setLineDash([]);
            ctx.stroke();
            ctx.setLineDash([]);
            this.drawCalls += 1;
          } else if (p.kind === 'ellipse') {
            ctx.beginPath();
            ctx.ellipse(p.x, p.y, Math.max(0.3, p.rx), Math.max(0.3, p.ry), p.rotation || 0, 0, Math.PI * 2);
            if (p.fill) { ctx.fillStyle = p.fill; ctx.fill(); }
            if (p.stroke) { ctx.strokeStyle = p.stroke; ctx.lineWidth = p.lineWidth || 1; ctx.stroke(); }
            this.drawCalls += 1;
          } else if (p.kind === 'sprite') {
            ctx.save();
            p.draw(ctx, p.x, p.bottom, p.w, p.h, p.depth);
            ctx.restore();
            this.drawCalls += 1;
          } else if (p.kind === 'image') {
            if (p.img && p.img.complete && p.img.naturalWidth) {
              const ratio = p.img.naturalWidth / p.img.naturalHeight;
              let iw = p.w;
              let ih = p.h;
              if (iw / ih > ratio) iw = ih * ratio; else ih = iw / ratio;
              ctx.save();
              ctx.translate(p.x, p.bottom - p.h / 2);
              ctx.drawImage(p.img, -iw / 2, -ih / 2, iw, ih);
              ctx.restore();
              this.drawCalls += 1;
            }
          }
        }
        ctx.globalAlpha = 1;
      }

      drawGrid(ctx) {
        // Projected ground grid drawn after objects would float; instead this
        // back layer is intentionally subtle and depth-aware.
        ctx.save();
        ctx.globalAlpha = 0.24;
        ctx.strokeStyle = this.night > 0.3 ? 'rgba(175,205,220,.55)' : 'rgba(255,255,255,.55)';
        ctx.lineWidth = 0.7;
        for (let i = -30; i <= 30; i += 4) {
          const a = this.project({ x: i, y: 0.02, z: -30 });
          const b = this.project({ x: i, y: 0.02, z: 30 });
          if (a && b) { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
          const c = this.project({ x: -30, y: 0.02, z: i });
          const d = this.project({ x: 30, y: 0.02, z: i });
          if (c && d) { ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(d.x, d.y); ctx.stroke(); }
        }
        ctx.restore();
      }

      drawAtmosphere(ctx) {
        const haze = this.city.palette.haze;
        if (this.settings.fog !== false) {
          const fog = (WEATHERS.find((w) => w.id === this.weather) || WEATHERS[0]).fog;
          const g = ctx.createLinearGradient(0, this.horizonY - 40, 0, this.height * 0.95);
          g.addColorStop(0, $.rgba(haze, $.clamp(fog * 0.8, 0, 0.5)));
          g.addColorStop(0.45, $.rgba(haze, $.clamp(fog * 0.2, 0, 0.16)));
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, Math.max(0, this.horizonY - 40), this.width, this.height);
        }
        if (this.night > 0.2) {
          const g = ctx.createLinearGradient(0, 0, 0, this.height);
          g.addColorStop(0, 'rgba(4,8,22,' + (this.night * 0.2) + ')');
          g.addColorStop(0.6, 'rgba(4,8,22,' + (this.night * 0.08) + ')');
          g.addColorStop(1, 'rgba(4,8,22,' + (this.night * 0.28) + ')');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, this.width, this.height);
        }
        const v = ctx.createRadialGradient(this.width / 2, this.height / 2, Math.min(this.width, this.height) * 0.28, this.width / 2, this.height / 2, Math.max(this.width, this.height) * 0.82);
        v.addColorStop(0, 'rgba(0,0,0,0)');
        v.addColorStop(1, 'rgba(2,6,12,0.28)');
        ctx.fillStyle = v;
        ctx.fillRect(0, 0, this.width, this.height);
      }

      drawParticles(ctx) {
        const weather = WEATHERS.find((w) => w.id === this.weather) || WEATHERS[0];
        if (!weather.particle) return;
        const q = QUALITY[this.settings.quality] || QUALITY.high;
        const count = Math.floor(this.particles.length * q.particles * (weather.particle === 'rain' ? 0.8 : 0.7));
        ctx.save();
        if (weather.particle === 'rain') {
          ctx.strokeStyle = 'rgba(205,226,235,0.42)';
          ctx.lineWidth = 0.9;
          for (let i = 0; i < count; i += 1) {
            const p = this.particles[i];
            const x = ((p.x * this.width + this.clock * 130 * (0.6 + p.z)) % (this.width + 120)) - 60;
            const y = ((p.y * this.height + this.clock * 420 * (0.6 + p.z)) % (this.height + 120)) - 60;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x - 5, y + 16 + p.s * 8);
            ctx.stroke();
          }
        } else {
          for (let i = 0; i < count; i += 1) {
            const p = this.particles[i];
            const x = ((p.x * this.width + Math.sin(this.clock * 0.35 + p.p) * 28 + this.clock * 18) % (this.width + 40)) - 20;
            const y = ((p.y * this.height + this.clock * (20 + p.s * 18)) % (this.height + 40)) - 20;
            ctx.globalAlpha = 0.35 + 0.5 * (0.5 + 0.5 * Math.sin(p.p + this.clock));
            ctx.fillStyle = '#f7fbff';
            ctx.beginPath();
            ctx.arc(x, y, p.s * 1.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }

      drawSelection(ctx) {
        if (!this.selectedId) return;
        const el = this.elements.find((e) => e.id === this.selectedId);
        if (!el) return;
        const accent = '#ffd28a';
        const ring = [];
        const r = Math.max(1.1, (DIM[el.type] ? DIM[el.type].w : 1.6) * 0.62 * (el.scale || 1));
        for (let i = 0; i <= 32; i += 1) {
          const a = (i / 32) * Math.PI * 2;
          ring.push({ x: el.x + Math.cos(a) * r, y: 0.035, z: el.z + Math.sin(a) * r });
        }
        const pts = this._screenPoints(ring);
        if (pts) {
          ctx.save();
          ctx.globalAlpha = 0.95;
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let i = 1; i < pts.length; i += 1) ctx.lineTo(pts[i].x, pts[i].y);
          ctx.closePath();
          ctx.strokeStyle = accent;
          ctx.lineWidth = 1.8;
          ctx.shadowColor = 'rgba(255,200,120,.8)';
          ctx.shadowBlur = 12;
          ctx.stroke();
          ctx.shadowBlur = 0;
          ctx.fillStyle = 'rgba(255,206,130,.10)';
          ctx.fill();
          ctx.restore();
        }
        const p = this.project({ x: el.x, y: 0.1, z: el.z });
        if (p) {
          const label = el.name || (TYPE_BY_ID[el.type] || {}).name || '场景元素';
          ctx.save();
          ctx.font = '600 11px "Microsoft YaHei", "PingFang SC", sans-serif';
          const tw = ctx.measureText(label).width;
          const x = p.x - tw / 2 - 9;
          const y = p.y - 18;
          ctx.fillStyle = 'rgba(18,26,32,.78)';
          ctx.beginPath();
          ctx.roundRect ? ctx.roundRect(x, y - 13, tw + 18, 21, 10) : ctx.rect(x, y - 13, tw + 18, 21);
          ctx.fill();
          ctx.fillStyle = '#ffe4b5';
          ctx.fillText(label, x + 9, y + 2);
          ctx.restore();
        }
      }

      screenToGround(px, py) {
        if (!this.basis) return null;
        const ndcX = (px / this.width) * 2 - 1;
        const ndcY = 1 - (py / this.height) * 2;
        const dir = this._norm({
          x: this.basis.fwd.x + this.basis.right.x * ndcX * this.fovTan * (this.width / this.height) + this.basis.up.x * ndcY * this.fovTan,
          y: this.basis.fwd.y + this.basis.right.y * ndcX * this.fovTan * (this.width / this.height) + this.basis.up.y * ndcY * this.fovTan,
          z: this.basis.fwd.z + this.basis.right.z * ndcX * this.fovTan * (this.width / this.height) + this.basis.up.z * ndcY * this.fovTan,
        });
        if (Math.abs(dir.y) < 0.0001) return null;
        const t = -this.basis.pos.y / dir.y;
        if (t <= 0) return null;
        return {
          x: this.basis.pos.x + dir.x * t,
          z: this.basis.pos.z + dir.z * t,
        };
      }

      pick(px, py) {
        let best = null;
        this.hits.forEach((hit, id) => {
          if (px >= hit.minX - 3 && px <= hit.maxX + 3 && py >= hit.minY - 3 && py <= hit.maxY + 3) {
            if (!best || hit.depth < best.depth) best = { id, depth: hit.depth, hit };
          }
        });
        return best;
      }

      _localPoint(e) {
        const rect = this.canvas.getBoundingClientRect();
        return { x: e.clientX - rect.left, y: e.clientY - rect.top };
      }

      pointerDown(e) {
        if (e.button === 2) return;
        this.dirty = true;
        this.lastInteraction = performance.now();
        const p = this._localPoint(e);
        this.pointers.set(e.pointerId, p);
        this.canvas.setPointerCapture && this.canvas.setPointerCapture(e.pointerId);
        const hit = this.pick(p.x, p.y);
        if (hit) {
          this.selectedId = hit.id;
          if (this.onSelect) this.onSelect(hit.id);
        }
        const el = hit ? this.elements.find((x) => x.id === hit.id) : null;
        const canMove = this.moveMode || e.altKey;
        if (el && canMove) {
          const ground = this.screenToGround(p.x, p.y);
          if (ground) {
            this.drag = { mode: 'element', id: el.id, ox: el.x - ground.x, oz: el.z - ground.z, moved: false, x: el.x, z: el.z };
            this.canvas.style.cursor = 'grabbing';
            return;
          }
        }
        this.drag = { mode: 'orbit', lastX: p.x, lastY: p.y, moved: false, hitId: hit && hit.id };
        this.fly = null;
        this.canvas.style.cursor = 'grabbing';
      }

      pointerMove(e) {
        this.lastInteraction = performance.now();
        this.dirty = true;
        const p = this._localPoint(e);
        if (this.pointers.has(e.pointerId)) this.pointers.set(e.pointerId, p);
        if (!this.drag) {
          const hit = this.pick(p.x, p.y);
          this.hoverId = hit ? hit.id : null;
          this.canvas.style.cursor = this.moveMode ? (hit ? 'move' : 'crosshair') : (hit ? 'pointer' : 'grab');
          return;
        }
        if (this.drag.mode === 'orbit') {
          const dx = p.x - this.drag.lastX;
          const dy = p.y - this.drag.lastY;
          if (Math.abs(dx) + Math.abs(dy) > 2) this.drag.moved = true;
          this.camera.yaw -= dx * 0.006;
          this.camera.pitch = $.clamp(this.camera.pitch + dy * 0.004, 0.08, 0.95);
          this.goal.yaw = this.camera.yaw;
          this.goal.pitch = this.camera.pitch;
          this.drag.lastX = p.x;
          this.drag.lastY = p.y;
        } else if (this.drag.mode === 'element') {
          const ground = this.screenToGround(p.x, p.y);
          if (ground) {
            const el = this.elements.find((x) => x.id === this.drag.id);
            if (el) {
              el.x = ground.x + this.drag.ox;
              el.z = ground.z + this.drag.oz;
              this.drag.x = el.x;
              this.drag.z = el.z;
              this.drag.moved = true;
            }
          }
        }
      }

      pointerUp(e) {
        this.pointers.delete(e.pointerId);
        if (this.drag) {
          if (this.drag.mode === 'element' && this.drag.moved && this.onElementMove) {
            this.onElementMove(this.drag.id, this.drag.x, this.drag.z);
          }
          this.drag = null;
        }
        this.canvas.style.cursor = this.moveMode ? 'crosshair' : 'grab';
      }

      wheel(e) {
        e.preventDefault();
        this.dirty = true;
        this.lastInteraction = performance.now();
        const p = this._localPoint(e);
        const before = this.screenToGround(p.x, p.y);
        const factor = Math.exp(e.deltaY * 0.0011);
        this.camera.dist = $.clamp(this.camera.dist * factor, 12, 95);
        this.goal.dist = this.camera.dist;
        this.fly = null;
        if (before) {
          const after = this.screenToGround(p.x, p.y);
          if (after) {
            this.camera.tx += before.x - after.x;
            this.camera.tz += before.z - after.z;
            this.goal.tx = this.camera.tx;
            this.goal.tz = this.camera.tz;
          }
        }
      }

      zoom(delta) {
        this.camera.dist = $.clamp(this.camera.dist + delta, 12, 95);
        this.goal.dist = this.camera.dist;
      }

      resetCamera() {
        const c = this.city.camera || { yaw: 0.5, pitch: 0.3, dist: 40 };
        this.fly = {
          from: Object.assign({}, this.camera),
          to: { yaw: c.yaw, pitch: c.pitch, dist: c.dist, tx: 0, ty: 1.4, tz: 0 },
          t: 0,
          dur: 0.6,
        };
      }

      focusElement(el) {
        if (!el) return;
        const c = this.city.camera || { yaw: 0.5, pitch: 0.3, dist: 40 };
        this.fly = {
          from: Object.assign({}, this.camera),
          to: { yaw: c.yaw, pitch: Math.min(0.42, c.pitch + 0.05), dist: Math.max(16, c.dist * 0.72), tx: el.x, ty: 1.4, tz: el.z },
          t: 0,
          dur: 0.65,
        };
      }

      snapshot() {
        try { return this.canvas.toDataURL('image/png'); } catch (err) { console.error('[MemoSphere] snapshot failed', err); return null; }
      }
    }

    // Object drawing methods are defined below on the prototype so this file
    // stays readable: geometry, people, weather, and light all live together.

    SceneRenderer.prototype.waterStart = function waterStart() {
      if (this.city.style === 'canal' || this.city.style === 'waterTown') return 12.4;
      if (this.city.style === 'lake' || this.city.style === 'coast') return 14.6;
      return 16.5;
    };

    SceneRenderer.prototype.faceColor = function faceColor(base, normal) {
      const dot = Math.max(0, this._dot(normal, this.lightDir));
      const light = this.ambient + (1 - this.ambient) * dot * 0.92;
      let c = $.shade(base, (light - 0.76) * 0.62);
      c = $.mixRgb(c, this.lightTint, 0.13);
      if (this.night > 0.02) c = $.mix(c, '#1a2238', this.night * 0.3);
      return c;
    };

    SceneRenderer.prototype._rot = function _rot(cx, cz, rot, lx, lz) {
      const cos = Math.cos(rot);
      const sin = Math.sin(rot);
      return { x: cx + lx * cos - lz * sin, z: cz + lx * sin + lz * cos };
    };

    SceneRenderer.prototype._point = function _point(cx, cz, rot, lx, y, lz) {
      const p = this._rot(cx, cz, rot, lx, lz);
      return { x: p.x, y, z: p.z };
    };

    SceneRenderer.prototype.addBox = function addBox(el, cx, baseY, cz, w, h, d, color, opts) {
      const o = opts || {};
      const rot = o.rotation == null ? (el.rotation || 0) : o.rotation;
      const hw = w / 2;
      const hd = d / 2;
      const y0 = baseY;
      const y1 = baseY + h;
      const b = [
        this._rot(cx, cz, rot, -hw, -hd),
        this._rot(cx, cz, rot, hw, -hd),
        this._rot(cx, cz, rot, hw, hd),
        this._rot(cx, cz, rot, -hw, hd),
      ];
      const BP = (i) => ({ x: b[i].x, y: y0, z: b[i].z });
      const TP = (i) => ({ x: b[i].x, y: y1, z: b[i].z });
      const normalRot = (nx, nz) => {
        const cos = Math.cos(rot);
        const sin = Math.sin(rot);
        return { x: nx * cos - nz * sin, y: 0, z: nx * sin + nz * cos };
      };
      const faces = [
        { idx: [3, 2, 2, 3], normal: normalRot(0, 1), key: 'front' },
        { idx: [2, 1, 1, 2], normal: normalRot(1, 0), key: 'right' },
        { idx: [1, 0, 0, 1], normal: normalRot(0, -1), key: 'back' },
        { idx: [0, 3, 3, 0], normal: normalRot(-1, 0), key: 'left' },
      ];
      const topColor = this.faceColor($.shade(color, 0.08), { x: 0, y: 1, z: 0 });
      const bottomFace = [BP(0), BP(1), BP(2), BP(3)];
      const topFace = [TP(0), TP(1), TP(2), TP(3)];
      let faceIndex = 0;
      faces.forEach((face) => {
        const pts = [BP(face.idx[0]), BP(face.idx[1]), TP(face.idx[2]), TP(face.idx[3])];
        const center = {
          x: (pts[0].x + pts[1].x + pts[2].x + pts[3].x) / 4,
          y: (pts[0].y + pts[1].y + pts[2].y + pts[3].y) / 4,
          z: (pts[0].z + pts[1].z + pts[2].z + pts[3].z) / 4,
        };
        const toCam = { x: this.basis.pos.x - center.x, y: this.basis.pos.y - center.y, z: this.basis.pos.z - center.z };
        if (this._dot(face.normal, toCam) <= 0) { faceIndex += 1; return; }
        const fc = this.faceColor(color, face.normal);
        this.addPoly(pts, fc, {
          stroke: o.outline === false ? null : 'rgba(12,18,22,.2)',
          lineWidth: 0.6,
          elemId: el.id,
          alpha: o.alpha == null ? 1 : o.alpha,
        });
        if (o.windows !== false && !o.glass && (face.key === 'front' || face.key === 'back' || face.key === 'left' || face.key === 'right')) {
          this.addWindowGrid(el, pts, face.normal, {
            rows: o.rows, cols: o.cols, wide: o.wide, glass: o.glass, faceIndex,
            alpha: o.windowAlpha,
          });
          this.addFaceTexture(el, pts, face.normal, face.key);
        }
        faceIndex += 1;
      });
      if (o.top !== false) {
        this.addPoly(topFace, topColor, { stroke: o.outline === false ? null : 'rgba(12,18,22,.16)', lineWidth: 0.55, elemId: el.id });
      }
      if (o.door) this.addDoor(el, cx, cz, rot, w, d, o.doorColor || '#493e35');
      if (o.glass) {
        // A second, denser glazing layer on the front face.
        const pts = [BP(3), BP(2), TP(2), TP(3)];
        this.addWindowGrid(el, pts, faces[0].normal, { rows: o.glassRows || 9, cols: o.glassCols || 5, glass: true, faceIndex: 9, alpha: 0.9 });
      }
      return { top: y1, face: bottomFace, normal: faces[0].normal };
    };

    SceneRenderer.prototype.addWindowGrid = function addWindowGrid(el, face, normal, opts) {
      const o = opts || {};
      const glassy = o.glass || el.material === 'glass';
      const width = Math.hypot(face[1].x - face[0].x, face[1].z - face[0].z);
      const height = Math.abs(face[2].y - face[1].y);
      if (width < 0.5 || height < 0.55) return;
      const cols = o.cols || $.clamp(Math.floor(width / (glassy ? 0.62 : 1.02)), 2, glassy ? 8 : 5);
      const rows = o.rows || $.clamp(Math.floor(height / (glassy ? 0.68 : 1.22)), 1, 9);
      const mx = glassy ? 0.16 : 0.24;
      const my = glassy ? 0.18 : 0.26;
      const night = this.night;
      const offset = 0.018;
      const tint = this.lightTint;
      const warm = night > 0.16;
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const u0 = (c + mx) / cols;
          const u1 = (c + 1 - mx) / cols;
          const v0 = (r + my) / rows;
          const v1 = (r + 1 - my) / rows;
          const b0 = {
            x: $.lerp(face[0].x, face[1].x, u0), y: face[0].y, z: $.lerp(face[0].z, face[1].z, u0),
          };
          const b1 = {
            x: $.lerp(face[0].x, face[1].x, u1), y: face[0].y, z: $.lerp(face[0].z, face[1].z, u1),
          };
          const t0 = {
            x: $.lerp(face[3].x, face[2].x, u0), y: face[3].y, z: $.lerp(face[3].z, face[2].z, u0),
          };
          const t1 = {
            x: $.lerp(face[3].x, face[2].x, u1), y: face[3].y, z: $.lerp(face[3].z, face[2].z, u1),
          };
          const q = [
            { x: $.lerp(b0.x, t0.x, v0), y: $.lerp(b0.y, t0.y, v0), z: $.lerp(b0.z, t0.z, v0) },
            { x: $.lerp(b1.x, t1.x, v0), y: $.lerp(b1.y, t1.y, v0), z: $.lerp(b1.z, t1.z, v0) },
            { x: $.lerp(b1.x, t1.x, v1), y: $.lerp(b1.y, t1.y, v1), z: $.lerp(b1.z, t1.z, v1) },
            { x: $.lerp(b0.x, t0.x, v1), y: $.lerp(b0.y, t0.y, v1), z: $.lerp(b0.z, t0.z, v1) },
          ];
          const off = { x: normal.x * offset, y: 0, z: normal.z * offset };
          const qq = q.map((p) => ({ x: p.x + off.x, y: p.y + off.y, z: p.z + off.z }));
          const seed = ($.hash(el.id + ':' + (o.faceIndex || 0) + ':' + r + ':' + c) % 1000) / 1000;
          const lit = seed < (warm ? 0.48 : 0.06);
          let fill;
          if (lit) {
            fill = seed > 0.82 ? '#fff1c7' : '#ffd287';
          } else if (night > 0.2) {
            fill = $.mix('#1b2a3c', '#43586d', seed * 0.4);
          } else {
            fill = $.mix($.mix(el.color || this.city.palette.wall, '#4e6a78', 0.48), tint, 0.12);
          }
          this.addPoly(qq, fill, {
            stroke: night > 0.4 ? null : 'rgba(20,28,35,.22)',
            lineWidth: 0.35,
            elemId: el.id,
            alpha: lit ? 0.94 : 0.78,
          });
        }
      }
    };

    SceneRenderer.prototype.addFaceTexture = function addFaceTexture(el, face, normal, key) {
      const material = el.material || 'tile';
      if (material === 'tile' || material === 'glass') return;
      const base = el.color || this.city.palette.wall;
      const ink = $.rgba($.mix(base, '#161b1c', 0.42), 0.34);
      const off = { x: normal.x * 0.012, y: 0, z: normal.z * 0.012 };
      const at = (u, v) => {
        const b = {
          x: $.lerp(face[0].x, face[1].x, u), y: face[0].y, z: $.lerp(face[0].z, face[1].z, u),
        };
        const t = {
          x: $.lerp(face[3].x, face[2].x, u), y: face[3].y, z: $.lerp(face[3].z, face[2].z, u),
        };
        return {
          x: $.lerp(b.x, t.x, v) + off.x,
          y: $.lerp(b.y, t.y, v) + off.y,
          z: $.lerp(b.z, t.z, v) + off.z,
        };
      };
      const line = (a, b, alpha) => this.addLine(a, b, ink, 0.55, { alpha: alpha == null ? 0.24 : alpha, elemId: el.id, noHit: true });
      if (material === 'brick') {
        [0.2, 0.4, 0.6, 0.8].forEach((v) => line(at(0, v), at(1, v), 0.2));
        [0.25, 0.5, 0.75].forEach((u) => line(at(u, 0), at(u, 0.45), 0.1));
      } else if (material === 'stone') {
        [0.32, 0.66].forEach((v) => line(at(0, v), at(1, v), 0.2));
        [0.33, 0.66].forEach((u) => line(at(u, 0), at(u, 1), 0.12));
      } else if (material === 'wood') {
        for (let i = 1; i < 8; i += 1) line(at(i / 8, 0), at(i / 8, 1), 0.13);
      } else if (material === 'metal') {
        line(at(0, 0.55), at(1, 0.55), 0.22);
        line(at(0, 0.18), at(1, 0.18), 0.1);
      }
    };

    SceneRenderer.prototype.addDoor = function addDoor(el, cx, cz, rot, w, d, color) {      const hd = d / 2 + 0.022;
      const x0 = -Math.min(0.48, w * 0.16);
      const x1 = -x0;
      const y0 = 0.02;
      const y1 = Math.min(1.75, Math.max(0.9, d * 0.5));
      const p = [
        this._point(cx, cz, rot, x0, y0, hd),
        this._point(cx, cz, rot, x1, y0, hd),
        this._point(cx, cz, rot, x1, y1, hd),
        this._point(cx, cz, rot, x0, y1, hd),
      ];
      this.addPoly(p, color, { stroke: 'rgba(20,20,20,.22)', lineWidth: 0.5, elemId: el.id });
      const knob = this._point(cx, cz, rot, x1 - 0.08, y1 * 0.52, hd + 0.01);
      this.addEllipse(knob.x, knob.y, knob.z, 0.025, 0.025, '#d9bc7a', { elemId: el.id });
    };

    SceneRenderer.prototype.addPitchedRoof = function addPitchedRoof(el, cx, baseY, cz, w, d, rot, color, roofH, opts) {
      const o = opts || {};
      const over = o.overhang == null ? 0.38 : o.overhang;
      const hw = w / 2 + over;
      const hd = d / 2 + over;
      const ridgeY = baseY + roofH;
      const p = (lx, y, lz) => this._point(cx, cz, rot, lx, y, lz);
      const eFL = p(-hw, baseY, hd);
      const eFR = p(hw, baseY, hd);
      const eBL = p(-hw, baseY, -hd);
      const eBR = p(hw, baseY, -hd);
      const rL = p(-hw, ridgeY, 0);
      const rR = p(hw, ridgeY, 0);
      const front = [eFL, eFR, rR, rL];
      const back = [eBR, eBL, rL, rR];
      const roofColor = color || this.city.palette.roof;
      this.addPoly(front, this.faceColor(roofColor, this._norm({ x: 0, y: 1, z: 1 })), { stroke: 'rgba(18,22,24,.25)', lineWidth: 0.6, elemId: el.id });
      this.addPoly(back, this.faceColor(roofColor, this._norm({ x: 0, y: 1, z: -1 })), { stroke: 'rgba(18,22,24,.25)', lineWidth: 0.6, elemId: el.id });
      const gableL = [p(-w / 2, baseY, -d / 2), p(-w / 2, baseY, d / 2), p(-w / 2, ridgeY, 0)];
      const gableR = [p(w / 2, baseY, d / 2), p(w / 2, baseY, -d / 2), p(w / 2, ridgeY, 0)];
      this.addPoly(gableL, this.faceColor(o.wallColor || this.city.palette.wall, { x: -1, y: 0, z: 0 }), { elemId: el.id });
      this.addPoly(gableR, this.faceColor(o.wallColor || this.city.palette.wall, { x: 1, y: 0, z: 0 }), { elemId: el.id });
      // Tile courses: each line is an eave-to-ridge seam.
      const tileColor = $.mix(roofColor, '#1b2224', 0.35);
      const tiles = o.tiles == null ? 7 : o.tiles;
      for (let i = 1; i < tiles; i += 1) {
        const t = i / tiles;
        const lx = $.lerp(-hw, hw, t);
        this.addLine(p(lx, baseY + 0.01, hd), p(lx, ridgeY, 0), tileColor, 0.55, { alpha: 0.5, elemId: el.id, noHit: true });
        this.addLine(p(lx, ridgeY, 0), p(lx, baseY + 0.01, -hd), tileColor, 0.55, { alpha: 0.38, elemId: el.id, noHit: true });
      }
      this.addLine(p(-hw, ridgeY, 0), p(hw, ridgeY, 0), $.shade(roofColor, -0.28), 1.4, { elemId: el.id, noHit: true });
      if (o.upturned) {
        const up = roofH * 0.34;
        this.addLine(rL, p(-hw - 0.24, ridgeY + up * 0.55, 0.18), '#e9c98e', 1.1, { alpha: 0.8, elemId: el.id, noHit: true });
        this.addLine(rR, p(hw + 0.24, ridgeY + up * 0.55, 0.18), '#e9c98e', 1.1, { alpha: 0.8, elemId: el.id, noHit: true });
        this.addLine(rL, p(-hw - 0.18, ridgeY + up * 0.42, -0.18), '#e9c98e', 0.9, { alpha: 0.6, elemId: el.id, noHit: true });
        this.addLine(rR, p(hw + 0.18, ridgeY + up * 0.42, -0.18), '#e9c98e', 0.9, { alpha: 0.6, elemId: el.id, noHit: true });
      }
    };

    SceneRenderer.prototype.addTextSprite = function addTextSprite(x, y, z, text, color, size, opts) {
      const p = this.project({ x, y, z });
      if (!p) return;
      const fs = size || 12;
      this.primitives.push({
        kind: 'sprite', x: p.x, bottom: p.y, w: 0, h: 0, depth: p.z,
        draw: (g, cx, bottom) => {
          g.font = '600 ' + fs + 'px "Microsoft YaHei", "PingFang SC", sans-serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillStyle = color || 'rgba(255,247,226,.92)';
          g.shadowColor = 'rgba(0,0,0,.35)';
          g.shadowBlur = 4;
          g.fillText(text, cx, bottom);
          g.shadowBlur = 0;
        },
        alpha: (opts && opts.alpha) == null ? 1 : opts.alpha,
        elemId: opts && opts.elemId,
      });
      if (opts && opts.elemId) this._recordHit(opts.elemId, p.x - 12, p.y - 8, p.x + 12, p.y + 8, p.z);
    };

    SceneRenderer.prototype._fillWorldPoly = function _fillWorldPoly(worldPts, fill, alpha) {
      const pts = this._screenPoints(worldPts);
      if (!pts) return;
      this.ctx.save();
      this.ctx.globalAlpha = alpha == null ? 1 : alpha;
      this.ctx.fillStyle = fill;
      this.ctx.beginPath();
      this.ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i += 1) this.ctx.lineTo(pts[i].x, pts[i].y);
      this.ctx.closePath();
      this.ctx.fill();
      this.ctx.restore();
    };

    SceneRenderer.prototype._strokeWorld = function _strokeWorld(a, b, color, width, alpha) {
      const seg = this._screenLine(a, b);
      if (!seg) return;
      this.ctx.save();
      this.ctx.globalAlpha = alpha == null ? 1 : alpha;
      this.ctx.strokeStyle = color;
      this.ctx.lineWidth = width || 1;
      this.ctx.beginPath();
      this.ctx.moveTo(seg[0].x, seg[0].y);
      this.ctx.lineTo(seg[1].x, seg[1].y);
      this.ctx.stroke();
      this.ctx.restore();
    };

    SceneRenderer.prototype.drawSky = function drawSky(ctx) {
      const w = this.width;
      const h = this.height;
      const horizon = $.clamp(this.horizonY, h * 0.08, h * 0.78);
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, this.sky.top);
      g.addColorStop(0.62, $.mix(this.sky.top, this.sky.bottom, 0.62));
      g.addColorStop(1, this.sky.bottom);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      const starAlpha = $.clamp((this.night - 0.15) / 0.75, 0, 1);
      if (starAlpha > 0.02) {
        ctx.save();
        for (let i = 0; i < this.stars.length; i += 1) {
          const s = this.stars[i];
          const tw = 0.55 + 0.45 * Math.sin(this.clock * 1.3 + s.p);
          ctx.globalAlpha = starAlpha * tw * 0.9;
          ctx.fillStyle = i % 9 === 0 ? '#ffe6b8' : '#eaf2ff';
          ctx.beginPath();
          ctx.arc(s.x * w, s.y * horizon * 0.94, s.s, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (this.night > 0.32) {
        const strength = this.city.aurora ? 1 : 0.45;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const bandTop = horizon * 0.08;
        const bandBottom = horizon * 0.42;
        const band = ctx.createLinearGradient(w * 0.05, bandTop, w * 0.9, bandBottom);
        band.addColorStop(0, 'rgba(180,196,255,0)');
        band.addColorStop(0.35, 'rgba(190,204,255,' + (0.045 * strength) + ')');
        band.addColorStop(0.65, 'rgba(220,214,255,' + (0.055 * strength) + ')');
        band.addColorStop(1, 'rgba(180,196,255,0)');
        ctx.fillStyle = band;
        ctx.beginPath();
        ctx.moveTo(w * 0.02, bandTop - 30);
        ctx.lineTo(w * 0.98, bandTop + horizon * 0.1);
        ctx.lineTo(w * 0.98, bandBottom + 30);
        ctx.lineTo(w * 0.02, bandBottom - 20);
        ctx.closePath();
        ctx.fill();
        // A dense river of faint stars along the galactic band.
        for (let i = 0; i < 130; i += 1) {
          const t = i / 130;
          const x = w * (0.04 + t * 0.92) + Math.sin(i * 7.7) * 28;
          const y = bandTop + (bandBottom - bandTop) * t + Math.sin(i * 3.1 + t * 9) * horizon * 0.055;
          ctx.globalAlpha = (0.18 + (i % 5) * 0.045) * strength;
          ctx.fillStyle = i % 11 === 0 ? '#ffe9c7' : '#e8efff';
          ctx.beginPath();
          ctx.arc(x, y, 0.55 + (i % 3) * 0.42, 0, Math.PI * 2);
          ctx.fill();
        }
        // A quiet meteor every few seconds.
        const meteor = (this.clock * 0.33) % 1;
        if (meteor < 0.055) {
          const mt = meteor / 0.055;
          const x1 = w * (0.55 + mt * 0.2);
          const y1 = horizon * (0.1 + mt * 0.08);
          const grad = ctx.createLinearGradient(x1, y1, x1 - 130, y1 + 42);
          grad.addColorStop(0, 'rgba(255,248,225,.9)');
          grad.addColorStop(1, 'rgba(255,248,225,0)');
          ctx.globalAlpha = 0.9;
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x1 - 130, y1 + 42);
          ctx.stroke();
        }
        ctx.restore();
      }

      const dayProg = $.clamp((this.hour - 6) / 12, 0, 1);
      if (this.hour > 5.2 && this.hour < 19.2) {        const sx = w * (0.08 + dayProg * 0.84);
        const sy = horizon - Math.sin(dayProg * Math.PI) * (horizon - h * 0.1);
        const glow = ctx.createRadialGradient(sx, sy, 2, sx, sy, 96);
        glow.addColorStop(0, $.rgba(this.sky.sun, 0.95));
        glow.addColorStop(0.18, $.rgba(this.sky.sun, 0.45));
        glow.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = glow;
        ctx.fillRect(sx - 120, sy - 120, 240, 240);
        ctx.beginPath();
        ctx.fillStyle = this.sky.sun;
        ctx.arc(sx, sy, 14, 0, Math.PI * 2);
        ctx.fill();
      } else if (this.night > 0.2) {
        const mp = this.hour >= 18 ? (this.hour - 18) / 8.2 : (this.hour + 6) / 8.2;
        const mx = w * (0.1 + mp * 0.8);
        const my = h * 0.08 + horizon * 0.12 * Math.sin(mp * Math.PI);
        const glow = ctx.createRadialGradient(mx, my, 2, mx, my, 54);
        glow.addColorStop(0, 'rgba(238,244,255,.9)');
        glow.addColorStop(0.24, 'rgba(220,232,255,.24)');
        glow.addColorStop(1, 'rgba(220,232,255,0)');
        ctx.fillStyle = glow;
        ctx.fillRect(mx - 70, my - 70, 140, 140);
        ctx.beginPath();
        ctx.fillStyle = '#f0f4ff';
        ctx.arc(mx, my, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.fillStyle = this.sky.bottom;
        ctx.arc(mx + 5, my - 3, 9, 0, Math.PI * 2);
        ctx.fill();
      }

      const weather = WEATHERS.find((w2) => w2.id === this.weather) || WEATHERS[0];
      const cloudiness = weather.cloud;
      const cloudTint = this.night > 0.25 ? $.mix('#6c7899', '#1a2239', this.night * 0.7) : $.mix('#ffffff', this.sky.bottom, 0.35);
      for (let i = 0; i < this.cloudSeed.length; i += 1) {
        const c = this.cloudSeed[i];
        if (c.a > cloudiness + 0.26) continue;
        const drift = (c.speed * this.clock + c.x) % 1.2;
        const x = drift * w - 80;
        const y = horizon * (0.08 + c.y * 0.74);
        const cw = c.w * w;
        const ch = c.h * h * 0.8;
        const cg = ctx.createRadialGradient(x, y, 1, x, y, cw * 0.6);
        cg.addColorStop(0, $.rgba(cloudTint, 0.24 + cloudiness * 0.26));
        cg.addColorStop(0.45, $.rgba(cloudTint, 0.12 + cloudiness * 0.16));
        cg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.ellipse(x, y, cw, ch, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    SceneRenderer.prototype.drawAurora = function drawAurora(ctx, horizon) {
      const w = this.width;
      const t = this.clock;
      const intensity = $.clamp(this.night * 1.2, 0, 1);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const ribbons = [
        { off: 0.12, amp: 0.20, a: 0.5, c1: 'rgba(58,255,166,0)', c2: 'rgba(74,255,184,.52)', c3: 'rgba(68,214,255,.16)' },
        { off: 0.27, amp: 0.17, a: 0.4, c1: 'rgba(124,98,255,0)', c2: 'rgba(133,106,255,.42)', c3: 'rgba(80,200,255,.12)' },
        { off: 0.41, amp: 0.13, a: 0.3, c1: 'rgba(56,255,196,0)', c2: 'rgba(62,238,208,.36)', c3: 'rgba(130,160,255,.08)' },
      ];
      ribbons.forEach((r, k) => {
        const baseY = horizon * (r.off + 0.02);
        const amp = horizon * r.amp;
        const grad = ctx.createLinearGradient(0, baseY - amp * 1.2, 0, baseY + amp * 1.5);
        grad.addColorStop(0, r.c1);
        grad.addColorStop(0.34, r.c2);
        grad.addColorStop(0.7, r.c3);
        grad.addColorStop(1, 'rgba(80,180,255,0)');
        ctx.fillStyle = grad;
        ctx.globalAlpha = intensity * r.a * (0.88 + 0.12 * Math.sin(t * 0.7 + k));
        ctx.beginPath();
        for (let x = -80; x <= w + 80; x += 28) {
          const y = baseY
            + Math.sin(x * 0.008 + t * 0.22 + k * 1.9) * amp * 0.42
            + Math.sin(x * 0.0032 - t * 0.13 + k) * amp * 0.32;
          if (x === -80) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        for (let x = w + 80; x >= -80; x -= 28) {
          const y = baseY + amp * (0.9 + 0.18 * Math.sin(x * 0.004 + t * 0.17 + k * 2.2));
          ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
      });
      // Bright vertical curtains give the aurora its unmistakable shape.
      ctx.globalAlpha = intensity * 0.5;
      for (let i = 0; i < 40; i += 1) {
        const x = ((i * 83.7 + Math.sin(t * 0.12 + i) * 16) % (w + 120)) - 60;
        const top = horizon * (0.08 + (i % 7) * 0.032) + Math.sin(t * 0.25 + i * 1.3) * horizon * 0.025;
        const bottom = horizon * (0.4 + (i % 5) * 0.035);
        const rg = ctx.createLinearGradient(0, top, 0, bottom);
        rg.addColorStop(0, i % 3 === 0 ? 'rgba(170,140,255,.5)' : 'rgba(80,255,184,.46)');
        rg.addColorStop(0.68, 'rgba(70,228,206,.14)');
        rg.addColorStop(1, 'rgba(70,228,206,0)');
        ctx.fillStyle = rg;
        ctx.fillRect(x, top, 1.8 + (i % 4) * 1.4, bottom - top);
      }
      // A soft green pool just above the mountains.
      const pool = ctx.createRadialGradient(w * 0.52, horizon * 0.44, 4, w * 0.52, horizon * 0.44, w * 0.4);
      pool.addColorStop(0, 'rgba(80,255,190,' + (0.12 * intensity) + ')');
      pool.addColorStop(0.5, 'rgba(60,210,190,' + (0.06 * intensity) + ')');
      pool.addColorStop(1, 'rgba(60,210,190,0)');
      ctx.globalAlpha = 1;
      ctx.fillStyle = pool;
      ctx.fillRect(0, 0, w, horizon);
      ctx.restore();
    };

    SceneRenderer.prototype.drawMountains = function drawMountains(ctx) {
      const w = this.width;
      const h = this.height;
      const terrain = this.city.terrain;
      const horizon = $.clamp(this.horizonY, h * 0.16, h * 0.8);
      const seed = $.hash(this.city.id + terrain);
      const rng = $.rng(seed);
      const phase = this.camera.yaw * 22;
      const amps = { mountain: 130, karst: 156, snow: 148, lake: 62, coast: 34, plain: 20, grass: 26, highland: 92, river: 40, waterTown: 30 };
      const ampBase = amps[terrain] || 40;
      const layers = terrain === 'coast' ? 2 : 3;
      for (let layer = 0; layer < layers; layer += 1) {
        const amp = ampBase * (0.55 + layer * 0.28);
        const baseY = horizon + 12 + layer * (h * 0.028);
        const dark = this.night > 0.2 ? $.mix(this.city.palette.nature, '#0c1524', 0.55 + layer * 0.08) : $.mix(this.city.palette.nature, this.city.palette.haze, 0.15 + layer * 0.1);
        const color = terrain === 'snow'
          ? $.mix($.mix(dark, '#dfeaf2', 0.28), this.sky.bottom, 0.12 + layer * 0.06)
          : $.mix(dark, this.sky.bottom, 0.2 + layer * 0.08);
        ctx.beginPath();
        ctx.moveTo(-60, baseY + 30);
        const step = 54;
        for (let x = -60, i = 0; x <= w + 80; x += step, i += 1) {
          const n = Math.sin((x + phase + layer * 31) * 0.017 + rng() * 1.6);
          const n2 = Math.sin((x + phase * 1.4 + layer * 17) * 0.041 + rng() * 2.4);
          const peak = (0.4 + 0.6 * Math.abs(n)) * amp + Math.abs(n2) * amp * 0.32;
          ctx.lineTo(x, baseY - peak);
        }
        ctx.lineTo(w + 80, baseY + 40);
        ctx.lineTo(w + 80, horizon + 42);
        ctx.lineTo(-60, horizon + 42);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
        if (terrain === 'snow' && layer === layers - 1) {
          ctx.save();
          ctx.globalAlpha = 0.22;
          ctx.strokeStyle = '#f4f8fb';
          ctx.lineWidth = 1.2;
          ctx.stroke();
          ctx.restore();
        }
      }
      if (terrain === 'karst') {
        // Rounded limestone towers, drawn as overlapping green-grey silhouettes.
        ctx.save();
        for (let i = 0; i < 6; i += 1) {
          const cx = (i + 0.35) / 6 * w + Math.sin(i * 2.1) * 30;
          const cw = 34 + (i % 3) * 17;
          const ch = 80 + (i % 4) * 36;
          const top = horizon - ch;
          const grad = ctx.createLinearGradient(0, top, 0, horizon + 18);
          grad.addColorStop(0, $.mix(this.city.palette.nature, '#f0f3ec', 0.18));
          grad.addColorStop(1, $.mix(this.city.palette.nature, '#142019', 0.36));
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(cx - cw, horizon + 16);
          ctx.bezierCurveTo(cx - cw * 0.9, top + ch * 0.35, cx - cw * 0.25, top - 20, cx, top + 5);
          ctx.bezierCurveTo(cx + cw * 0.3, top - 18, cx + cw * 0.95, top + ch * 0.32, cx + cw, horizon + 16);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }
      if (terrain === 'coast' || terrain === 'river' || (this.city.water && terrain === 'lake')) {
        ctx.save();
        ctx.globalAlpha = 0.5;
        const sea = ctx.createLinearGradient(0, horizon, 0, horizon + 30);
        sea.addColorStop(0, $.rgba(this.city.palette.water, 0.55));
        sea.addColorStop(1, $.rgba(this.city.palette.water, 0));
        ctx.fillStyle = sea;
        ctx.fillRect(0, horizon, w, 32);
        ctx.restore();
      }
    };

    SceneRenderer.prototype.drawGround = function drawGround(ctx) {
      const w = this.width;
      const h = this.height;
      const horizon = $.clamp(this.horizonY, h * 0.08, h * 0.82);
      const rawGround = this.city.palette.ground;
      const ground = this.night > 0.12 ? $.mix(rawGround, '#283b52', this.night * 0.55) : rawGround;
      const haze = this.night > 0.12 ? $.mix(this.city.palette.haze, '#334760', this.night * 0.6) : this.city.palette.haze;
      const g = ctx.createLinearGradient(0, horizon, 0, h);
      g.addColorStop(0, $.mix(ground, haze, 0.62));
      g.addColorStop(0.32, $.mix(ground, haze, 0.22));
      g.addColorStop(1, $.shade(ground, -0.24 - this.night * 0.12));
      ctx.fillStyle = g;
      ctx.fillRect(0, Math.max(0, horizon), w, h - Math.max(0, horizon));

      // Plaza, avenue, and a cross street are drawn in world space so they
      // recede correctly when the camera orbits.
      const plaza = [];
      for (let i = 0; i < 40; i += 1) {
        const a = (i / 40) * Math.PI * 2;
        plaza.push({ x: Math.cos(a) * 4.6, y: 0.012, z: 2.5 + Math.sin(a) * 3.9 });
      }
      this._fillWorldPoly(plaza, $.mix(ground, '#d8d2c4', 0.34), 0.75);
      this._fillWorldPoly([
        { x: -3.3, y: 0.01, z: -5.5 }, { x: 3.3, y: 0.01, z: -5.5 },
        { x: 3.9, y: 0.01, z: 13.5 }, { x: -3.9, y: 0.01, z: 13.5 },
      ], $.mix(ground, '#d7d0c2', 0.42), 0.85);
      this._fillWorldPoly([
        { x: -28, y: 0.008, z: 5.2 }, { x: 28, y: 0.008, z: 5.2 },
        { x: 28, y: 0.008, z: 8.0 }, { x: -28, y: 0.008, z: 8.0 },
      ], $.mix(ground, '#c9c1b1', 0.36), 0.7);
      // Zebra crossing on the avenue, a small sign that streets are lived in.
      for (let i = -3; i <= 3; i += 1) {
        this._fillWorldPoly([
          { x: i * 0.88 - 0.24, y: 0.016, z: 5.55 }, { x: i * 0.88 + 0.24, y: 0.016, z: 5.55 },
          { x: i * 0.88 + 0.24, y: 0.016, z: 7.65 }, { x: i * 0.88 - 0.24, y: 0.016, z: 7.65 },
        ], 'rgba(242,238,226,.32)', 0.7);
      }
      // Paving seams.
      const seam = this.night > 0.35 ? 'rgba(222,230,230,.13)' : 'rgba(255,255,255,.22)';
      for (let z = -4; z <= 13; z += 1.8) {
        this._strokeWorld({ x: -3.3, y: 0.02, z }, { x: 3.3, y: 0.02, z }, seam, 0.6, 0.6);
      }
      for (let x = -28; x <= 28; x += 2.6) {
        this._strokeWorld({ x, y: 0.018, z: 5.2 }, { x, y: 0.018, z: 8.0 }, seam, 0.55, 0.44);
      }
      // Warm tree wells and grass patches.
      const rng = $.rng($.hash(this.city.id + 'paving'));
      for (let i = 0; i < 16; i += 1) {
        const x = (rng() - 0.5) * 44;
        const z = -14 + rng() * 25;
        if (Math.abs(x) < 5 && z > -4 && z < 12) continue;
        this._fillWorldPoly([
          { x: x - 0.7, y: 0.014, z: z - 0.55 }, { x: x + 0.7, y: 0.014, z: z - 0.55 },
          { x: x + 0.7, y: 0.014, z: z + 0.55 }, { x: x - 0.7, y: 0.014, z: z + 0.55 },
        ], $.mix(ground, this.city.palette.nature, 0.48), 0.5);
      }
      if (this.city.id === 'mohe') {
        // Soft snow drifts and blue hollows make the white ground read as depth.
        for (let i = 0; i < 26; i += 1) {
          const x = (rng() - 0.5) * 48;
          const z = -15 + rng() * 27;
          if (Math.abs(x) < 4.2 && z > -3 && z < 12) continue;
          const ww = 0.8 + rng() * 2.4;
          const dd = 0.5 + rng() * 1.2;
          this._fillWorldPoly([
            { x: x - ww, y: 0.016, z: z - dd }, { x: x + ww * 0.6, y: 0.016, z: z - dd * 0.8 },
            { x: x + ww, y: 0.016, z: z + dd }, { x: x - ww * 0.7, y: 0.016, z: z + dd * 0.9 },
          ], i % 4 === 0 ? 'rgba(186,207,222,.22)' : 'rgba(248,252,255,.34)', 0.65);
        }
        // A trodden path from the station to the river.
        this._fillWorldPoly([
          { x: -1.2, y: 0.02, z: -4.8 }, { x: 1.2, y: 0.02, z: -4.8 },
          { x: 2.3, y: 0.02, z: 13.8 }, { x: -2.3, y: 0.02, z: 13.8 },
        ], 'rgba(176,198,213,.28)', 0.85);
      }
    };

    SceneRenderer.prototype.drawWater = function drawWater(ctx) {
      const w = this.width;
      const h = this.height;
      const start = this.waterStart();
      const top = this._screenPoints([
        { x: -90, y: 0.02, z: start }, { x: 90, y: 0.02, z: start },
        { x: 90, y: 0.02, z: 96 }, { x: -90, y: 0.02, z: 96 },
      ]);
      if (top) {
        const water = this.city.palette.water;
        const frozen = this.city.id === 'mohe';
        const minY = Math.min.apply(null, top.map((p) => p.y));
        const maxY = Math.max.apply(null, top.map((p) => p.y));
        const g = ctx.createLinearGradient(0, minY, 0, maxY);
        g.addColorStop(0, frozen ? $.mix('#e4f1f6', this.city.palette.haze, 0.55) : $.mix(water, this.city.palette.haze, 0.55));
        g.addColorStop(0.32, frozen ? '#c3d9e3' : water);
        g.addColorStop(1, frozen ? '#8faebf' : $.shade(water, -0.24));
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(top[0].x, top[0].y);
        for (let i = 1; i < top.length; i += 1) ctx.lineTo(top[i].x, top[i].y);
        ctx.closePath();
        ctx.fillStyle = g;
        ctx.fill();
        ctx.restore();
        if (frozen) {
          for (let i = 0; i < 9; i += 1) {
            const z = start + 2 + i * 3.4;
            const x = -40 + ((i * 13) % 70);
            this._strokeWorld({ x, y: 0.03, z }, { x: x + 9 + (i % 4), y: 0.03, z: z + 1.4 }, 'rgba(246,252,255,.42)', 0.9, 0.6);
          }
          for (let i = 0; i < 7; i += 1) {
            const x = -25 + i * 8.4;
            const z = start + 4 + (i % 5) * 3.1;
            this._fillWorldPoly([
              { x: x - 1.4, y: 0.028, z: z - 0.5 }, { x: x + 1.2, y: 0.028, z: z - 0.3 },
              { x: x + 1.5, y: 0.028, z: z + 0.7 }, { x: x - 1.1, y: 0.028, z: z + 0.5 },
            ], 'rgba(246,252,255,.3)', 0.8);
          }
        }
      }
      const lane = this.night > 0.35 ? 'rgba(190,220,232,.28)' : 'rgba(255,255,255,.34)';
      for (let z = start + 1; z < 50; z += 2.3) {
        const x = -55 + ((z * 17) % 11);
        this._strokeWorld({ x, y: 0.025, z }, { x: x + 10 + (z % 5), y: 0.025, z: z + 0.3 }, lane, 0.8, 0.35 + ((z % 3) * 0.06));
      }
      // Shore line.
      this._strokeWorld({ x: -70, y: 0.035, z: start }, { x: 70, y: 0.035, z: start }, $.mix(this.city.palette.ground, '#f0ead9', 0.55), 2.4, 0.8);
      // Sun / moon column on the water.
      const dayProg = $.clamp((this.hour - 6) / 12, 0, 1);
      if (this.hour > 5.5 && this.hour < 19.4) {
        const sx = this.width * (0.08 + dayProg * 0.84);
        const r = ctx.createLinearGradient(sx - 38, 0, sx + 38, 0);
        r.addColorStop(0, 'rgba(255,240,200,0)');
        r.addColorStop(0.5, 'rgba(255,238,194,.19)');
        r.addColorStop(1, 'rgba(255,240,200,0)');
        ctx.save();
        ctx.fillStyle = r;
        ctx.fillRect(sx - 38, this.horizonY, 76, h - this.horizonY);
        ctx.restore();
      }
      if (this.night > 0.3) {
        ctx.save();
        for (let i = 0; i < 5; i += 1) {
          const x = 18 + i * 17 + Math.sin(i * 4.2) * 42;
          const rg = ctx.createLinearGradient(x - 18, 0, x + 18, 0);
          rg.addColorStop(0, 'rgba(255,208,134,0)');
          rg.addColorStop(0.5, 'rgba(255,208,134,.12)');
          rg.addColorStop(1, 'rgba(255,208,134,0)');
          ctx.fillStyle = rg;
          ctx.fillRect(x - 18, this.horizonY + 20, 36, h - this.horizonY);
        }
        ctx.restore();
      }
    };

    SceneRenderer.prototype.drawShadows = function drawShadows(ctx) {
      if (this.night > 0.86) return;
      const weather = WEATHERS.find((w) => w.id === this.weather) || WEATHERS[0];
      const density = 1 - weather.cloud * 0.63;
      const sy = Math.max(0.2, this.lightDir.y);
      const ox = (-this.lightDir.x / sy) * 0.55;
      const oz = (-this.lightDir.z / sy) * 0.55;
      const strength = (0.13 + (1 - this.night) * 0.16) * density;
      for (let i = 0; i < this.elements.length; i += 1) {
        const el = this.elements[i];
        const dim = DIM[el.type];
        if (!dim) continue;
        if (el.type === 'bird' || el.type === 'flag') continue;
        if (this.city.water && el.z > this.waterStart() - 1.2 && el.type !== 'pier') continue;
        if (el.z > 13 && !this.city.water) continue;
        const s = el.scale || 1;
        const ew = dim.w * s * 0.52;
        const ed = dim.d * s * 0.52;
        const height = dim.h * s;
        const ofx = ox * height * 0.5;
        const ofz = oz * height * 0.5;
        const rot = el.rotation || 0;
        const pts = [
          this._point(el.x + ofx, el.z + ofz, rot, -ew, 0.018, -ed),
          this._point(el.x + ofx, el.z + ofz, rot, ew, 0.018, -ed),
          this._point(el.x + ofx, el.z + ofz, rot, ew, 0.018, ed),
          this._point(el.x + ofx, el.z + ofz, rot, -ew, 0.018, ed),
        ];
        this._fillWorldPoly(pts, 'rgba(20,28,32,' + strength.toFixed(3) + ')', 1);
        if (height > 5) {
          const longPts = pts.map((p) => ({ x: el.x + (p.x - el.x) * 1.5, y: p.y, z: el.z + (p.z - el.z) * 1.5 }));
          this._fillWorldPoly(longPts, 'rgba(20,28,32,' + (strength * 0.35).toFixed(3) + ')', 1);
        }
      }
    };

    SceneRenderer.prototype.drawSceneElements = function drawSceneElements(ctx) {
      for (let i = 0; i < this.elements.length; i += 1) {
        const el = this.elements[i];
        this.drawElement(el);
      }
    };

    SceneRenderer.prototype.drawElement = function drawElement(el) {
      switch (el.type) {
        case 'glassTower': this.drawGlassTower(el); break;
        case 'tower': this.drawTower(el); break;
        case 'house': this.drawHouse(el); break;
        case 'shop': this.drawShop(el); break;
        case 'pagoda': this.drawPagoda(el); break;
        case 'temple': this.drawTemple(el); break;
        case 'courtyard': this.drawCourtyard(el); break;
        case 'dome': this.drawDome(el); break;
        case 'lighthouse': this.drawLighthouse(el); break;
        case 'wall': this.drawWall(el); break;
        case 'bridge': this.drawBridge(el); break;
        case 'stiltHouse': this.drawStiltHouse(el); break;
        case 'yurt': this.drawYurt(el); break;
        case 'station': this.drawStation(el); break;
        case 'dogSled': this.drawDogSled(el); break;
        case 'mailbox': this.drawMailbox(el); break;
        case 'palace': this.drawPalace(el); break;
        case 'arch': this.drawArch(el); break;
        case 'karst': this.drawKarst(el); break;
        case 'tree': this.drawTree(el); break;
        case 'pine': this.drawPine(el); break;
        case 'willow': this.drawWillow(el); break;
        case 'palm': this.drawPalm(el); break;
        case 'bamboo': this.drawBamboo(el); break;
        case 'flower': this.drawFlower(el); break;
        case 'rock': this.drawRock(el); break;
        case 'person': this.drawPerson(el, false); break;
        case 'child': this.drawPerson(el, true); break;
        case 'panda': this.drawPanda(el); break;
        case 'cat': this.drawAnimal(el, 'cat'); break;
        case 'dog': this.drawAnimal(el, 'dog'); break;
        case 'bird': this.drawBird(el); break;
        case 'boat': this.drawBoat(el); break;
        case 'car': this.drawCar(el); break;
        case 'bus': this.drawBus(el); break;
        case 'bike': this.drawBike(el); break;
        case 'lamp': this.drawLamp(el); break;
        case 'bench': this.drawBench(el); break;
        case 'stall': this.drawStall(el); break;
        case 'lantern': this.drawLantern(el); break;
        case 'flag': this.drawFlag(el); break;
        case 'sign': this.drawSign(el); break;
        case 'fountain': this.drawFountain(el); break;
        case 'photoFrame': this.drawPhotoFrame(el); break;
        case 'pier': this.drawPier(el); break;
        default: this.drawHouse(el); break;
      }
    };

    SceneRenderer.prototype.roofColor = function roofColor() {
      if (this.city.buildings === 'redRoof') return '#a94e3f';
      if (this.city.buildings === 'snow') return '#69747e';
      if (this.city.buildings === 'glass') return '#48545f';
      return this.city.palette.roof;
    };

    SceneRenderer.prototype.wallColor = function wallColor(el) {
      return el.color || this.city.palette.wall;
    };

    SceneRenderer.prototype.drawGlassTower = function drawGlassTower(el) {
      const s = el.scale || 1;
      const dim = DIM.glassTower;
      const h = dim.h * s * (0.88 + (el.variant % 3) * 0.1);
      const w = dim.w * s;
      const d = dim.d * s;
      const wall = this.wallColor(el);
      const glass = $.mix(wall, '#5d8fa3', 0.58);
      const podium = this.addBox(el, el.x, 0, el.z, w * 1.35, 1.5, d * 1.35, $.shade(wall, -0.16), { rows: 2, cols: 4, windows: true, top: true });
      const shaft = this.addBox(el, el.x, 1.5, el.z, w, h, d, glass, {
        glass: true, glassRows: 9, glassCols: 5, outline: true, top: false,
        windowAlpha: 0.92,
      });
      const topY = 1.5 + h;
      const crown = this.addBox(el, el.x, topY, el.z, w * 0.72, 0.9 * s, d * 0.72, $.shade(glass, -0.12), { windows: false, top: true });
      this.addBox(el, el.x, topY + 0.9 * s, el.z, w * 0.42, 0.5 * s, d * 0.42, $.shade(wall, 0.12), { windows: false, top: true });
      const spireTop = topY + 1.4 * s + 2.2 * s;
      this.addLine({ x: el.x, y: topY + 1.4 * s, z: el.z }, { x: el.x, y: spireTop, z: el.z }, '#c4d4d9', 1.1, { elemId: el.id, noHit: true });
      this.addEllipse(el.x, spireTop, el.z, 0.09, 0.09, '#ffb27a', { elemId: el.id, alpha: 0.9 });
      if (this.night > 0.35) {
        this.addEllipse(el.x, topY + 0.4, el.z, w * 0.8, 0.38, 'rgba(255,212,138,.18)', { elemId: el.id, alpha: 0.7 });
        this.addTextSprite(el.x, topY + 1.9, el.z, el.name || '云顶', 'rgba(255,230,176,.78)', 10, { elemId: el.id });
      }
      // Rooftop garden for a human detail.
      this.addSprite(el.x + w * 0.28, topY + 1.25, el.z + d * 0.2, 0.75, 0.65, (g, cx, bottom, sw, sh) => {
        g.fillStyle = this.city.palette.nature;
        g.beginPath();
        g.arc(cx, bottom - sh * 0.4, sw * 0.34, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#526b45';
        g.fillRect(cx - sw * 0.25, bottom - sh * 0.2, sw * 0.5, sh * 0.2);
      }, { elemId: el.id, alpha: 0.9 });
      return shaft;
    };

    SceneRenderer.prototype.drawTower = function drawTower(el) {
      const s = el.scale || 1;
      const dim = DIM.tower;
      const h = dim.h * s * (0.84 + (el.variant % 3) * 0.1);
      const w = dim.w * s;
      const d = dim.d * s;
      const wall = this.wallColor(el);
      this.addBox(el, el.x, 0, el.z, w * 1.45, 1.2, d * 1.45, $.shade(wall, -0.2), { rows: 1, cols: 3, windows: false, top: true });
      this.addBox(el, el.x, 1.2, el.z, w, h * 0.68, d, $.mix(wall, '#9aa9ae', 0.32), { rows: 5, cols: 4, top: false });
      const midY = 1.2 + h * 0.68;
      this.addBox(el, el.x, midY, el.z, w * 1.16, 0.34, d * 1.16, '#d2b47a', { windows: false, top: true });
      this.addBox(el, el.x, midY + 0.34, el.z, w * 0.76, h * 0.25, d * 0.76, $.mix(wall, '#718b98', 0.35), { rows: 3, cols: 3, top: false });
      const topY = midY + 0.34 + h * 0.25;
      this.addBox(el, el.x, topY, el.z, w * 0.46, h * 0.12, d * 0.46, '#d9c18e', { windows: false, top: true });
      this.addLine({ x: el.x, y: topY + h * 0.12, z: el.z }, { x: el.x, y: topY + h * 0.12 + 2.6 * s, z: el.z }, '#b8c6ca', 1.1, { elemId: el.id, noHit: true });
      this.addEllipse(el.x, topY + h * 0.12 + 2.6 * s, el.z, 0.09, 0.09, '#ffb27a', { elemId: el.id });
      this.addTextSprite(el.x, topY + 0.8, el.z, el.name || '城市高塔', 'rgba(255,233,190,.8)', 10, { elemId: el.id });
    };

    SceneRenderer.prototype.drawHouse = function drawHouse(el) {
      const s = el.scale || 1;
      const dim = DIM.house;
      const two = el.variant === 2;
      const h = dim.h * s * (two ? 1.36 : 1);
      const w = dim.w * s;
      const d = dim.d * s;
      const wall = this.wallColor(el);
      const roof = this.roofColor();
      this.addBox(el, el.x, 0.02, el.z, w, h, d, wall, {
        rows: two ? 3 : 2, cols: two ? 3 : 3, door: true, doorColor: '#4a3b30',
        windowAlpha: 0.88,
      });
      this.addPitchedRoof(el, el.x, h, el.z, w, d, el.rotation || 0, roof, 1.15 * s, {
        wallColor: wall, upturned: this.city.style === 'canal' || this.city.style === 'lake', tiles: 8,
      });
      const topY = h + 1.15 * s;
      if (el.variant === 1) {
        this.addBox(el, el.x + w * 0.3, topY - 0.7 * s, el.z - d * 0.1, 0.38 * s, 1.1 * s, 0.38 * s, '#7e6752', { windows: false });
      }
      // A warm doorway light.
      if (this.night > 0.24) {
        this.addSprite(el.x, 1.55 * s, el.z + d / 2 + 0.04, 0.38, 0.42, (g, cx, bottom, sw, sh) => {
          const grad = g.createRadialGradient(cx, bottom - sh * 0.3, 1, cx, bottom - sh * 0.3, sh);
          grad.addColorStop(0, 'rgba(255,221,145,.5)');
          grad.addColorStop(1, 'rgba(255,221,145,0)');
          g.fillStyle = grad;
          g.fillRect(cx - sh, bottom - sh * 1.3, sh * 2, sh * 1.4);
        }, { elemId: el.id, alpha: 0.8 });
      }
      return el;
    };

    SceneRenderer.prototype.drawShop = function drawShop(el) {
      const s = el.scale || 1;
      const dim = DIM.shop;
      const h = dim.h * s;
      const w = dim.w * s;
      const d = dim.d * s;
      const wall = this.wallColor(el);
      const roof = this.roofColor();
      const accent = this.city.palette.accent;
      this.addBox(el, el.x, 0.02, el.z, w, h, d, wall, {
        rows: 1, cols: 2, door: true, doorColor: '#5a4433', windowAlpha: 0.9,
      });
      this.addPitchedRoof(el, el.x, h, el.z, w, d, el.rotation || 0, roof, 0.85 * s, { wallColor: wall, tiles: 7 });
      const frontZ = d / 2 + 0.04;
      // Striped awning.
      const stripes = 5;
      for (let i = 0; i < stripes; i += 1) {
        const x0 = -w * 0.44 + (i / stripes) * w * 0.88;
        const x1 = -w * 0.44 + ((i + 1) / stripes) * w * 0.88;
        const p = [
          this._point(el.x, el.z, el.rotation || 0, x0, h - 0.24 * s, frontZ),
          this._point(el.x, el.z, el.rotation || 0, x1, h - 0.24 * s, frontZ),
          this._point(el.x, el.z, el.rotation || 0, x1, h - 0.62 * s, frontZ + 0.9 * s),
          this._point(el.x, el.z, el.rotation || 0, x0, h - 0.62 * s, frontZ + 0.9 * s),
        ];
        this.addPoly(p, i % 2 ? '#efe1c6' : accent, { alpha: 0.9, elemId: el.id, stroke: 'rgba(40,30,20,.16)', lineWidth: 0.4 });
      }
      // Hanging sign, brought forward so it reads against the awning.
      const sign = el.name || (el.variant % 2 ? '茶铺' : '小馆');
      const signSpot = this._point(el.x, el.z, el.rotation || 0, 0, 0, frontZ + 0.68 * s);
      this.addBox(el, signSpot.x, h + 0.18 * s, signSpot.z, 1.55 * s, 0.42 * s, 0.09, '#3e3329', { rotation: el.rotation || 0, windows: false, outline: false });
      this.addTextSprite(signSpot.x, h + 0.4 * s, signSpot.z + 0.06, sign, '#f6dfb3', 11, { elemId: el.id });
      this.addBox(el, el.x - w * 0.42, 0.02, el.z + d * 0.2, 0.9 * s, 0.48 * s, 0.9 * s, '#7c5b41', { windows: false });
      this.addBox(el, el.x - w * 0.42, 0.02, el.z + d * 0.2 + 1.0 * s, 0.65 * s, 0.42 * s, 0.65 * s, '#8f6d4e', { windows: false });
      if (this.night > 0.2) {
        this.addEllipse(el.x, 0.06, el.z + d * 0.2 + 1.0 * s, 0.7 * s, 0.4 * s, 'rgba(255,214,145,.12)', { elemId: el.id });
      }
    };

    SceneRenderer.prototype.drawPagoda = function drawPagoda(el) {
      const s = el.scale || 1;
      const dim = DIM.pagoda;
      const baseH = 0.5 * s;
      const body = this.city.buildings === 'redRoof' ? '#d8c8ae' : this.city.palette.wall;
      const roof = this.roofColor();
      this.addBox(el, el.x, 0, el.z, dim.w * 1.3 * s, baseH, dim.d * 1.3 * s, '#b4aa96', { windows: false, top: true });
      let y = baseH;
      let tw = dim.w * s;
      const tiers = 5;
      const tierH = (dim.h * s) / tiers;
      for (let i = 0; i < tiers; i += 1) {
        this.addBox(el, el.x, y, el.z, tw, tierH, tw, body, { rows: 1, cols: 2, windows: i < 2, door: i === 0, outline: true });
        const roofH = tierH * 0.62;
        this.addPitchedRoof(el, el.x, y + tierH, el.z, tw, tw, el.rotation || 0, roof, roofH, {
          wallColor: body, upturned: true, tiles: 4, overhang: 0.5 * s,
        });
        y += tierH + roofH * 0.62;
        tw *= 0.84;
      }
      this.addLine({ x: el.x, y, z: el.z }, { x: el.x, y: y + 1.8 * s, z: el.z }, '#c9b77f', 1.4, { elemId: el.id, noHit: true });
      this.addEllipse(el.x, y + 1.9 * s, el.z, 0.18 * s, 0.24 * s, '#e8c87e', { elemId: el.id, glow: 'rgba(255,216,140,.5)' });
      if (this.night > 0.2) {
        for (let i = 0; i < 3; i += 1) {
          this.addEllipse(el.x + (i - 1) * tw * 0.9, y - 1.1, el.z + tw * 0.3, 0.1, 0.14, 'rgba(255,198,108,.8)', { elemId: el.id });
        }
      }
      this.addTextSprite(el.x, y + 2.6 * s, el.z, el.name || '古塔', 'rgba(255,240,206,.9)', 11, { elemId: el.id });
    };

    SceneRenderer.prototype.drawTemple = function drawTemple(el) {
      const s = el.scale || 1;
      const dim = DIM.temple;
      const wall = el.color || this.city.palette.accent;
      const gold = '#c9a45d';
      const w = dim.w * s;
      const d = dim.d * s;
      this.addBox(el, el.x, 0, el.z, w * 1.24, 0.55 * s, d * 1.24, '#b7ab96', { windows: false, top: true });
      this.addBox(el, el.x, 0.55, el.z, w, 2.35 * s, d, wall, { rows: 2, cols: 3, door: true, doorColor: '#51352a', outline: true });
      // Veranda pillars.
      for (let i = -2; i <= 2; i += 1) {
        this.addBox(el, el.x, 0.55, el.z + d / 2 + 0.45, 0.16 * s, 2.2 * s, 0.16 * s, '#6f2e28', { windows: false });
      }
      this.addPitchedRoof(el, el.x, 2.9 * s, el.z, w * 1.16, d * 1.16, el.rotation || 0, gold, 1.3 * s, {
        wallColor: wall, upturned: true, tiles: 9, overhang: 0.8 * s,
      });
      this.addBox(el, el.x, 3.85 * s, el.z, w * 0.62, 0.42 * s, d * 0.5, '#7f3430', { windows: false, top: false });
      this.addPitchedRoof(el, el.x, 4.27 * s, el.z, w * 0.72, d * 0.6, el.rotation || 0, gold, 0.8 * s, { wallColor: wall, upturned: true, tiles: 6 });
      this.addLine({ x: el.x - 2.1 * s, y: 0.55, z: el.z + d / 2 + 1.25 }, { x: el.x - 2.1 * s, y: 0.55, z: el.z + d / 2 + 2.1 }, '#8b8172', 2.2, { elemId: el.id, noHit: true });
      this.addTextSprite(el.x, 5.2 * s, el.z + d * 0.3, el.name || '殿宇', 'rgba(255,231,178,.92)', 12, { elemId: el.id });
    };

    SceneRenderer.prototype.drawCourtyard = function drawCourtyard(el) {
      const s = el.scale || 1;
      const dim = DIM.courtyard;
      const w = dim.w * s;
      const d = dim.d * s;
      const wall = this.city.palette.wall;
      const roof = this.roofColor();
      const rot = el.rotation || 0;
      // Four low walls.
      this.addBox(el, el.x, 0, el.z - d / 2, w, 1.55 * s, 0.28 * s, wall, { windows: false, top: true });
      this.addBox(el, el.x, 0, el.z + d / 2, w, 1.55 * s, 0.28 * s, wall, { windows: false, top: true });
      this.addBox(el, el.x - w / 2, 0, el.z, 0.28 * s, 1.55 * s, d, wall, { windows: false, top: true });
      this.addBox(el, el.x + w / 2, 0, el.z, 0.28 * s, 1.55 * s, d, wall, { windows: false, top: true });
      // Inner hall.
      this.addBox(el, el.x, 0.02, el.z - d * 0.12, w * 0.62, 2.6 * s, d * 0.46, wall, { rows: 2, cols: 3, door: true, doorColor: '#4a3528' });
      this.addPitchedRoof(el, el.x, 2.62 * s, el.z - d * 0.12, w * 0.62, d * 0.46, rot, roof, 0.9 * s, { wallColor: wall, tiles: 7 });
      // Gate.
      this.addBox(el, el.x, 0, el.z + d / 2, 2.2 * s, 2.1 * s, 0.38 * s, '#7d3d32', { windows: false, door: true, doorColor: '#3f2a22' });
      this.addPitchedRoof(el, el.x, 2.1 * s, el.z + d / 2, 2.4 * s, 0.7 * s, rot, roof, 0.5 * s, { wallColor: wall, upturned: true, tiles: 4 });
      // Stone path.
      this._fillWorldPoly([
        this._point(el.x, el.z, rot, -0.75, 0.02, d * 0.15),
        this._point(el.x, el.z, rot, 0.75, 0.02, d * 0.15),
        this._point(el.x, el.z, rot, 0.75, 0.02, d * 0.5),
        this._point(el.x, el.z, rot, -0.75, 0.02, d * 0.5),
      ], 'rgba(225,214,190,.55)', 0.7);
      this.addTextSprite(el.x, 2.2 * s, el.z + d / 2 + 0.2, el.name || '院落', 'rgba(255,226,170,.9)', 11, { elemId: el.id });
    };

    SceneRenderer.prototype.drawDome = function drawDome(el) {
      const s = el.scale || 1;
      const dim = DIM.dome;
      const w = dim.w * s;
      const d = dim.d * s;
      const wall = this.wallColor(el);
      const dome = this.city.buildings === 'snow' ? '#7a8b92' : '#7d9b8e';
      this.addBox(el, el.x, 0, el.z, w, 2.8 * s, d, wall, { rows: 2, cols: 3, door: true, doorColor: '#4c3729', outline: true });
      const baseY = 2.8 * s;
      this.addEllipse(el.x, baseY + 0.2 * s, el.z, w * 0.62, w * 0.3, $.shade(dome, -0.16), { elemId: el.id });
      this.addEllipse(el.x, baseY + 0.65 * s, el.z, w * 0.55, w * 0.42, dome, { elemId: el.id, stroke: 'rgba(20,25,30,.2)' });
      this.addEllipse(el.x, baseY + 1.12 * s, el.z, w * 0.38, w * 0.36, $.shade(dome, 0.1), { elemId: el.id });
      this.addEllipse(el.x, baseY + 1.5 * s, el.z, w * 0.18, w * 0.3, $.shade(dome, 0.18), { elemId: el.id });
      this.addLine({ x: el.x, y: baseY + 1.7 * s, z: el.z }, { x: el.x, y: baseY + 2.5 * s, z: el.z }, '#d8c18a', 1.1, { elemId: el.id, noHit: true });
      this.addLine({ x: el.x - 0.28 * s, y: baseY + 2.1 * s, z: el.z }, { x: el.x + 0.28 * s, y: baseY + 2.1 * s, z: el.z }, '#d8c18a', 1.1, { elemId: el.id, noHit: true });
      this.addEllipse(el.x, baseY + 2.55 * s, el.z, 0.08, 0.08, '#e8c87e', { elemId: el.id });
      this.addTextSprite(el.x, baseY + 1.9 * s, el.z + d * 0.3, el.name || '穹顶', 'rgba(255,236,194,.9)', 11, { elemId: el.id });
    };

    SceneRenderer.prototype.drawLighthouse = function drawLighthouse(el) {
      const s = el.scale || 1;
      const dim = DIM.lighthouse;
      const w = dim.w * s;
      const h = dim.h * s;
      const wall = el.color || '#e9e1d2';
      const red = '#b64f3e';
      this.addBox(el, el.x, 0, el.z, w * 1.7, 0.7, w * 1.7, '#8f8875', { windows: false });
      const bands = 5;
      for (let i = 0; i < bands; i += 1) {
        const bw = w * (1.45 - i * 0.2);
        this.addBox(el, el.x, 0.7 + i * (h / bands), el.z, bw, h / bands, bw, i % 2 ? wall : red, { windows: false, outline: true });
      }
      const top = 0.7 + h;
      this.addBox(el, el.x, top, el.z, w * 0.95, 0.22, w * 0.95, '#4f5555', { windows: false });
      this.addBox(el, el.x, top + 0.22, el.z, w * 0.7, 0.7 * s, w * 0.7, '#f2c479', { windows: false, outline: true });
      this.addPitchedRoof(el, el.x, top + 0.92 * s, el.z, w * 0.82, w * 0.82, el.rotation || 0, '#6d4b3c', 0.5 * s, { tiles: 4 });
      this.addEllipse(el.x, top + 0.58 * s, el.z, 0.2 * s, 0.2 * s, '#ffe0a0', { elemId: el.id, glow: 'rgba(255,220,150,.9)' });
      if (this.night > 0.25) {
        const beam = [
          { x: el.x, y: top + 0.58, z: el.z },
          { x: el.x + 9, y: top + 1.8, z: el.z + 2.5 },
          { x: el.x + 9, y: top + 0.2, z: el.z + 2.5 },
        ];
        this.addPoly(beam, 'rgba(255,225,165,.09)', { alpha: 0.85, elemId: el.id, noHit: true });
        const beam2 = [
          { x: el.x, y: top + 0.58, z: el.z },
          { x: el.x - 8, y: top + 1.5, z: el.z - 3.5 },
          { x: el.x - 8, y: top + 0.2, z: el.z - 3.5 },
        ];
        this.addPoly(beam2, 'rgba(255,225,165,.06)', { alpha: 0.65, elemId: el.id, noHit: true });
      }
      this.addTextSprite(el.x, top + 1.5 * s, el.z, el.name || '灯塔', 'rgba(255,236,194,.9)', 11, { elemId: el.id });
    };

    SceneRenderer.prototype.drawWall = function drawWall(el) {
      const s = el.scale || 1;
      const dim = DIM.wall;
      const w = dim.w * s;
      const h = dim.h * s;
      const d = dim.d * s;
      const rot = el.rotation || 0;
      const stone = el.color ? $.mix(el.color, '#a99b83', 0.4) : '#9d907a';
      this.addBox(el, el.x, 0, el.z, w, h, d, stone, { windows: false, outline: true });
      for (let i = -5; i <= 5; i += 1) {
        const lx = i * (w / 11);
        this.addBox(el, this._point(el.x, el.z, rot, lx, 0, 0).x, h, this._point(el.x, el.z, rot, lx, 0, 0).z, w / 16, 0.55 * s, d * 1.05, $.shade(stone, -0.1), { rotation: rot, windows: false });
      }
      // Gate tower.
      this.addBox(el, el.x, 0, el.z, w * 0.16, h * 1.55, d * 1.2, $.shade(stone, -0.12), { rows: 2, cols: 2, windows: true });
      this.addPitchedRoof(el, el.x, h * 1.55, el.z, w * 0.2, d * 1.3, rot, this.roofColor(), 0.8 * s, { wallColor: stone, upturned: true, tiles: 5 });
      this.addTextSprite(el.x, h * 2.5, el.z, el.name || '城墙', 'rgba(255,232,184,.88)', 11, { elemId: el.id });
    };

    SceneRenderer.prototype.drawBridge = function drawBridge(el) {
      const s = el.scale || 1;
      const dim = DIM.bridge;
      const w = dim.w * s;
      const d = dim.d * s;
      const rot = el.rotation || 0;
      const stone = el.color ? $.mix(el.color, '#c4bbaa', 0.4) : '#b7ad9a';
      this.addBox(el, el.x, 0.95, el.z, w, 0.36, d, stone, { windows: false, outline: true });
      // Arch supports.
      for (let i = -1; i <= 1; i += 1) {
        const lx = i * w * 0.3;
        const p = this._point(el.x, el.z, rot, lx, 0, 0);
        this.addBox(el, p.x, 0, p.z, 0.65 * s, 1.15, d * 1.02, $.shade(stone, -0.14), { rotation: rot, windows: false });
      }
      // Railings.
      this.addBox(el, this._point(el.x, el.z, rot, 0, 0, d / 2).x, 1.3, this._point(el.x, el.z, rot, 0, 0, d / 2).z, w, 0.7, 0.16, $.shade(stone, 0.14), { rotation: rot, windows: false, outline: false });
      this.addBox(el, this._point(el.x, el.z, rot, 0, 0, -d / 2).x, 1.3, this._point(el.x, el.z, rot, 0, 0, -d / 2).z, w, 0.7, 0.16, $.shade(stone, 0.14), { rotation: rot, windows: false, outline: false });
      for (let i = -4; i <= 4; i += 1) {
        const lx = i * (w / 9);
        const p = this._point(el.x, el.z, rot, lx, 0, d / 2);
        this.addBox(el, p.x, 1.3, p.z, 0.16, 0.95, 0.2, $.shade(stone, -0.2), { rotation: rot, windows: false });
      }
      this.addTextSprite(el.x, 2.25 * s, el.z, el.name || '石桥', 'rgba(255,235,196,.88)', 11, { elemId: el.id });
    };

    SceneRenderer.prototype.drawStiltHouse = function drawStiltHouse(el) {
      const s = el.scale || 1;
      const dim = DIM.stiltHouse;
      const w = dim.w * s;
      const d = dim.d * s;
      const wall = this.wallColor(el);
      const wood = '#7a5d43';
      const rot = el.rotation || 0;
      for (let i = -1; i <= 1; i += 2) {
        for (let j = -1; j <= 1; j += 2) {
          const p = this._point(el.x, el.z, rot, i * w * 0.4, 0, j * d * 0.36);
          this.addBox(el, p.x, 0, p.z, 0.18 * s, 1.45 * s, 0.18 * s, wood, { rotation: rot, windows: false, outline: false });
        }
      }
      this.addBox(el, el.x, 1.4 * s, el.z, w, 0.18 * s, d, wood, { windows: false });
      this.addBox(el, el.x, 1.58 * s, el.z, w * 0.88, 2.2 * s, d * 0.82, wall, { rows: 2, cols: 2, door: true, doorColor: '#4e392c' });
      this.addPitchedRoof(el, el.x, 3.78 * s, el.z, w * 0.9, d * 0.86, rot, this.roofColor(), 0.9 * s, { wallColor: wall, upturned: true, tiles: 6 });
      // Balcony rail.
      const bz = d * 0.48;
      this.addBox(el, this._point(el.x, el.z, rot, 0, 0, bz).x, 1.58 * s, this._point(el.x, el.z, rot, 0, 0, bz).z, w * 0.92, 0.6, 0.1, wood, { rotation: rot, windows: false, outline: false });
      this.addTextSprite(el.x, 4.9 * s, el.z, el.name || '吊脚楼', 'rgba(255,232,190,.86)', 11, { elemId: el.id });
    };

    SceneRenderer.prototype.drawYurt = function drawYurt(el) {
      const s = el.scale || 1;
      const dim = DIM.yurt;
      const w = dim.w * s;
      const d = dim.d * s;
      const wall = el.color || '#e9dfc9';
      this.addBox(el, el.x, 0, el.z, w, 1.15 * s, d, wall, { windows: false, outline: true });
      this.addEllipse(el.x, 1.15 * s, el.z, w * 0.55, w * 0.28, $.shade(wall, -0.12), { elemId: el.id });
      this.addEllipse(el.x, 1.42 * s, el.z, w * 0.42, w * 0.3, '#d8c8ad', { elemId: el.id });
      this.addEllipse(el.x, 1.7 * s, el.z, w * 0.24, w * 0.25, '#efe6d2', { elemId: el.id });
      this.addLine({ x: el.x, y: 1.85 * s, z: el.z }, { x: el.x, y: 2.45 * s, z: el.z }, '#8f7352', 0.8, { elemId: el.id, noHit: true });
      // Door.
      const p = this._point(el.x, el.z, el.rotation || 0, 0, 0, d / 2 + 0.02);
      this.addPoly([
        { x: p.x - 0.38 * s, y: 0.02, z: p.z }, { x: p.x + 0.38 * s, y: 0.02, z: p.z },
        { x: p.x + 0.38 * s, y: 0.95 * s, z: p.z }, { x: p.x - 0.38 * s, y: 0.95 * s, z: p.z },
      ], '#6b4d38', { elemId: el.id });
      this.addTextSprite(el.x, 2.2 * s, el.z, el.name || '毡房', 'rgba(255,233,188,.88)', 11, { elemId: el.id });
    };

    SceneRenderer.prototype.drawStation = function drawStation(el) {
      const s = el.scale || 1;
      const dim = DIM.station;
      const w = dim.w * s;
      const h = dim.h * s;
      const d = dim.d * s;
      const rot = el.rotation || 0;
      const wall = el.color || '#d9c9b5';
      const roof = this.city.palette.roof;
      // Low platform and the station hall.
      this.addBox(el, el.x, 0, el.z, w * 1.16, 0.4 * s, d * 1.12, '#a9a196', { windows: false, top: true });
      this.addBox(el, el.x, 0.4 * s, el.z, w, h, d, wall, { rows: 2, cols: 5, door: true, doorColor: '#554033', windowAlpha: 0.9 });
      this.addPitchedRoof(el, el.x, 0.4 * s + h, el.z, w, d, rot, roof, 1.35 * s, {
        wallColor: wall, upturned: false, tiles: 10, overhang: 0.5 * s,
      });
      // A snow cap on the roof: two translucent white quads just above the tiles.
      const ridgeY = 0.4 * s + h + 1.35 * s;
      const hw = w / 2 + 0.5 * s;
      const hd = d / 2 + 0.5 * s;
      const p = (lx, y, lz) => this._point(el.x, el.z, rot, lx, y, lz);
      this.addPoly([p(-hw, ridgeY + 0.02, 0.02), p(hw, ridgeY + 0.02, 0.02), p(hw, 0.4 * s + h + 0.05, hd), p(-hw, 0.4 * s + h + 0.05, hd)], 'rgba(246,250,252,.72)', { elemId: el.id, alpha: 0.85 });
      this.addPoly([p(hw, ridgeY + 0.02, 0.02), p(-hw, ridgeY + 0.02, 0.02), p(-hw, 0.4 * s + h + 0.05, -hd), p(hw, 0.4 * s + h + 0.05, -hd)], 'rgba(232,241,246,.62)', { elemId: el.id, alpha: 0.8 });
      // Platform canopy.
      const cz = d / 2 + 1.5 * s;
      this.addBox(el, el.x, 2.55 * s, el.z + cz, w * 0.9, 0.18 * s, 2.6 * s, $.shade(roof, -0.12), { windows: false, top: true });
      for (let i = -2; i <= 2; i += 1) {
        const px = this._point(el.x, el.z, rot, i * w * 0.17, 0, cz);
        this.addBox(el, px.x, 0, px.z, 0.12, 2.55 * s, 0.12, '#56636a', { rotation: rot, windows: false, outline: false });
      }
      // Clock and station name.
      this.addEllipse(el.x, 0.4 * s + h * 0.72, el.z + d / 2 + 0.03, 0.35 * s, 0.35 * s, '#f3ead6', { elemId: el.id, stroke: 'rgba(50,42,34,.3)' });
      this.addLine({ x: el.x, y: 0.4 * s + h * 0.72, z: el.z + d / 2 + 0.04 }, { x: el.x, y: 0.4 * s + h * 0.9, z: el.z + d / 2 + 0.04 }, '#5d4a3c', 1, { elemId: el.id, noHit: true });
      this.addLine({ x: el.x, y: 0.4 * s + h * 0.72, z: el.z + d / 2 + 0.04 }, { x: el.x + 0.18 * s, y: 0.4 * s + h * 0.72, z: el.z + d / 2 + 0.04 }, '#5d4a3c', 1, { elemId: el.id, noHit: true });
      const nameSpot = this._point(el.x, el.z, rot, 0, 0, d / 2 + 0.08);
      this.addBox(el, nameSpot.x, 0.4 * s + h + 0.18 * s, nameSpot.z, 3.0 * s, 0.55 * s, 0.12, '#3f4e57', { rotation: rot, windows: false, outline: false });
      this.addTextSprite(nameSpot.x, 0.4 * s + h + 0.46 * s, nameSpot.z + 0.06, el.name || '漠河站', '#f6e3ba', 15, { elemId: el.id });
      // Snow banks at the foot of the platform.
      for (let i = -2; i <= 2; i += 1) {
        this.addSprite(el.x + i * 2.3 * s, 0.08, el.z + d / 2 + 2.1 * s, 2.2 * s, 0.45 * s, (g, cx, bottom, sw, sh) => {
          g.fillStyle = 'rgba(245,250,253,.84)';
          g.beginPath();
          g.ellipse(cx, bottom - sh * 0.25, sw * 0.5, sh * 0.36, 0, 0, Math.PI * 2);
          g.fill();
        }, { elemId: el.id, alpha: 0.85 });
      }
      if (this.night > 0.15) {
        const pWarm = this._point(el.x, el.z, rot, 0, 0, d / 2 + 0.06);
        this.addEllipse(pWarm.x, 1.4, pWarm.z, 1.6 * s, 0.45 * s, 'rgba(255,194,100,.16)', { elemId: el.id, alpha: 0.8 });
      }
    };

    SceneRenderer.prototype.drawPalace = function drawPalace(el) {
      const s = el.scale || 1;
      const dim = DIM.palace;
      const w = dim.w * s;
      const d = dim.d * s;
      const white = el.color || '#efe8d8';
      const red = '#8d3b2e';
      const gold = '#c6a15b';
      this.addBox(el, el.x, 0, el.z, w * 1.25, 0.8 * s, d * 1.2, '#a99a82', { windows: false, top: true });
      this.addBox(el, el.x, 0.8, el.z, w, 2.6 * s, d, white, { rows: 3, cols: 4, windows: true, outline: true });
      this.addBox(el, el.x, 3.4 * s, el.z, w * 0.92, 2.2 * s, d * 0.9, red, { rows: 2, cols: 3, windows: true });
      this.addPitchedRoof(el, el.x, 5.6 * s, el.z, w * 0.98, d * 0.96, el.rotation || 0, gold, 1.0 * s, { wallColor: red, upturned: true, tiles: 8 });
      this.addBox(el, el.x, 6.6 * s, el.z, w * 0.58, 1.7 * s, d * 0.56, white, { rows: 2, cols: 2, windows: true });
      this.addPitchedRoof(el, el.x, 8.3 * s, el.z, w * 0.64, d * 0.62, el.rotation || 0, gold, 1.1 * s, { wallColor: red, upturned: true, tiles: 7 });
      this.addLine({ x: el.x, y: 9.4 * s, z: el.z }, { x: el.x, y: 10.2 * s, z: el.z }, '#e0bf79', 1.3, { elemId: el.id, noHit: true });
      // Prayer flags.
      for (let i = 0; i < 6; i += 1) {
        const x = el.x - 3.4 * s + i * 1.3 * s;
        const z = el.z + d * 0.7;
        this.addLine({ x, y: 2.4 * s, z }, { x, y: 3.2 * s, z }, '#d9c7a2', 0.6, { alpha: 0.6, elemId: el.id, noHit: true });
        this.addPoly([
          { x, y: 3.0 * s, z }, { x: x + 0.65 * s, y: 3.0 * s, z },
          { x: x + 0.65 * s, y: 2.5 * s, z }, { x, y: 2.5 * s, z },
        ], ['#b54e42', '#d9b057', '#4e7b78', '#e7e1d0', '#7c5c8c', '#b54e42'][i], { elemId: el.id, alpha: 0.8 });
      }
      this.addTextSprite(el.x, 11.0 * s, el.z, el.name || '宫殿', 'rgba(255,240,205,.92)', 12, { elemId: el.id });
    };

    SceneRenderer.prototype.drawArch = function drawArch(el) {
      const s = el.scale || 1;
      const dim = DIM.arch;
      const w = dim.w * s;
      const h = dim.h * s;
      const d = dim.d * s;
      const rot = el.rotation || 0;
      const stone = '#c5b89f';
      this.addBox(el, this._point(el.x, el.z, rot, -w * 0.38, 0, 0).x, 0, this._point(el.x, el.z, rot, -w * 0.38, 0, 0).z, 0.65 * s, h * 0.7, d, stone, { rotation: rot, windows: false });
      this.addBox(el, this._point(el.x, el.z, rot, w * 0.38, 0, 0).x, 0, this._point(el.x, el.z, rot, w * 0.38, 0, 0).z, 0.65 * s, h * 0.7, d, stone, { rotation: rot, windows: false });
      this.addBox(el, el.x, h * 0.7, el.z, w * 0.9, 1.0 * s, d, '#9e927b', { rotation: rot, windows: false });
      this.addPitchedRoof(el, el.x, h * 0.7 + 1.0 * s, el.z, w * 0.95, d * 1.2, rot, '#8f6a48', 0.7 * s, { wallColor: stone, upturned: true, tiles: 6 });
      this.addTextSprite(el.x, h * 0.7 + 0.5, el.z + d / 2 + 0.05, el.name || '牌坊', 'rgba(255,231,180,.9)', 12, { elemId: el.id });
    };

    SceneRenderer.prototype.drawKarst = function drawKarst(el) {
      const s = el.scale || 1;
      const dim = DIM.karst;
      const rock = $.mix(this.city.palette.nature, '#8e9c7e', 0.45);
      const rot = el.rotation || 0;
      for (let i = 0; i < 3; i += 1) {
        const off = (i - 1) * dim.w * 0.62 * s;
        const p = this._point(el.x, el.z, rot, off, 0, i === 1 ? -0.4 : 0.4);
        const w = dim.w * s * (i === 1 ? 0.95 : 0.7);
        const h = dim.h * s * (i === 1 ? 1 : 0.72);
        this.addBox(el, p.x, 0, p.z, w, h, w * 0.8, rock, { windows: false, outline: true, rotation: rot + i * 0.4 });
        this.addSprite(p.x, h * 0.72, p.z, w * 1.3, h * 0.34, (g, cx, bottom, sw, sh) => {
          g.fillStyle = this.city.palette.nature;
          g.beginPath();
          g.ellipse(cx, bottom - sh * 0.2, sw * 0.45, sh * 0.3, 0, 0, Math.PI * 2);
          g.fill();
        }, { elemId: el.id, alpha: 0.88 });
      }
      this.addEllipse(el.x, 0.25, el.z, dim.w * 0.8 * s, 0.35 * s, 'rgba(80,110,80,.22)', { elemId: el.id });
      this.addTextSprite(el.x, dim.h * s * 0.9, el.z, el.name || '青山', 'rgba(255,240,206,.88)', 11, { elemId: el.id });
    };

    SceneRenderer.prototype.drawTree = function drawTree(el) {
      const s = el.scale || 1;
      const dim = DIM.tree;
      const trunkH = 1.75 * s;
      const leaf = el.color || this.city.palette.nature;
      const autumn = this.city.id === 'beijing' && (el.variant === 3);
      const c1 = autumn ? '#b8743f' : leaf;
      const c2 = autumn ? '#d19a54' : $.shade(leaf, 0.14);
      const c3 = $.shade(leaf, -0.16);
      this.addBox(el, el.x, 0, el.z, 0.24 * s, trunkH, 0.24 * s, '#6d513d', { windows: false, outline: false });
      this.addSprite(el.x, trunkH, el.z, dim.w * 3.0 * s, 2.8 * s, (g, cx, bottom, w, h) => {
        const sway = Math.sin(this.clock * 0.7 + $.hash(el.id) % 7) * w * 0.03;
        g.fillStyle = c3;
        g.beginPath();
        g.ellipse(cx - w * 0.17 + sway, bottom - h * 0.38, w * 0.33, h * 0.32, -0.3, 0, Math.PI * 2);
        g.fill();
        g.beginPath();
        g.ellipse(cx + w * 0.17 + sway, bottom - h * 0.3, w * 0.32, h * 0.29, 0.2, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = c1;
        g.beginPath();
        g.ellipse(cx + sway, bottom - h * 0.55, w * 0.36, h * 0.38, 0, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = c2;
        g.beginPath();
        g.ellipse(cx - w * 0.08 + sway, bottom - h * 0.68, w * 0.22, h * 0.22, -0.2, 0, Math.PI * 2);
        g.fill();
      }, { elemId: el.id });
      if (el.variant === 1) {
        // A tiny bench beneath the tree.
        this.addBox(el, el.x + 1.1 * s, 0, el.z + 0.3, 0.6, 0.4, 0.35, '#7c6249', { windows: false });
      }
    };

    SceneRenderer.prototype.drawPine = function drawPine(el) {
      const s = el.scale || 1;
      const leaf = el.color || this.city.palette.nature;
      const h = 4.8 * s;
      this.addBox(el, el.x, 0, el.z, 0.24 * s, h * 0.34, 0.24 * s, '#5f4a38', { windows: false, outline: false });
      for (let i = 0; i < 4; i += 1) {
        const baseY = h * (0.2 + i * 0.19);
        const w = (2.5 - i * 0.42) * s;
        const ph = (1.55 - i * 0.16) * s;
        const col = i % 2 ? $.shade(leaf, -0.1) : leaf;
        this.addSprite(el.x, baseY, el.z, w, ph, (g, cx, bottom, sw, sh) => {
          g.fillStyle = col;
          g.beginPath();
          g.moveTo(cx, bottom - sh);
          g.lineTo(cx + sw / 2, bottom);
          g.quadraticCurveTo(cx, bottom - sh * 0.2, cx - sw / 2, bottom);
          g.closePath();
          g.fill();
          if (this.city.terrain === 'snow' || this.weather === 'snow') {
            g.fillStyle = 'rgba(246,251,254,' + (0.48 + i * 0.08) + ')';
            g.beginPath();
            g.moveTo(cx, bottom - sh);
            g.lineTo(cx + sw * 0.18, bottom - sh * 0.54);
            g.lineTo(cx - sw * 0.18, bottom - sh * 0.54);
            g.closePath();
            g.fill();
          }
        }, { elemId: el.id });
      }
    };

    SceneRenderer.prototype.drawWillow = function drawWillow(el) {
      const s = el.scale || 1;
      const leaf = el.color || this.city.palette.nature;
      const h = 4.0 * s;
      this.addBox(el, el.x, 0, el.z, 0.26 * s, h * 0.52, 0.26 * s, '#6d513d', { windows: false, outline: false });
      this.addSprite(el.x, h * 0.46, el.z, 3.1 * s, 2.2 * s, (g, cx, bottom, w, sh) => {
        g.fillStyle = $.shade(leaf, 0.08);
        g.beginPath();
        g.ellipse(cx, bottom - sh * 0.58, w * 0.44, sh * 0.4, 0, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = $.shade(leaf, -0.12);
        g.beginPath();
        g.ellipse(cx - w * 0.2, bottom - sh * 0.55, w * 0.24, sh * 0.34, -0.25, 0, Math.PI * 2);
        g.fill();
      }, { elemId: el.id });
      const topY = h * 0.98;
      for (let i = 0; i < 8; i += 1) {
        const a = (i / 8) * Math.PI * 2 + 0.2;
        const ex = el.x + Math.cos(a) * 1.8 * s;
        const ez = el.z + Math.sin(a) * 1.1 * s;
        this.addLine({ x: el.x + Math.cos(a) * 0.3, y: topY, z: el.z + Math.sin(a) * 0.25 }, { x: ex, y: 0.25 + (i % 3) * 0.15, z: ez }, $.shade(leaf, 0.12), 0.8, { alpha: 0.62, elemId: el.id, noHit: true });
      }
    };

    SceneRenderer.prototype.drawPalm = function drawPalm(el) {
      const s = el.scale || 1;
      const h = 5.2 * s;
      const lean = el.variant === 1 ? 0.8 : -0.5;
      for (let i = 0; i < 4; i += 1) {
        this.addBox(el, el.x + (i / 4) * lean * s, i * (h / 4), el.z, 0.28 * s, h / 4 + 0.02, 0.28 * s, i % 2 ? '#8b6b4d' : '#7a5a40', { windows: false, outline: false, rotation: el.rotation || 0 });
      }
      const topX = el.x + lean * s;
      const topY = h;
      const green = el.color || this.city.palette.nature;
      for (let i = 0; i < 8; i += 1) {
        const a = (i / 8) * Math.PI * 2 + 0.3;
        const ex = topX + Math.cos(a) * 2.1 * s;
        const ez = el.z + Math.sin(a) * 1.6 * s;
        this.addLine({ x: topX, y: topY, z: el.z }, { x: ex, y: topY - 0.7 * s + Math.abs(Math.sin(a)) * 0.35, z: ez }, i % 2 ? $.shade(green, 0.12) : green, 1.5, { alpha: 0.9, elemId: el.id, noHit: true });
      }
      this.addSprite(topX, topY - 0.8 * s, el.z, 1.8 * s, 0.8 * s, (g, cx, bottom, w, sh) => {
        g.fillStyle = green;
        g.beginPath();
        g.ellipse(cx, bottom - sh * 0.3, w * 0.5, sh * 0.3, 0, 0, Math.PI * 2);
        g.fill();
      }, { elemId: el.id });
      for (let i = 0; i < 3; i += 1) {
        this.addEllipse(el.x + (i - 1) * 0.35, 0.35, el.z + 0.2, 0.14, 0.12, '#8a5c3a', { elemId: el.id });
      }
    };

    SceneRenderer.prototype.drawBamboo = function drawBamboo(el) {
      const s = el.scale || 1;
      const green = el.color || this.city.palette.nature;
      for (let i = 0; i < 6; i += 1) {
        const ox = (i - 2.5) * 0.24 * s;
        const oz = (i % 3 - 1) * 0.22 * s;
        const h = (3.4 + (i % 4) * 0.38) * s;
        this.addBox(el, el.x + ox, 0, el.z + oz, 0.08 * s, h, 0.08 * s, i % 2 ? '#6f8b52' : '#7c9860', { windows: false, outline: false, rotation: el.rotation || 0 });
        for (let j = 0; j < 3; j += 1) {
          this.addSprite(el.x + ox + (j % 2 ? 0.2 : -0.2) * s, h * (0.55 + j * 0.14), el.z + oz, 0.7 * s, 0.35 * s, (g, cx, bottom, w, sh) => {
            g.fillStyle = $.shade(green, 0.05 + j * 0.03);
            g.beginPath();
            g.ellipse(cx, bottom - sh * 0.4, w * 0.44, sh * 0.22, j % 2 ? 0.5 : -0.5, 0, Math.PI * 2);
            g.fill();
          }, { elemId: el.id, alpha: 0.9 });
        }
      }
    };

    SceneRenderer.prototype.drawFlower = function drawFlower(el) {
      const s = el.scale || 1;
      const colors = ['#d76f7b', '#e0a94f', '#a878b8', '#e8dfcf', '#c9574b'];
      this.addBox(el, el.x, 0, el.z, 1.15 * s, 0.22 * s, 0.9 * s, '#6c7f4b', { windows: false, outline: false });
      for (let i = 0; i < 12; i += 1) {
        const a = (i / 12) * Math.PI * 2;
        const r = (0.18 + (i % 4) * 0.09) * s;
        const x = el.x + Math.cos(a) * r;
        const z = el.z + Math.sin(a) * r * 0.75;
        const y = 0.28 + (i % 3) * 0.12;
        this.addSprite(x, y, z, 0.24 * s, 0.24 * s, (g, cx, bottom, w, sh) => {
          g.fillStyle = colors[i % colors.length];
          g.beginPath();
          g.arc(cx, bottom - sh * 0.35, w * 0.3, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = '#f2d780';
          g.beginPath();
          g.arc(cx, bottom - sh * 0.35, w * 0.1, 0, Math.PI * 2);
          g.fill();
        }, { elemId: el.id, alpha: 0.94 });
      }
    };

    SceneRenderer.prototype.drawRock = function drawRock(el) {
      const s = el.scale || 1;
      const stone = el.color || '#8c8d84';
      this.addBox(el, el.x, 0, el.z, 2.1 * s, 0.9 * s, 1.7 * s, stone, { rotation: (el.rotation || 0) + 0.3, windows: false, outline: true });
      this.addBox(el, el.x + 0.45 * s, 0.5 * s, el.z - 0.2 * s, 1.3 * s, 1.0 * s, 1.2 * s, $.shade(stone, 0.08), { rotation: (el.rotation || 0) - 0.4, windows: false, outline: true });
      this.addSprite(el.x - 0.3 * s, 0.8 * s, el.z, 1.2 * s, 0.6 * s, (g, cx, bottom, w, sh) => {
        g.fillStyle = 'rgba(92,120,72,.78)';
        g.beginPath();
        g.ellipse(cx, bottom - sh * 0.2, w * 0.4, sh * 0.25, 0, 0, Math.PI * 2);
        g.fill();
      }, { elemId: el.id });
    };

    SceneRenderer.prototype.drawPerson = function drawPerson(el, isChild) {
      const s = el.scale || 1;
      const dim = isChild ? DIM.child : DIM.person;
      const coat = el.color || this.city.palette.accent;
      const phase = $.hash(el.id) % 100;
      this.addSprite(el.x, 0, el.z, dim.w * s, dim.h * s, (g, cx, bottom, w, h) => {
        const walk = Math.sin(this.clock * 2.4 + phase) * h * 0.025;
        const skin = '#d9ab85';
        const dark = $.shade(coat, -0.28);
        // legs
        g.strokeStyle = '#3f3c3a';
        g.lineWidth = Math.max(1.2, w * 0.12);
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(cx - w * 0.08, bottom - h * 0.44);
        g.lineTo(cx - w * 0.13 + walk, bottom);
        g.moveTo(cx + w * 0.08, bottom - h * 0.44);
        g.lineTo(cx + w * 0.13 - walk, bottom);
        g.stroke();
        // coat
        g.fillStyle = coat;
        g.beginPath();
        g.moveTo(cx - w * 0.22, bottom - h * 0.38);
        g.lineTo(cx - w * 0.16, bottom - h * 0.72);
        g.quadraticCurveTo(cx, bottom - h * 0.8, cx + w * 0.16, bottom - h * 0.72);
        g.lineTo(cx + w * 0.22, bottom - h * 0.38);
        g.closePath();
        g.fill();
        g.fillStyle = dark;
        g.fillRect(cx - w * 0.1, bottom - h * 0.62, w * 0.2, h * 0.03);
        // arms
        g.strokeStyle = coat;
        g.lineWidth = Math.max(1.3, w * 0.09);
        g.beginPath();
        g.moveTo(cx - w * 0.16, bottom - h * 0.66);
        g.lineTo(cx - w * 0.31, bottom - h * 0.43 + walk);
        g.moveTo(cx + w * 0.16, bottom - h * 0.66);
        g.lineTo(cx + w * 0.31, bottom - h * 0.43 - walk);
        g.stroke();
        // head
        g.fillStyle = skin;
        g.beginPath();
        g.arc(cx, bottom - h * 0.83, h * 0.078, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#2f2b2b';
        g.beginPath();
        g.arc(cx, bottom - h * 0.855, h * 0.078, Math.PI, Math.PI * 2);
        g.fill();
        if (el.variant === 3) {
          g.fillStyle = '#3d4a4c';
          g.beginPath();
          g.ellipse(cx, bottom - h * 0.9, h * 0.11, h * 0.022, 0, 0, Math.PI * 2);
          g.fill();
          g.fillRect(cx - h * 0.06, bottom - h * 0.945, h * 0.12, h * 0.05);
        }
        // scarf or bag
        if (el.variant % 2) {
          g.fillStyle = '#d8c5a4';
          g.fillRect(cx - w * 0.2, bottom - h * 0.72, w * 0.4, h * 0.035);
        }
        if (el.variant === 1) {
          g.fillStyle = '#7c5d43';
          g.fillRect(cx + w * 0.2, bottom - h * 0.54, w * 0.15, h * 0.18);
        }
      }, { elemId: el.id });
    };

    SceneRenderer.prototype.drawPanda = function drawPanda(el) {
      const s = el.scale || 1;
      const phase = $.hash(el.id) % 9;
      this.addSprite(el.x, 0, el.z, 0.9 * s, 0.95 * s, (g, cx, bottom, w, h) => {
        const bob = Math.sin(this.clock * 1.2 + phase) * h * 0.01;
        g.fillStyle = '#f2efe6';
        g.beginPath();
        g.ellipse(cx, bottom - h * 0.45 + bob, w * 0.31, h * 0.33, 0, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#242424';
        g.beginPath();
        g.arc(cx, bottom - h * 0.78 + bob, h * 0.2, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#f2efe6';
        g.beginPath();
        g.arc(cx, bottom - h * 0.76 + bob, h * 0.13, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#242424';
        g.beginPath();
        g.ellipse(cx - w * 0.09, bottom - h * 0.7 + bob, w * 0.07, h * 0.065, -0.2, 0, Math.PI * 2);
        g.ellipse(cx + w * 0.09, bottom - h * 0.7 + bob, w * 0.07, h * 0.065, 0.2, 0, Math.PI * 2);
        g.fill();
        g.beginPath();
        g.ellipse(cx - w * 0.24, bottom - h * 0.5 + bob, w * 0.13, h * 0.16, 0.3, 0, Math.PI * 2);
        g.ellipse(cx + w * 0.24, bottom - h * 0.5 + bob, w * 0.13, h * 0.16, -0.3, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#62905a';
        g.fillRect(cx - w * 0.02, bottom - h * 0.58 + bob, w * 0.08, h * 0.4);
        g.fillStyle = '#86ad6d';
        g.beginPath();
        g.ellipse(cx + w * 0.3, bottom - h * 0.5, w * 0.12, h * 0.06, 0.4, 0, Math.PI * 2);
        g.ellipse(cx - w * 0.3, bottom - h * 0.44, w * 0.1, h * 0.05, -0.4, 0, Math.PI * 2);
        g.fill();
      }, { elemId: el.id });
    };

    SceneRenderer.prototype.drawAnimal = function drawAnimal(el, kind) {
      const s = el.scale || 1;
      const color = el.color || (kind === 'cat' ? '#8b6f55' : '#8b6a4b');
      const isCat = kind === 'cat';
      const h = (isCat ? 0.55 : 0.78) * s;
      const w = (isCat ? 0.72 : 1.0) * s;
      const phase = $.hash(el.id) % 11;
      this.addSprite(el.x, 0, el.z, w, h, (g, cx, bottom, sw, sh) => {
        const bob = Math.sin(this.clock * 1.4 + phase) * sh * 0.014;
        g.fillStyle = color;
        g.beginPath();
        g.ellipse(cx, bottom - sh * 0.42 + bob, sw * 0.3, sh * 0.22, 0, 0, Math.PI * 2);
        g.fill();
        g.beginPath();
        g.arc(cx + sw * 0.3, bottom - sh * 0.55 + bob, sw * 0.14, 0, Math.PI * 2);
        g.fill();
        g.beginPath();
        g.moveTo(cx + sw * 0.21, bottom - sh * 0.62 + bob);
        g.lineTo(cx + sw * 0.25, bottom - sh * 0.8 + bob);
        g.lineTo(cx + sw * 0.32, bottom - sh * 0.66 + bob);
        g.moveTo(cx + sw * 0.33, bottom - sh * 0.65 + bob);
        g.lineTo(cx + sw * 0.39, bottom - sh * 0.8 + bob);
        g.lineTo(cx + sw * 0.42, bottom - sh * 0.62 + bob);
        g.fill();
        g.strokeStyle = color;
        g.lineWidth = isCat ? 1.2 : 1.8;
        g.beginPath();
        g.moveTo(cx - sw * 0.3, bottom - sh * 0.38);
        g.quadraticCurveTo(cx - sw * 0.52, bottom - sh * 0.62, cx - sw * 0.46, bottom - sh * 0.18);
        g.stroke();
        g.fillStyle = '#2f2b2b';
        g.beginPath();
        g.arc(cx + sw * 0.34, bottom - sh * 0.58 + bob, sw * 0.025, 0, Math.PI * 2);
        g.fill();
      }, { elemId: el.id });
    };

    SceneRenderer.prototype.drawBird = function drawBird(el) {
      const s = el.scale || 1;
      const y = el.y == null ? 7.2 + (el.variant || 0) * 0.8 : el.y;
      const phase = $.hash(el.id) % 13;
      this.addSprite(el.x, y, el.z, 0.9 * s, 0.35 * s, (g, cx, bottom, w, h) => {
        const flap = Math.sin(this.clock * 4.4 + phase) * h * 0.5;
        g.strokeStyle = this.night > 0.3 ? 'rgba(220,230,240,.78)' : 'rgba(55,63,66,.82)';
        g.lineWidth = Math.max(1, w * 0.035);
        g.beginPath();
        g.moveTo(cx - w * 0.38, bottom - h * 0.24 - flap);
        g.quadraticCurveTo(cx - w * 0.12, bottom - h * 0.4, cx, bottom - h * 0.2);
        g.quadraticCurveTo(cx + w * 0.12, bottom - h * 0.4, cx + w * 0.38, bottom - h * 0.24 + flap);
        g.stroke();
      }, { elemId: el.id });
      // A small flock following the lead bird.
      for (let i = 0; i < 3; i += 1) {
        const ox = (i - 1) * 0.9 * s;
        const oz = 0.5 + i * 0.35;
        this.addSprite(el.x + ox, y + 0.2 + i * 0.14, el.z + oz, 0.35 * s, 0.16 * s, (g, cx, bottom, w, h) => {
          const flap = Math.sin(this.clock * 4.1 + phase + i) * h * 0.55;
          g.strokeStyle = 'rgba(55,63,66,.6)';
          g.lineWidth = 0.8;
          g.beginPath();
          g.moveTo(cx - w * 0.4, bottom - h * 0.2 - flap);
          g.quadraticCurveTo(cx, bottom - h * 0.45, cx + w * 0.4, bottom - h * 0.2 + flap);
          g.stroke();
        }, { alpha: 0.75 });
      }
    };

    SceneRenderer.prototype.drawBoat = function drawBoat(el) {
      const s = el.scale || 1;
      const bob = Math.sin(this.clock * 0.9 + ($.hash(el.id) % 8)) * 0.035;
      const hull = el.color || this.city.palette.roof;
      this.addEllipse(el.x, 0.06, el.z, 2.0 * s, 0.26 * s, 'rgba(30,45,50,.18)', { elemId: el.id });
      this.addSprite(el.x, 0.05 + bob, el.z, 4.1 * s, 1.35 * s, (g, cx, bottom, w, h) => {
        g.fillStyle = hull;
        g.beginPath();
        g.moveTo(cx - w * 0.5, bottom - h * 0.28);
        g.quadraticCurveTo(cx, bottom, cx + w * 0.5, bottom - h * 0.28);
        g.lineTo(cx + w * 0.36, bottom - h * 0.08);
        g.quadraticCurveTo(cx, bottom - h * 0.22, cx - w * 0.36, bottom - h * 0.08);
        g.closePath();
        g.fill();
        g.fillStyle = $.shade(hull, -0.15);
        g.fillRect(cx - w * 0.34, bottom - h * 0.24, w * 0.68, h * 0.07);
        g.fillStyle = '#e8dcc4';
        g.beginPath();
        g.moveTo(cx - w * 0.18, bottom - h * 0.24);
        g.lineTo(cx - w * 0.1, bottom - h * 0.62);
        g.lineTo(cx + w * 0.18, bottom - h * 0.62);
        g.lineTo(cx + w * 0.23, bottom - h * 0.24);
        g.closePath();
        g.fill();
        g.fillStyle = 'rgba(44,66,74,.8)';
        g.fillRect(cx - w * 0.08, bottom - h * 0.58, w * 0.13, h * 0.1);
        g.strokeStyle = '#7d5d43';
        g.lineWidth = 1.1;
        g.beginPath();
        g.moveTo(cx + w * 0.02, bottom - h * 0.62);
        g.lineTo(cx + w * 0.02, bottom - h * 0.92);
        g.stroke();
        g.fillStyle = '#d8c5a4';
        g.beginPath();
        g.moveTo(cx + w * 0.02, bottom - h * 0.9);
        g.quadraticCurveTo(cx + w * 0.17, bottom - h * 0.83, cx + w * 0.03, bottom - h * 0.7);
        g.closePath();
        g.fill();
      }, { elemId: el.id });
    };

    SceneRenderer.prototype.drawCar = function drawCar(el) {
      const s = el.scale || 1;
      const dim = DIM.car;
      const color = el.color || '#8d5b4b';
      const rot = el.rotation || 0;
      const w = dim.w * s;
      const d = dim.d * s;
      this.addBox(el, el.x, 0.26, el.z, w, 0.55 * s, d, color, { rotation: rot, windows: false, outline: true });
      this.addBox(el, el.x, 0.81, el.z - d * 0.03, w * 0.58, 0.48 * s, d * 0.88, $.mix(color, '#9bb6bf', 0.5), { rotation: rot, windows: false });
      for (let i = -1; i <= 1; i += 2) {
        for (let j = -1; j <= 1; j += 2) {
          const p = this._point(el.x, el.z, rot, i * w * 0.3, 0, j * d * 0.42);
          this.addEllipse(p.x, 0.27, p.z, 0.25 * s, 0.25 * s, '#252728', { elemId: el.id, rotation: 0 });
          this.addEllipse(p.x, 0.27, p.z, 0.11 * s, 0.11 * s, '#9ba1a1', { elemId: el.id });
        }
      }
      if (this.night > 0.2) {
        const p = this._point(el.x, el.z, rot, 0, 0.45, d / 2 + 0.02);
        this.addEllipse(p.x, 0.45, p.z, 0.13, 0.09, '#ffe2a1', { elemId: el.id, glow: 'rgba(255,218,140,.8)' });
        this.addEllipse(p.x - (p.x - el.x) * 1.3, 0.45, p.z - (p.z - el.z) * 1.3, 0.12, 0.08, '#ffdf9b', { elemId: el.id });
      }
    };

    SceneRenderer.prototype.drawBus = function drawBus(el) {
      const s = el.scale || 1;
      const dim = DIM.bus;
      const color = el.color || '#4f7280';
      const rot = el.rotation || 0;
      const w = dim.w * s;
      const d = dim.d * s;
      this.addBox(el, el.x, 0.32, el.z, w, 1.65 * s, d, color, { rotation: rot, windows: true, rows: 1, cols: 7, outline: true });
      this.addBox(el, el.x, 1.97, el.z, w * 0.94, 0.22 * s, d * 0.94, $.shade(color, 0.12), { rotation: rot, windows: false });
      for (let i = -1; i <= 1; i += 2) {
        for (let j = -1; j <= 1; j += 2) {
          const p = this._point(el.x, el.z, rot, i * w * 0.32, 0, j * d * 0.43);
          this.addEllipse(p.x, 0.3, p.z, 0.3 * s, 0.3 * s, '#252728', { elemId: el.id });
        }
      }
      if (this.night > 0.2) {
        const p = this._point(el.x, el.z, rot, 0, 0.7, d / 2 + 0.02);
        this.addEllipse(p.x, 0.7, p.z, 0.16, 0.1, '#ffe0a0', { elemId: el.id, glow: 'rgba(255,218,140,.7)' });
      }
    };

    SceneRenderer.prototype.drawDogSled = function drawDogSled(el) {
      const s = el.scale || 1;
      const rot = el.rotation || 0;
      const wood = el.color || '#7a5b43';
      const sledZ = el.z - 0.75 * s;
      // Sled and runners.
      this.addBox(el, el.x, 0.22 * s, sledZ, 1.35 * s, 0.22 * s, 0.68 * s, wood, { rotation: rot, windows: false, outline: true });
      this.addBox(el, this._point(el.x, sledZ, rot, 0, 0, 0).x, 0.55 * s, this._point(el.x, sledZ, rot, 0, 0, 0).z, 1.1 * s, 0.5 * s, 0.12, '#5c4432', { rotation: rot, windows: false });
      for (let i = -1; i <= 1; i += 2) {
        const p = this._point(el.x, sledZ, rot, i * 0.62 * s, 0, 0);
        this.addLine({ x: p.x, y: 0.16 * s, z: p.z - 0.45 * s }, { x: p.x, y: 0.16 * s, z: p.z + 0.55 * s }, '#4d5559', 0.9, { elemId: el.id, noHit: true });
      }
      // Three huskies in front, each a small readable silhouette.
      for (let i = -1; i <= 1; i += 1) {
        const dx = el.x + i * 0.72 * s;
        const dz = el.z + 0.75 * s + Math.abs(i) * 0.15 * s;
        const dogColor = i === 0 ? '#e6e2d8' : (i < 0 ? '#8f9496' : '#c7b8a3');
        this.addLine({ x: dx, y: 0.5 * s, z: dz - 0.4 * s }, { x: el.x, y: 0.36 * s, z: sledZ + 0.3 * s }, '#c9a26b', 0.7, { alpha: 0.7, elemId: el.id, noHit: true });
        this.addSprite(dx, 0, dz, 0.78 * s, 0.78 * s, (g, cx, bottom, w, h) => {
          g.fillStyle = dogColor;
          g.beginPath();
          g.ellipse(cx, bottom - h * 0.38, w * 0.28, h * 0.2, 0, 0, Math.PI * 2);
          g.fill();
          g.beginPath();
          g.arc(cx + w * 0.28, bottom - h * 0.55, w * 0.14, 0, Math.PI * 2);
          g.fill();
          g.beginPath();
          g.moveTo(cx + w * 0.22, bottom - h * 0.64);
          g.lineTo(cx + w * 0.24, bottom - h * 0.82);
          g.lineTo(cx + w * 0.32, bottom - h * 0.66);
          g.moveTo(cx + w * 0.31, bottom - h * 0.66);
          g.lineTo(cx + w * 0.38, bottom - h * 0.82);
          g.lineTo(cx + w * 0.4, bottom - h * 0.63);
          g.fill();
          g.strokeStyle = '#4b4a46';
          g.lineWidth = 1;
          g.beginPath();
          g.moveTo(cx - w * 0.2, bottom - h * 0.26);
          g.lineTo(cx - w * 0.24, bottom);
          g.moveTo(cx + w * 0.12, bottom - h * 0.26);
          g.lineTo(cx + w * 0.16, bottom);
          g.stroke();
          g.fillStyle = '#b63f37';
          g.fillRect(cx - w * 0.1, bottom - h * 0.52, w * 0.34, h * 0.035);
          g.fillStyle = '#2f2b2b';
          g.beginPath();
          g.arc(cx + w * 0.34, bottom - h * 0.58, w * 0.022, 0, Math.PI * 2);
          g.fill();
        }, { elemId: el.id });
      }
      this.addTextSprite(el.x, 1.55 * s, el.z, el.name || '狗拉雪橇', 'rgba(255,235,196,.86)', 10, { elemId: el.id });
    };

    SceneRenderer.prototype.drawBike = function drawBike(el) {      const s = el.scale || 1;
      const rot = el.rotation || 0;
      const color = el.color || '#526d6b';
      const p1 = this._point(el.x, el.z, rot, -0.52 * s, 0, 0);
      const p2 = this._point(el.x, el.z, rot, 0.52 * s, 0, 0);
      this.addEllipse(p1.x, 0.34 * s, p1.z, 0.3 * s, 0.3 * s, null, { elemId: el.id, stroke: '#3c4141', lineWidth: 1.4 });
      this.addEllipse(p2.x, 0.34 * s, p2.z, 0.3 * s, 0.3 * s, null, { elemId: el.id, stroke: '#3c4141', lineWidth: 1.4 });
      this.addLine(p1, { x: el.x, y: 0.72 * s, z: el.z }, color, 1.4, { elemId: el.id });
      this.addLine({ x: el.x, y: 0.72 * s, z: el.z }, p2, color, 1.4, { elemId: el.id });
      this.addLine(p1, { x: el.x - 0.05 * s, y: 0.6 * s, z: el.z }, color, 1.2, { elemId: el.id });
      this.addLine({ x: el.x - 0.05 * s, y: 0.6 * s, z: el.z }, { x: el.x + 0.5 * s, y: 0.6 * s, z: el.z }, color, 1.2, { elemId: el.id });
      this.addLine({ x: el.x + 0.42 * s, y: 0.78 * s, z: el.z }, { x: el.x + 0.52 * s, y: 0.78 * s, z: el.z }, '#3c4141', 2, { elemId: el.id });
    };

    SceneRenderer.prototype.drawLamp = function drawLamp(el) {
      const s = el.scale || 1;
      const base = el.color || '#3e4a50';
      const h = 3.3 * s;
      this.addBox(el, el.x, 0, el.z, 0.16 * s, h, 0.16 * s, base, { windows: false, outline: false });
      const armDir = el.variant % 2 ? 1 : -1;
      const armEnd = this._point(el.x, el.z, el.rotation || 0, 0.28 * s * armDir, 0, 0);
      this.addLine({ x: el.x, y: h * 0.97, z: el.z }, { x: armEnd.x, y: h * 0.97, z: armEnd.z }, base, 0.8, { elemId: el.id, noHit: true });
      const lampX = armEnd.x;
      const lampZ = armEnd.z;
      this.addSprite(lampX, h * 0.78, lampZ, 0.34 * s, 0.42 * s, (g, cx, bottom, w, sh) => {
        g.fillStyle = this.night > 0.2 ? '#ffe0a1' : '#e9e0ca';
        g.beginPath();
        g.moveTo(cx - w * 0.34, bottom - sh * 0.72);
        g.lineTo(cx + w * 0.34, bottom - sh * 0.72);
        g.lineTo(cx + w * 0.22, bottom - sh * 0.06);
        g.lineTo(cx - w * 0.22, bottom - sh * 0.06);
        g.closePath();
        g.fill();
        g.fillStyle = base;
        g.fillRect(cx - w * 0.4, bottom - sh * 0.8, w * 0.8, sh * 0.1);
      }, { elemId: el.id });
      if (this.night > 0.2) {
        this.addEllipse(lampX, h * 0.85, lampZ, 0.5 * s, 0.24 * s, 'rgba(255,218,140,.2)', { elemId: el.id, alpha: 0.8 });
        this.addEllipse(lampX, 0.05, lampZ, 1.3 * s, 0.42 * s, 'rgba(255,210,120,.13)', { elemId: el.id });
      }
    };

    SceneRenderer.prototype.drawBench = function drawBench(el) {
      const s = el.scale || 1;
      const wood = el.color || '#6f5a44';
      const rot = el.rotation || 0;
      this.addBox(el, el.x, 0.36, el.z, 1.8 * s, 0.1, 0.52 * s, wood, { rotation: rot, windows: false });
      this.addBox(el, this._point(el.x, el.z, rot, 0, 0, -0.22).x, 0.46, this._point(el.x, el.z, rot, 0, 0, -0.22).z, 1.8 * s, 0.48, 0.08, $.shade(wood, -0.12), { rotation: rot, windows: false });
      for (let i = -1; i <= 1; i += 2) {
        const p = this._point(el.x, el.z, rot, i * 0.7 * s, 0, 0);
        this.addBox(el, p.x, 0, p.z, 0.09, 0.38, 0.44 * s, '#4a4b47', { rotation: rot, windows: false });
      }
    };

    SceneRenderer.prototype.drawStall = function drawStall(el) {
      const s = el.scale || 1;
      const rot = el.rotation || 0;
      const accent = el.color || this.city.palette.accent;
      this.addBox(el, el.x, 0, el.z, 2.4 * s, 0.82 * s, 1.1 * s, '#7d5b41', { rotation: rot, windows: false, outline: true });
      this.addBox(el, el.x, 0.82, el.z - 0.1, 2.2 * s, 0.12, 0.92 * s, '#d8c7a8', { rotation: rot, windows: false });
      // Striped canopy.
      for (let i = 0; i < 5; i += 1) {
        const x0 = -1.2 + i * 0.48;
        const p = [
          this._point(el.x, el.z, rot, x0, 2.15 * s, 0.62 * s),
          this._point(el.x, el.z, rot, x0 + 0.48, 2.15 * s, 0.62 * s),
          this._point(el.x, el.z, rot, x0 + 0.48, 1.95 * s, 0.62 * s),
          this._point(el.x, el.z, rot, x0, 1.95 * s, 0.62 * s),
        ];
        this.addPoly(p, i % 2 ? '#efe3cb' : accent, { alpha: 0.95, elemId: el.id, stroke: 'rgba(44,32,24,.16)', lineWidth: 0.4 });
      }
      for (let i = -1; i <= 1; i += 2) {
        const p = this._point(el.x, el.z, rot, i * 1.1 * s, 0, 0.5 * s);
        this.addBox(el, p.x, 0, p.z, 0.07, 2.0 * s, 0.07, '#6d513d', { rotation: rot, windows: false, outline: false });
      }
      // Goods: little colourful boxes and bowls.
      const goods = ['#c95b4d', '#d9b25c', '#7f9866', '#d7c2a1', '#8d5f56'];
      for (let i = 0; i < 5; i += 1) {
        const p = this._point(el.x, el.z, rot, -0.8 + i * 0.4, 0.84, 0.2);
        this.addBox(el, p.x, 0.84, p.z, 0.28, 0.14 + (i % 2) * 0.08, 0.28, goods[i], { rotation: rot, windows: false });
      }
      this.addTextSprite(el.x, 2.3 * s, el.z + 0.3, el.name || '小摊', '#f6dfb3', 11, { elemId: el.id });
    };

    SceneRenderer.prototype.drawLantern = function drawLantern(el) {
      const s = el.scale || 1;
      const pole = el.color || '#5d3b2e';
      this.addBox(el, el.x, 0, el.z, 0.12, 2.5 * s, 0.12, '#5a4032', { windows: false, outline: false });
      this.addLine({ x: el.x, y: 2.5 * s, z: el.z }, { x: el.x + 0.38 * s, y: 2.5 * s, z: el.z }, '#5a4032', 0.8, { elemId: el.id, noHit: true });
      const lx = el.x + 0.38 * s;
      this.addSprite(lx, 1.95 * s, el.z, 0.58 * s, 0.72 * s, (g, cx, bottom, w, h) => {
        const glow = this.night > 0.15;
        if (glow) {
          const grad = g.createRadialGradient(cx, bottom - h * 0.5, 1, cx, bottom - h * 0.5, w * 1.4);
          grad.addColorStop(0, 'rgba(255,190,110,.35)');
          grad.addColorStop(1, 'rgba(255,190,110,0)');
          g.fillStyle = grad;
          g.fillRect(cx - w * 1.5, bottom - h * 1.4, w * 3, h * 2.2);
        }
        g.fillStyle = glow ? '#ffb36d' : '#c14f42';
        g.beginPath();
        g.ellipse(cx, bottom - h * 0.45, w * 0.32, h * 0.34, 0, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#e6c47a';
        g.fillRect(cx - w * 0.18, bottom - h * 0.8, w * 0.36, h * 0.08);
        g.strokeStyle = '#e6c47a';
        g.lineWidth = 0.8;
        g.beginPath();
        g.moveTo(cx, bottom - h * 0.12);
        g.lineTo(cx, bottom - h * 0.02);
        g.stroke();
      }, { elemId: el.id });
      if (this.night > 0.2) this.addEllipse(lx, 0.05, el.z, 1.0 * s, 0.35 * s, 'rgba(255,180,100,.12)', { elemId: el.id });
    };

    SceneRenderer.prototype.drawFlag = function drawFlag(el) {
      const s = el.scale || 1;
      const h = 3.6 * s;
      const color = el.color || this.city.palette.accent;
      this.addBox(el, el.x, 0, el.z, 0.09, h, 0.09, '#d8cdb8', { windows: false, outline: false });
      const wave = Math.sin(this.clock * 2 + $.hash(el.id) % 6) * 0.16;
      const cloth = [
        { x: el.x + 0.05, y: h - 0.05, z: el.z },
        { x: el.x + 0.95 * s, y: h - 0.12 + wave, z: el.z + 0.1 },
        { x: el.x + 1.0 * s, y: h - 0.8 + wave * 0.6, z: el.z },
        { x: el.x + 0.05, y: h - 0.75, z: el.z },
      ];
      this.addPoly(cloth, color, { alpha: 0.88, elemId: el.id, stroke: 'rgba(40,20,20,.12)', lineWidth: 0.4 });
      this.addLine({ x: el.x, y: h - 0.75, z: el.z }, { x: el.x + 0.3 * s, y: h - 1.2 + wave * 0.4, z: el.z }, color, 0.8, { alpha: 0.55, elemId: el.id, noHit: true });
    };

    SceneRenderer.prototype.drawSign = function drawSign(el) {
      const s = el.scale || 1;
      const rot = el.rotation || 0;
      const h = 1.9 * s;
      this.addBox(el, el.x, 0, el.z, 0.1, h, 0.1, '#5c5043', { windows: false, outline: false });
      const boardY = h;
      this.addBox(el, el.x, boardY, el.z, 1.15 * s, 0.55 * s, 0.1, '#efe1c7', { rotation: rot, windows: false, outline: true });
      const text = el.name || '旧城路牌';
      this.addTextSprite(el.x, boardY + 0.16 * s, el.z + 0.08, text, '#5b4b3a', 9, { elemId: el.id });
      this.addLine({ x: el.x, y: boardY + 0.48 * s, z: el.z + 0.06 }, { x: el.x + 0.8 * s, y: boardY + 0.35 * s, z: el.z + 0.06 }, '#8b6e4e', 0.9, { alpha: 0.7, elemId: el.id, noHit: true });
    };

    SceneRenderer.prototype.drawFountain = function drawFountain(el) {
      const s = el.scale || 1;
      const r = 1.7 * s;
      this.addEllipse(el.x, 0.18, el.z, r, r * 0.5, '#bcc7c3', { elemId: el.id, stroke: 'rgba(60,74,78,.2)' });
      this.addEllipse(el.x, 0.27, el.z, r * 0.84, r * 0.4, $.mix(this.city.palette.water, '#d8e6e5', 0.36), { elemId: el.id });
      this.addEllipse(el.x, 0.35, el.z, r * 0.34, r * 0.16, '#d7ded7', { elemId: el.id });
      for (let i = 0; i < 7; i += 1) {
        const a = (i / 7) * Math.PI * 2;
        const sx = el.x + Math.cos(a) * 0.4;
        const sz = el.z + Math.sin(a) * 0.22;
        const height = 1.35 + Math.sin(this.clock * 1.5 + i) * 0.18;
        this.addLine({ x: sx, y: 0.32, z: sz }, { x: sx + Math.cos(a) * 0.3, y: height, z: sz + Math.sin(a) * 0.2 }, 'rgba(210,236,238,.65)', 1, { alpha: 0.72, elemId: el.id, noHit: true });
        this.addEllipse(sx + Math.cos(a) * 0.35, height, sz + Math.sin(a) * 0.22, 0.035, 0.035, 'rgba(238,250,250,.85)', { elemId: el.id });
      }
      this.addSprite(el.x, 0.45, el.z, r * 1.2, 0.18, (g, cx, bottom, w, h) => {
        g.fillStyle = 'rgba(255,255,255,.18)';
        g.beginPath();
        g.ellipse(cx, bottom, w * 0.5, h * 0.3, 0, 0, Math.PI * 2);
        g.fill();
      }, { elemId: el.id });
    };

    SceneRenderer.prototype.drawMailbox = function drawMailbox(el) {
      const s = el.scale || 1;
      const red = el.color || '#b84b3d';
      this.addBox(el, el.x, 0, el.z, 0.16 * s, 0.75 * s, 0.16 * s, '#4f4a43', { windows: false, outline: false });
      this.addBox(el, el.x, 0.72 * s, el.z, 0.68 * s, 0.8 * s, 0.5 * s, red, { windows: false, outline: true });
      this.addBox(el, el.x, 1.52 * s, el.z, 0.78 * s, 0.12 * s, 0.6 * s, $.shade(red, -0.16), { windows: false, outline: false });
      this.addBox(el, el.x, 0.86 * s, el.z + 0.255 * s, 0.4 * s, 0.07 * s, 0.02, '#2f2a26', { windows: false, outline: false });
      this.addTextSprite(el.x, 1.3 * s, el.z + 0.28, '邮', '#f8e6c4', 11, { elemId: el.id });
      this.addSprite(el.x, 1.64 * s, el.z, 0.82 * s, 0.22 * s, (g, cx, bottom, w, h) => {
        g.fillStyle = 'rgba(246,250,253,.9)';
        g.beginPath();
        g.ellipse(cx, bottom - h * 0.25, w * 0.45, h * 0.28, 0, 0, Math.PI * 2);
        g.fill();
      }, { elemId: el.id });
      if (this.night > 0.2) this.addEllipse(el.x, 0.06, el.z, 0.8 * s, 0.28 * s, 'rgba(255,196,110,.14)', { elemId: el.id });
    };

    SceneRenderer.prototype.drawPhotoFrame = function drawPhotoFrame(el) {
      const s = el.scale || 1;
      const photo = el.photoId ? this.photoMap.get(el.photoId) : null;
      const img = el.photoId ? this.photoImages.get(el.photoId) : null;
      const w = 1.9 * s;
      const h = 2.2 * s;
      // Easel legs.
      const rot = el.rotation || 0;
      for (let i = -1; i <= 1; i += 2) {
        const p = this._point(el.x, el.z, rot, i * 0.58 * s, 0, 0);
        this.addLine({ x: p.x, y: 0, z: p.z }, { x: el.x + i * 0.72 * s, y: h * 0.95, z: el.z }, '#6e5139', 0.9, { elemId: el.id, noHit: true });
      }
      this.addSprite(el.x, 0, el.z, w, h, (g, cx, bottom, sw, sh) => {
        if (this.night > 0.18) {
          const glow = g.createRadialGradient(cx, bottom - sh * 0.55, 2, cx, bottom - sh * 0.55, sw * 0.9);
          glow.addColorStop(0, 'rgba(255,214,150,.16)');
          glow.addColorStop(1, 'rgba(255,214,150,0)');
          g.fillStyle = glow;
          g.fillRect(cx - sw, bottom - sh * 1.2, sw * 2, sh * 1.3);
        }
        const fw = sw * 0.82;
        const fh = sh * 0.76;
        const x = cx - fw / 2;
        const y = bottom - sh * 0.9;
        g.save();
        g.shadowColor = 'rgba(8,12,16,.34)';
        g.shadowBlur = 10;
        g.fillStyle = '#efe3cb';
        g.fillRect(x - 4, y - 4, fw + 8, fh + 8);
        g.restore();
        g.fillStyle = '#c8b18a';
        g.fillRect(x - 1, y - 1, fw + 2, fh + 2);
        if (img && img.complete && img.naturalWidth) {
          const ratio = img.naturalWidth / img.naturalHeight;
          let iw = fw;
          let ih = fh;
          if (iw / ih > ratio) iw = ih * ratio; else ih = iw / ratio;
          g.save();
          g.beginPath();
          g.rect(x, y, fw, fh);
          g.clip();
          g.drawImage(img, x + (fw - iw) / 2, y + (fh - ih) / 2, iw, ih);
          g.restore();
        } else {
          g.fillStyle = '#e7ddca';
          g.fillRect(x, y, fw, fh);
          g.strokeStyle = 'rgba(90,76,58,.45)';
          g.setLineDash([3, 3]);
          g.strokeRect(x + 4, y + 4, fw - 8, fh - 8);
          g.setLineDash([]);
          g.fillStyle = '#7d6b53';
          g.font = '500 ' + Math.max(8, sh * 0.06) + 'px "Microsoft YaHei", sans-serif';
          g.textAlign = 'center';
          g.fillText('放入一张照片', cx, y + fh * 0.54);
        }
        g.fillStyle = 'rgba(31,38,38,.62)';
        g.font = '500 ' + Math.max(8, sh * 0.052) + 'px "Microsoft YaHei", "PingFang SC", sans-serif';
        g.textAlign = 'center';
        const caption = photo && photo.caption ? photo.caption : (el.name || '记忆相框');
        g.fillText(caption.length > 22 ? caption.slice(0, 22) + '…' : caption, cx, bottom - sh * 0.02);
      }, { elemId: el.id });
    };

    SceneRenderer.prototype.drawPier = function drawPier(el) {
      const s = el.scale || 1;
      const rot = el.rotation || 0;
      const w = 7 * s;
      const d = 2.8 * s;
      this.addBox(el, el.x, 0.16, el.z, w, 0.2, d, el.color || '#8b7053', { rotation: rot, windows: false, outline: true });
      for (let i = -3; i <= 3; i += 1) {
        const p = this._point(el.x, el.z, rot, i * (w / 7), 0, d / 2 - 0.15);
        this.addBox(el, p.x, 0, p.z, 0.17, 1.05, 0.17, '#5f4632', { rotation: rot, windows: false, outline: false });
        const p2 = this._point(el.x, el.z, rot, i * (w / 7), 0, -d / 2 + 0.15);
        this.addBox(el, p2.x, 0, p2.z, 0.17, 1.05, 0.17, '#5f4632', { rotation: rot, windows: false, outline: false });
      }
      this.addTextSprite(el.x, 0.5, el.z, el.name || '木栈桥', 'rgba(255,235,196,.8)', 10, { elemId: el.id, alpha: 0 });
    };

    const ICONS = {
      globe: [
        ['circle', { cx: 12, cy: 12, r: 9 }],
        ['path', { d: 'M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z' }],
      ],
      plus: [['path', { d: 'M12 5v14M5 12h14' }]],
      minus: [['path', { d: 'M5 12h14' }]],
      trash: [['path', { d: 'M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5' }]],
      copy: [['rect', { x: 9, y: 9, width: 11, height: 11, rx: 2 }], ['path', { d: 'M5 15V5h10' }]],
      camera: [['rect', { x: 3, y: 7, width: 18, height: 13, rx: 2.5 }], ['circle', { cx: 12, cy: 13, r: 4 }], ['path', { d: 'M8 7l1.4-3h5.2L16 7' }]],
      map: [['path', { d: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15' }]],
      book: [['path', { d: 'M4 4h7a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H4zM20 4h-2a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h3z' }]],
      sparkles: [['path', { d: 'M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7z' }], ['path', { d: 'M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z' }]],
      sun: [['circle', { cx: 12, cy: 12, r: 4 }], ['path', { d: 'M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4' }]],
      cloud: [['path', { d: 'M7 18h9a4 4 0 0 0 .7-7.9A6 6 0 0 0 5.2 11 3.5 3.5 0 0 0 7 18z' }]],
      rain: [['path', { d: 'M7 16h9a4 4 0 0 0 .7-7.9A6 6 0 0 0 5.2 9 3.5 3.5 0 0 0 7 16z' }], ['path', { d: 'M8 19l-1 3M13 19l-1 3M18 19l-1 3' }]],
      snow: [['path', { d: 'M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9 5l3 2 3-2M9 19l3-2 3 2' }]],
      fog: [['path', { d: 'M4 8h16M7 12h12M5 16h14M9 20h7' }]],
      mountain: [['path', { d: 'M3 20L9 7l4 7 3-5 5 11z' }], ['path', { d: 'M7.5 12l1.5 1 1.4-1' }]],
      building: [['path', { d: 'M4 21V5l8-2v18M12 21h8V9l-8-2' }], ['path', { d: 'M7 8h2M7 12h2M7 16h2M15 11h2M15 15h2M15 19h2' }]],
      tower: [['path', { d: 'M10 21V8h4v13M8 21h8M9 8l3-5 3 5M11 3h2M7 12h2M15 12h2' }]],
      home: [['path', { d: 'M3 11l9-7 9 7M5 10v11h14V10M9 21v-6h6v6' }]],
      shop: [['path', { d: 'M4 10l1.5-6h13L20 10M4 10h16M5 10v11h14V10M9 21v-6h6v6' }], ['path', { d: 'M4 10c0 1.5 1.2 2.5 2.6 2.5S9 11.5 9 10c0 1.5 1.2 2.5 2.6 2.5S14 11.5 14 10c0 1.5 1.2 2.5 2.6 2.5S19 11.5 19 10' }]],
      pagoda: [['path', { d: 'M12 2l5 4H7zM9 6h6v3h3l-3 2H9L6 9h3zM9 11h6v3h4l-4 2H9l-4-2h4zM10 16h4v5h-4zM8 21h8' }]],
      temple: [['path', { d: 'M3 10l9-6 9 6M5 10h14M6 10v7M18 10v7M4 17h16M2 21h20M9 17v4M15 17v4' }]],
      dome: [['path', { d: 'M4 20h16M5 20V11a7 7 0 0 1 14 0v9M12 4V2M9 8a3.5 3.5 0 0 1 7 0' }]],
      lighthouse: [['path', { d: 'M9 21l1-12h4l1 12M8 21h8M10 9V6h4v3M9 3l3-1 3 1M6 7l2 1M18 7l-2 1M4 4l3 2M20 4l-3 2' }]],
      wall: [['path', { d: 'M3 21V10l3-2v2l3-2v2l3-2v2l3-2v2l3-2v13M3 14h18M3 18h18' }]],
      bridge: [['path', { d: 'M2 17h20M4 17V9M20 17V9M4 13c5-6 11-6 16 0M8 17v-4M12 17v-5M16 17v-4' }]],
      yurt: [['path', { d: 'M3 20h18M5 20v-7l7-6 7 6v7M5 13h14M12 7V4M9 20v-4h6v4' }]],
      tree: [['path', { d: 'M12 22v-7M8 15a5 5 0 1 1 1.8-9.7A5.5 5.5 0 0 1 20 8a4 4 0 0 1-2 7z' }]],
      pine: [['path', { d: 'M12 22v-5M6 16l6-5 6 5M7 12l5-4 5 4M9 8l3-3 3 3M5 16h14' }]],
      willow: [['path', { d: 'M12 22v-6M12 16c-5 0-7-3-7-6M12 16c5 0 7-3 7-6M4 9c1 5 3 8 6 9M20 9c-1 5-3 8-6 9' }]],
      palm: [['path', { d: 'M12 22c0-7 1-12 4-16M9 22c0-6 .5-11 3-15M12 7c-4-1-7 1-8 4M12 7c4-1 7 1 8 4M12 7c-3-3-2-5-1-6M12 7c3-3 2-5 1-6' }]],
      bamboo: [['path', { d: 'M8 22V4M15 22V7M8 8h7M8 13h7M8 18h7M5 4h6M12 7h6' }]],
      flower: [['path', { d: 'M12 14c-2 0-3.5-1.2-3.5-3S10 8 12 8s3.5 1.2 3.5 3S14 14 12 14zM12 14v7M12 10c-2-2-2-4 0-5 2 1 2 3 0 5zM12 10c2-2 2-4 0-5' }]],
      rock: [['path', { d: 'M3 20l3-9 5-4 6 3 4 10zM8 8l2 4 4-2' }]],
      user: [['circle', { cx: 12, cy: 8, r: 3.2 }], ['path', { d: 'M5 21c0-4 3-7 7-7s7 3 7 7' }]],
      paw: [['circle', { cx: 8, cy: 7, r: 1.5 }], ['circle', { cx: 12, cy: 5.5, r: 1.6 }], ['circle', { cx: 16, cy: 7, r: 1.5 }], ['path', { d: 'M12 11c-3 0-5 2.5-5 5 0 2 1.6 3.5 3.6 3.5 1 0 1.4-.4 2.4-.4s1.4.4 2.4.4c2 0 3.6-1.5 3.6-3.5 0-2.5-2-5-5-5z' }]],
      bird: [['path', { d: 'M3 13c4-1 6-4 9-4 3 0 5 2 7 3-3 0-4 2-7 2-4 0-6 3-9 3M14 8l1-3 3-1-2 3' }]],
      boat: [['path', { d: 'M3 15h18l-3 5H6zM7 15V8h8v7M15 8l4 7M12 8V4' }]],
      car: [['path', { d: 'M3 16h18M4 16l2-6h12l2 6M6 16v3M18 16v3M7 10l1-3h8l1 3M6 13h12' }], ['circle', { cx: 7, cy: 16, r: 1.4 }], ['circle', { cx: 17, cy: 16, r: 1.4 }]],
      bus: [['rect', { x: 3, y: 5, width: 18, height: 12, rx: 2 }], ['path', { d: 'M3 11h18M7 17v3M17 17v3M7 8h3M14 8h3' }]],
      bike: [['circle', { cx: 6, cy: 17, r: 3 }], ['circle', { cx: 18, cy: 17, r: 3 }], ['path', { d: 'M6 17l4-7h5l3 7M9 10h4M12 10l2 7M15 6h3' }]],
      lamp: [['path', { d: 'M12 21V5M8 5h8l2-2H6zM9 5l1 3h4l1-3M8 21h8' }]],
      bench: [['path', { d: 'M3 12h18M3 15h18M5 12V8h14v4M6 15v5M18 15v5' }]],
      stall: [['path', { d: 'M3 10h18L19 6H5zM4 10v10h16V10M8 14h3M14 14h3M8 17h3M14 17h3' }]],
      lantern: [['path', { d: 'M12 2v3M8 7h8l1 5-5 4-5-4zM9 18h6M12 16v4M10 21h4' }]],
      flag: [['path', { d: 'M6 22V3M6 4h12l-2 4 2 4H6' }]],
      sign: [['path', { d: 'M12 3v18M6 8h12l-2 3 2 3H6zM9 21h6' }]],
      fountain: [['path', { d: 'M3 20h18M6 20v-5h12v5M12 15V8M8 12c0-2 2-4 4-4s4 2 4 4M12 4v2' }]],
      photo: [['rect', { x: 3, y: 4, width: 18, height: 16, rx: 2 }], ['circle', { cx: 9, cy: 10, r: 1.5 }], ['path', { d: 'M4 18l5-5 4 4 3-3 4 4' }]],
      image: [['rect', { x: 3, y: 4, width: 18, height: 16, rx: 2 }], ['circle', { cx: 9, cy: 10, r: 1.5 }], ['path', { d: 'M4 18l5-5 4 4 3-3 4 4' }]],
      clock: [['circle', { cx: 12, cy: 12, r: 9 }], ['path', { d: 'M12 7v5l3 2' }]],
      timeline: [['path', { d: 'M3 12h18M7 8v8M12 5v14M17 8v8' }], ['circle', { cx: 7, cy: 12, r: 1.5 }], ['circle', { cx: 12, cy: 12, r: 1.5 }], ['circle', { cx: 17, cy: 12, r: 1.5 }]],
      download: [['path', { d: 'M12 3v12M7 10l5 5 5-5M4 20h16' }]],
      upload: [['path', { d: 'M12 16V4M7 9l5-5 5 5M4 20h16' }]],
      settings: [['circle', { cx: 12, cy: 12, r: 3 }], ['path', { d: 'M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1' }]],
      sliders: [['path', { d: 'M4 7h10M18 7h2M4 17h2M10 17h10' }], ['circle', { cx: 16, cy: 7, r: 2 }], ['circle', { cx: 8, cy: 17, r: 2 }]],
      close: [['path', { d: 'M6 6l12 12M18 6L6 18' }]],
      check: [['path', { d: 'M4 12l5 5L20 6' }]],
      chevronLeft: [['path', { d: 'M15 5l-7 7 7 7' }]],
      chevronRight: [['path', { d: 'M9 5l7 7-7 7' }]],
      chevronDown: [['path', { d: 'M5 9l7 7 7-7' }]],
      eye: [['path', { d: 'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z' }], ['circle', { cx: 12, cy: 12, r: 2.6 }]],
      refresh: [['path', { d: 'M20 11a8 8 0 1 0-2 5M20 4v7h-7' }]],
      play: [['path', { d: 'M8 5l11 7-11 7z', fill: 'currentColor' }]],
      pause: [['rect', { x: 7, y: 5, width: 3.5, height: 14, rx: 1, fill: 'currentColor', stroke: 'none' }], ['rect', { x: 14, y: 5, width: 3.5, height: 14, rx: 1, fill: 'currentColor', stroke: 'none' }]],
      grid: [['path', { d: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z' }]],
      expand: [['path', { d: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5' }]],
      palette: [['path', { d: 'M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.4-2-.7-1.2.1-2.5 1.6-2.5H17a4 4 0 0 0 4-4A9 9 0 0 0 12 3z' }], ['circle', { cx: 8, cy: 9, r: 1.2, fill: 'currentColor' }], ['circle', { cx: 12, cy: 7, r: 1.2, fill: 'currentColor' }], ['circle', { cx: 16, cy: 9, r: 1.2, fill: 'currentColor' }]],
      pin: [['path', { d: 'M12 22s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12z' }], ['circle', { cx: 12, cy: 10, r: 2.5 }]],
      heart: [['path', { d: 'M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z' }]],
      star: [['path', { d: 'M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z', fill: 'currentColor' }]],
      arrowRight: [['path', { d: 'M4 12h16M14 6l6 6-6 6' }]],
      edit: [['path', { d: 'M4 20h4L20 8l-4-4L4 16zM14 6l4 4' }]],
      compass: [['circle', { cx: 12, cy: 12, r: 9 }], ['path', { d: 'M15.5 8.5l-2 5-5 2 2-5z' }]],
      target: [['circle', { cx: 12, cy: 12, r: 8 }], ['circle', { cx: 12, cy: 12, r: 3 }], ['path', { d: 'M12 2v3M12 19v3M2 12h3M19 12h3' }]],
      zoomIn: [['circle', { cx: 10.5, cy: 10.5, r: 6.5 }], ['path', { d: 'M15.5 15.5L21 21M10.5 7v7M7 10.5h7' }]],
      zoomOut: [['circle', { cx: 10.5, cy: 10.5, r: 6.5 }], ['path', { d: 'M15.5 15.5L21 21M7 10.5h7' }]],
      move: [['path', { d: 'M12 2v20M2 12h20M12 2l-3 3M12 2l3 3M12 22l-3-3M12 22l3-3M2 12l3-3M2 12l3 3M22 12l-3-3M22 12l-3 3' }]],
      rotate: [['path', { d: 'M4 10a8 8 0 1 1 2 7M4 4v6h6' }]],
      panel: [['rect', { x: 3, y: 4, width: 18, height: 16, rx: 2 }], ['path', { d: 'M9 4v16' }]],
      file: [['path', { d: 'M6 2h8l5 5v15H6zM14 2v6h5' }]],
      share: [['circle', { cx: 18, cy: 5, r: 2.5 }], ['circle', { cx: 6, cy: 12, r: 2.5 }], ['circle', { cx: 18, cy: 19, r: 2.5 }], ['path', { d: 'M8 11l8-5M8 13l8 5' }]],
      message: [['path', { d: 'M21 12a8 8 0 0 1-8 8H5l-2 2V12a9 9 0 0 1 9-9 9 9 0 0 1 9 9z' }], ['path', { d: 'M8 11h8M8 15h5' }]],
      wind: [['path', { d: 'M3 8h11a3 3 0 1 0-3-3M3 12h16a2.5 2.5 0 1 1-2.5 2.5M3 16h7' }]],
      route: [['circle', { cx: 6, cy: 19, r: 2 }], ['circle', { cx: 18, cy: 5, r: 2 }], ['path', { d: 'M8 19h6a4 4 0 0 0 0-8H9a4 4 0 0 1 0-8h7' }]],
      location: [['path', { d: 'M12 21s-6-5.5-6-10a6 6 0 1 1 12 0c0 4.5-6 10-6 10z' }], ['circle', { cx: 12, cy: 11, r: 2 }]],
      info: [['circle', { cx: 12, cy: 12, r: 9 }], ['path', { d: 'M12 11v6M12 7v1' }]],
      lightbulb: [['path', { d: 'M9 18h6M10 21h4M8 14a5 5 0 1 1 8 0c-1 1-1 2-1 3H9c0-1 0-2-1-3z' }]],
      screenshot: [['path', { d: 'M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4M8 12h8M12 8v8' }]],
      orbit: [['circle', { cx: 12, cy: 12, r: 4 }], ['ellipse', { cx: 12, cy: 12, rx: 10, ry: 4, transform: 'rotate(-25 12 12)' }]],
      tag: [['path', { d: 'M3 12l9-9h8v8l-9 9z' }], ['circle', { cx: 16, cy: 8, r: 1.4 }]],
      more: [['circle', { cx: 5, cy: 12, r: 1.3, fill: 'currentColor' }], ['circle', { cx: 12, cy: 12, r: 1.3, fill: 'currentColor' }], ['circle', { cx: 19, cy: 12, r: 1.3, fill: 'currentColor' }]],
      layers: [['path', { d: 'M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5' }]],
      box: [['path', { d: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9' }]],
      cube: [['path', { d: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9' }]],
      mail: [['rect', { x: 3, y: 5, width: 18, height: 14, rx: 2 }], ['path', { d: 'M3 7l9 6 9-6' }]],
    };

    function Icon(props) {
      const name = props.name || 'cube';
      const size = props.size || 16;
      const spec = ICONS[name] || ICONS.cube;
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: props.strokeWidth == null ? 1.6 : props.strokeWidth,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        className: props.className,
        'aria-hidden': 'true',
        focusable: 'false',
      }, spec.map(function (item, index) {
        const tag = item[0];
        const attrs = Object.assign({ key: index }, item[1]);
        return h(tag, attrs);
      }));
    }

    function LogoMark(props) {
      const size = props.size || 24;
      return h('svg', {
        width: size, height: size, viewBox: '0 0 64 64', 'aria-hidden': 'true', focusable: 'false',
      },
      h('defs', null,
        h('linearGradient', { id: 'ms-logo-sky', x1: '0', y1: '0', x2: '1', y2: '1' },
          h('stop', { offset: '0', stopColor: '#a6dceb' }),
          h('stop', { offset: '0.55', stopColor: '#4b95b6' }),
          h('stop', { offset: '1', stopColor: '#183f59' })
        )
      ),
      h('circle', { cx: 32, cy: 31, r: 19, fill: 'url(#ms-logo-sky)' }),
      h('path', { d: 'M14 38c5-8 9-11 13-6 3.5 4.4 6 3.5 10-2 4.8-6.6 9.3-2.3 13 7v5H14Z', fill: '#d7ede9', opacity: '0.9' }),
      h('path', { d: 'M14 41c7-3 12-2 18 1 6 3 11 2 18-1v7H14Z', fill: '#2b5c61' }),
      h('path', { d: 'M35 44c-1-7 .5-12 4-16', fill: 'none', stroke: '#f8f1df', strokeWidth: '1.7', strokeLinecap: 'round' }),
      h('circle', { cx: 39, cy: 28, r: 2.2, fill: '#ffe2a3' }),
      h('ellipse', { cx: 32, cy: 40, rx: 27, ry: 8.5, fill: 'none', stroke: '#e7bb70', strokeWidth: '1.8', transform: 'rotate(-18 32 40)' }),
      h('circle', { cx: 56.2, cy: 34.3, r: 2.4, fill: '#ffe2a3' }),
      h('circle', { cx: 32, cy: 31, r: 19, fill: 'none', stroke: '#f5edd9', strokeOpacity: '0.35' })
      );
    }

    function MemoSphereIcon(props) {
      const size = props.size || 22;
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 64 64',
        fill: 'none',
        'aria-hidden': 'true',
        focusable: 'false',
      },
      h('circle', { cx: 32, cy: 32, r: 21, stroke: 'currentColor', strokeWidth: '2.2', opacity: props.active ? 1 : 0.82 }),
      h('path', { d: 'M14 42c5-9 10-12 15-7 3.6 3.6 6.2 2 9.6-2.8 3.8-5.4 7.2-2.2 11.4 9.8', stroke: 'currentColor', strokeWidth: '2.4', strokeLinecap: 'round', opacity: props.active ? 0.95 : 0.7 }),
      h('path', { d: 'M20 46h24', stroke: 'currentColor', strokeWidth: '2.2', strokeLinecap: 'round', opacity: 0.55 }),
      h('ellipse', { cx: 32, cy: 38, rx: 26, ry: 8, stroke: 'currentColor', strokeWidth: '1.6', transform: 'rotate(-18 32 38)', opacity: 0.65 }),
      h('circle', { cx: 53, cy: 33, r: 2.6, fill: 'currentColor', opacity: 0.9 })
      );
    }

    const TYPE_ICONS = {
      glassTower: 'building', tower: 'tower', house: 'home', shop: 'shop', pagoda: 'pagoda',
      temple: 'temple', courtyard: 'home', dome: 'dome', lighthouse: 'lighthouse',
      wall: 'wall', bridge: 'bridge', stiltHouse: 'home', yurt: 'yurt', station: 'building',
      dogSled: 'paw', mailbox: 'mail',
      tree: 'tree', pine: 'pine', willow: 'willow', palm: 'palm', bamboo: 'bamboo',
      flower: 'flower', rock: 'rock', person: 'user', child: 'user', panda: 'paw',
      cat: 'paw', dog: 'paw', bird: 'bird', boat: 'boat', car: 'car', bus: 'bus',
      bike: 'bike', lamp: 'lamp', bench: 'bench', stall: 'shop', lantern: 'lantern',
      flag: 'flag', sign: 'sign', fountain: 'fountain', photoFrame: 'photo',
    };

    function Section(props) {
      return h('div', { className: 'ms-section' },
        h('div', { className: 'ms-section-head' },
          h('div', { className: 'ms-section-title' }, props.title),
          props.hint ? h('div', { className: 'ms-section-hint' }, props.hint) : null
        ),
        props.children
      );
    }

    function Field(props) {
      return h('div', { className: 'ms-field' + (props.className ? ' ' + props.className : '') },
        props.label ? h('label', null,
          h('span', null, props.label),
          props.em ? h('em', null, props.em) : null
        ) : null,
        props.children
      );
    }

    function Toggle(props) {
      return h('div', { className: 'ms-toggle-row' },
        h('span', null, props.label),
        h('button', {
          type: 'button',
          className: 'ms-switch',
          role: 'switch',
          'aria-checked': props.checked ? 'true' : 'false',
          'aria-label': props.label,
          onClick: function () { props.onChange(!props.checked); },
        })
      );
    }

    function WeatherIcon(props) {
      const map = { clear: 'sun', cloudy: 'cloud', rain: 'rain', snow: 'snow', mist: 'fog' };
      return h(Icon, { name: map[props.id] || 'sun', size: props.size || 13 });
    }

    function Modal(props) {
      useEffect(function () {
        function onKey(e) { if (e.key === 'Escape' && props.onClose) props.onClose(); }
        document.addEventListener('keydown', onKey);
        return function () { document.removeEventListener('keydown', onKey); };
      }, [props.onClose]);
      return h('div', {
        className: 'ms-modal-backdrop',
        role: 'presentation',
        onMouseDown: function (e) { if (e.target === e.currentTarget && props.onClose) props.onClose(); },
      },
      h('div', {
        className: 'ms-modal' + (props.wide ? ' ms-modal-wide' : '') + (props.photo ? ' ms-modal-photo' : ''),
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': props.title || 'MemoSphere',
      },
      props.head !== false ? h('div', { className: 'ms-modal-head' },
        h('div', { style: { minWidth: 0 } },
          props.kicker ? h('div', { className: 'ms-modal-kicker' }, props.kicker) : null,
          h('h3', { className: 'ms-modal-title' }, props.title),
          props.sub ? h('p', { className: 'ms-modal-sub' }, props.sub) : null
        ),
        props.onClose ? h('button', { type: 'button', className: 'ms-modal-close', onClick: props.onClose, 'aria-label': '关闭' }, h(Icon, { name: 'close', size: 16 })) : null
      ) : null,
      props.children
      ));
    }

    function ConfirmModal(props) {
      if (!props.open) return null;
      return h(Modal, {
        title: props.title || '确认操作',
        kicker: 'MEMOSPHERE · CONFIRM',
        sub: props.message,
        onClose: props.onCancel,
      },
      h('div', { className: 'ms-form-actions' },
        h('button', { type: 'button', className: 'ms-ghost-btn', onClick: props.onCancel }, '先不了'),
        h('button', { type: 'button', className: 'ms-primary-btn', style: { background: 'var(--ms-danger)' }, onClick: props.onConfirm }, props.confirmText || '确认')
      ));
    }

    function Lightbox(props) {
      if (!props.photo) return null;
      return h(Modal, {
        title: props.photo.caption || '旅行照片',
        kicker: 'MEMOSPHERE · MEMORY',
        onClose: props.onClose,
        photo: true,
        head: true,
      },
      h('img', { className: 'ms-lightbox-img', src: props.photo.dataUrl, alt: props.photo.caption || '旅行照片' }),
      h('div', { className: 'ms-lightbox-caption' },
        h('span', null, props.photo.caption || '未命名记忆'),
        h('button', { type: 'button', onClick: function () { props.onAddScene && props.onAddScene(props.photo); } }, '放入 3D 场景 →')
      ));
    }

    function AddTripModal(props) {
      const initial = props.initialCity || CITIES[0];
      const [title, setTitle] = useState('');
      const [cityId, setCityId] = useState(initial.id);
      const [date, setDate] = useState($.today());
      const [hour, setHour] = useState(initial.bestHour);
      const [weather, setWeather] = useState(initial.bestWeather);
      const [mood, setMood] = useState('平静');
      const [notes, setNotes] = useState('');
      const city = CITY_BY_ID[cityId] || CITIES[0];

      function chooseCity(id) {
        const c = CITY_BY_ID[id];
        setCityId(id);
        setHour(c.bestHour);
        setWeather(c.bestWeather);
        if (!title.trim()) setTitle(c.name + ' · ' + c.tagline.split('，')[0]);
      }

      function submit(e) {
        e.preventDefault();
        props.onCreate({
          cityId,
          date,
          title: title.trim() || (city.name + '的旅行'),
          hour,
          weather,
          mood,
          notes,
        });
      }

      return h(Modal, {
        title: '新增一个时间节点',
        kicker: 'A NEW PIN ON THE TIMELINE',
        sub: '选一座城、一个日子和一种光，MemoSphere 会为它生成一座可以走进去的 3D 场景。',
        onClose: props.onClose,
        wide: true,
      },
      h('form', { onSubmit: submit },
        h('div', { className: 'ms-form-grid' },
          h('div', { className: 'ms-full' },
            h(Field, { label: '旅行主题', em: '之后可以修改' },
              h('input', { className: 'ms-input', value: title, onChange: function (e) { setTitle(e.target.value); }, placeholder: '例如：苍山洱海，风把云吹成一条线', autoFocus: true })
            )
          ),
          h('div', { className: 'ms-field' },
            h('label', null, h('span', null, '日期')),
            h('input', { className: 'ms-input', type: 'date', value: date, onChange: function (e) { setDate(e.target.value); } })
          ),
          h('div', { className: 'ms-field' },
            h('label', null, h('span', null, '心情')),
            h('select', { className: 'ms-select', value: mood, onChange: function (e) { setMood(e.target.value); } },
              MOODS.map(function (m) { return h('option', { key: m, value: m }, m); })
            )
          ),
          h('div', { className: 'ms-field ms-full' },
            h('label', null, h('span', null, '地点 · 点击地图标记'), h('em', null, city.en + ' · ' + city.lon.toFixed(2) + '°E ' + city.lat.toFixed(2) + '°N')),
            h(ChinaMap, { cityId, onPick: chooseCity, compact: true, height: 190 })
          ),
          h('div', { className: 'ms-field ms-full' },
            h('label', null, h('span', null, '城市')),
            h('div', { className: 'ms-city-choice-grid' },
              CITIES.map(function (c) {
                return h('button', {
                  key: c.id, type: 'button',
                  className: 'ms-city-choice' + (c.id === cityId ? ' is-active' : ''),
                  onClick: function () { chooseCity(c.id); },
                }, h('strong', null, c.name), h('span', null, c.province));
              })
            )
          ),
          h('div', { className: 'ms-field' },
            h('label', null, h('span', null, '时刻'), h('em', null, $.hourLabel(hour))),
            h('input', {
              className: 'ms-range', type: 'range', min: 4, max: 23, step: 0.1, value: hour,
              style: { '--range-p': ((hour - 4) / 19 * 100) + '%' },
              onChange: function (e) { setHour(Number(e.target.value)); },
            })
          ),
          h('div', { className: 'ms-field' },
            h('label', null, h('span', null, '天气')),
            h('div', { className: 'ms-weather-row' },
              WEATHERS.map(function (w) {
                return h('button', {
                  key: w.id, type: 'button',
                  className: 'ms-weather-btn' + (w.id === weather ? ' is-active' : ''),
                  onClick: function () { setWeather(w.id); },
                }, h(WeatherIcon, { id: w.id }), h('span', null, w.name));
              })
            )
          ),
          h('div', { className: 'ms-field ms-full' },
            h('label', null, h('span', null, '第一段旅行手记'), h('em', null, '可留空')),
            h('textarea', { className: 'ms-textarea', value: notes, onChange: function (e) { setNotes(e.target.value); }, placeholder: '记下当时的风、声音、气味，或一句想对自己说的话……' })
          )
        ),
        h('div', { className: 'ms-form-actions' },
          h('button', { type: 'button', className: 'ms-ghost-btn', onClick: props.onClose }, '取消'),
          h('button', { type: 'submit', className: 'ms-primary-btn' }, '把它钉上时间轴')
        )
      ));
    }

    function ChinaMap(props) {
      const cityId = props.cityId;
      const height = props.height || 250;
      const mapW = 620;
      const mapH = 380;
      const project = function (c) {
        return { x: (c.lon - 72) * 9.2, y: (54 - c.lat) * 10.0 };
      };
      const active = CITY_BY_ID[cityId];
      const ap = active ? project(active) : null;
      return h('div', { className: 'ms-map-wrap' },
        h('svg', { className: 'ms-map-svg', viewBox: '0 0 ' + mapW + ' ' + mapH, style: { maxHeight: height + 'px' }, role: 'img', 'aria-label': '中国旅行足迹地图' },
          h('path', { className: 'ms-map-outline', d: CHINA_PATH }),
          h('path', { className: 'ms-map-river', d: 'M70 164 C150 150 205 196 270 188 C340 180 405 208 470 224' }),
          h('path', { className: 'ms-map-river', d: 'M118 122 C180 110 235 118 292 148 C340 174 382 160 432 158' }),
          CITIES.map(function (c) {
            const p = project(c);
            const isActive = c.id === cityId;
            return h('g', {
              key: c.id,
              className: 'ms-map-dot' + (isActive ? ' is-active' : ''),
              onClick: function () { props.onPick && props.onPick(c.id); },
              role: 'button',
              tabIndex: 0,
              'aria-label': '把当前节点标记到' + c.name,
              onKeyDown: function (e) { if (e.key === 'Enter' && props.onPick) props.onPick(c.id); },
            },
            h('title', null, c.name + ' · ' + c.province + ' · ' + c.tagline),
            isActive ? h('circle', { cx: p.x, cy: p.y, r: 14, fill: 'rgba(243,212,154,.22)', stroke: 'none' }) : null,
            h('circle', { cx: p.x, cy: p.y, r: isActive ? 7.2 : 4.8 }),
            isActive ? h('path', { className: 'ms-map-pin', d: 'M' + p.x + ' ' + (p.y - 14) + ' l7 11 l-7 6 l-7 -6 z' }) : null,
            isActive ? h('text', {
              x: p.x + (p.x > 420 ? -9 : 9),
              y: p.y + 4,
              textAnchor: p.x > 420 ? 'end' : 'start',
            }, c.name) : null
            );
          })
        ),
        h('div', { className: 'ms-map-coord' },
          h('span', null, '当前标记'),
          active ? h('strong', null, active.name + ' · ' + active.lon.toFixed(2) + '°E / ' + active.lat.toFixed(2) + '°N') : null
        )
      );
    }

    function Timeline(props) {
      const trackRef = useRef(null);
      const nodeRefs = useRef({});
      useEffect(function () {
        const node = nodeRefs.current[props.activeId];
        if (node && node.scrollIntoView) {
          try { node.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); } catch (err) { /* older browsers */ }
        }
      }, [props.activeId]);
      return h('div', { className: 'ms-timeline' },
        h('div', { className: 'ms-timeline-shell' },
          h('div', { className: 'ms-timeline-head' },
            h('div', { className: 'ms-timeline-title' },
              h(Icon, { name: 'timeline', size: 13 }),
              h('span', null, '旅行时间轴'),
              h('em', null, props.trips.length + ' 个时间节点 · 点击回到那一天，悬停可删除')
            ),
            h('button', { type: 'button', className: 'ms-timeline-add', onClick: props.onAdd },
              h(Icon, { name: 'plus', size: 11 }), h('span', null, '新节点')
            )
          ),
          h('div', { className: 'ms-timeline-track', ref: trackRef },
            props.trips.map(function (trip) {
              const city = CITY_BY_ID[trip.cityId] || CITIES[0];
              return h('div', {
                key: trip.id,
                className: 'ms-node-wrap',
                ref: function (node) { if (node) nodeRefs.current[trip.id] = node; },
              },
              h('button', {
                type: 'button',
                className: 'ms-node' + (trip.id === props.activeId ? ' is-active' : ''),
                onClick: function () { props.onSelect(trip.id); },
                'aria-current': trip.id === props.activeId ? 'true' : undefined,
                title: city.name + ' · ' + trip.title,
              },
              h('span', { className: 'ms-node-dot' }),
              h('span', { className: 'ms-node-date' },
                h('span', null, $.dateLabel(trip.date)),
                h(WeatherIcon, { id: trip.weather, size: 9 })
              ),
              h('span', { className: 'ms-node-title' }, trip.title),
              h('span', { className: 'ms-node-meta' },
                h(Icon, { name: 'location', size: 8 }),
                h('span', null, city.name),
                trip.photos && trip.photos.length ? h('span', null, '· ' + trip.photos.length + ' 张') : null
              )
              ),
              h('button', {
                type: 'button',
                className: 'ms-node-delete',
                title: '删除这个时间节点',
                'aria-label': '删除时间节点 ' + trip.title,
                onClick: function (e) { e.stopPropagation(); if (props.onDelete) props.onDelete(trip.id); },
              }, h(Icon, { name: 'close', size: 9 }))
              );
            })
          )
        )
      );
    }

    function PhotoGrid(props) {
      const inputRef = useRef(null);
      const photos = props.photos || [];
      return h('div', null,
        h('label', { className: 'ms-upload' },
          h(Icon, { name: 'camera', size: 20 }),
          h('span', null, props.busy ? '正在把照片放进旅行档案…' : '选择照片 · 同步到当前时间节点'),
          h('em', { style: { fontStyle: 'normal', fontSize: '9px', color: 'var(--ms-faint)' } }, '支持 JPG / PNG / WebP，自动压缩后保存在本机'),
          h('input', {
            type: 'file', accept: 'image/*', multiple: true,
            onChange: function (e) { props.onFiles(e.target.files); e.target.value = ''; },
          })
        ),
        photos.length ? h('div', { className: 'ms-gallery-grid', style: { marginTop: '10px' } },
          photos.map(function (photo) {
            return h('div', { key: photo.id, className: 'ms-gallery-card' },
              h('div', { className: 'ms-gallery-img', onClick: function () { props.onOpen(photo); } },
                h('img', { src: photo.dataUrl, alt: photo.caption || '旅行照片', loading: 'lazy' }),
                photo.id === props.coverId ? h('span', { className: 'ms-photo-count', style: { left: '5px', right: 'auto' } }, '封面') : null
              ),
              h('div', { className: 'ms-gallery-body' },
                h('input', {
                  className: 'ms-gallery-caption',
                  value: photo.caption || '',
                  placeholder: '写一句照片说明…',
                  onChange: function (e) { props.onCaption(photo.id, e.target.value); },
                  'aria-label': '照片说明',
                }),
                h('div', { className: 'ms-gallery-actions' },
                  h('button', { type: 'button', title: '放入 3D 场景', onClick: function () { props.onAddScene(photo); } }, h(Icon, { name: 'box', size: 11 })),
                  h('button', { type: 'button', title: '设为封面', onClick: function () { props.onCover(photo.id); } }, h(Icon, { name: 'star', size: 11 })),
                  h('button', { type: 'button', className: 'is-danger', title: '删除照片', onClick: function () { props.onDelete(photo.id); } }, h(Icon, { name: 'trash', size: 11 }))
                )
              )
            );
          })
        ) : h('div', { className: 'ms-empty', style: { marginTop: '10px' } }, '还没有照片。把手机里的旅行照片拖进来，它们会出现在这个时间节点和 3D 场景里的记忆相框中。')
      );
    }

    const RATING_LABELS = [
      { key: 'visual', label: '视觉与沉浸感' },
      { key: 'ease', label: '操作是否顺手' },
      { key: 'timeline', label: '时间轴是否直观' },
      { key: 'performance', label: '流畅度与响应' },
      { key: 'emotion', label: '是否唤起旅行记忆' },
    ];

    function FeedbackPanel(props) {
      const [name, setName] = useState('');
      const [role, setRole] = useState('同学');
      const [comment, setComment] = useState('');
      const [ratings, setRatings] = useState({ visual: 4, ease: 4, timeline: 4, performance: 4, emotion: 4 });
      const feedbacks = props.feedbacks || [];
      const avg = feedbacks.length ? (feedbacks.reduce(function (sum, f) { return sum + (f.score || 0); }, 0) / feedbacks.length) : 0;

      function setRating(key, value) {
        setRatings(function (prev) { return Object.assign({}, prev, { [key]: value }); });
      }

      function submit(e) {
        e.preventDefault();
        const score = RATING_LABELS.reduce(function (sum, r) { return sum + (ratings[r.key] || 0); }, 0) / RATING_LABELS.length;
        props.onSubmit({
          id: $.uid('fb'),
          name: name.trim() || '匿名体验者',
          role: role.trim() || '同学',
          ratings: Object.assign({}, ratings),
          score: Math.round(score * 10) / 10,
          comment: comment.trim(),
          createdAt: new Date().toISOString(),
        });
        setComment('');
      }

      return h('div', null,
        h('div', { className: 'ms-feedback-hero' },
          h('h4', null, '邀请一位同学，一起走进你的时间轴'),
          h('p', null, '请同学独立完成：① 点一个时间节点；② 旋转并缩放 3D 场景；③ 添加/移动一个元素；④ 在地图上换一座城；⑤ 写一句反馈。整个过程约 4 分钟。'),
          h('div', { className: 'ms-stat-row', style: { marginTop: '10px' } },
            h('div', { className: 'ms-stat' }, h('strong', null, String(feedbacks.length)), h('span', null, '份反馈')),
            h('div', { className: 'ms-stat' }, h('strong', null, avg ? avg.toFixed(1) : '—'), h('span', null, '平均分')),
            h('div', { className: 'ms-stat' }, h('strong', null, 'v1.0'), h('span', null, '可测试版本'))
          )
        ),
        h('div', { className: 'ms-section-title', style: { marginBottom: '5px' } }, '体验打分'),
        h('form', { onSubmit: submit },
          RATING_LABELS.map(function (r) {
            return h('div', { className: 'ms-rating', key: r.key },
              h('span', { className: 'ms-rating-label' }, r.label),
              h('div', { className: 'ms-rating-scale', role: 'group', 'aria-label': r.label },
                [1, 2, 3, 4, 5].map(function (n) {
                  return h('button', {
                    key: n, type: 'button',
                    className: ratings[r.key] === n ? 'is-active' : '',
                    onClick: function () { setRating(r.key, n); },
                    'aria-label': r.label + ' ' + n + ' 分',
                    'aria-pressed': ratings[r.key] === n ? 'true' : 'false',
                  }, String(n));
                })
              )
            );
          }),
          h('div', { className: 'ms-row', style: { marginTop: '6px' } },
            h('input', { className: 'ms-input', value: name, onChange: function (e) { setName(e.target.value); }, placeholder: '同学的名字（可匿名）' }),
            h('input', { className: 'ms-input', value: role, onChange: function (e) { setRole(e.target.value); }, placeholder: '身份' })
          ),
          h('textarea', {
            className: 'ms-textarea', value: comment,
            onChange: function (e) { setComment(e.target.value); },
            placeholder: '哪一刻让你惊喜？哪里卡住了？如果只能改一件事，你会改什么？',
            style: { marginTop: '7px' },
          }),
          h('button', { type: 'submit', className: 'ms-primary-btn', style: { width: '100%', marginTop: '8px' } }, '收下这份反馈'),
          h('button', { type: 'button', className: 'ms-link-btn', onClick: props.onExport, style: { marginLeft: '2px' } }, '导出全部反馈 →')
        ),
        feedbacks.length ? h('div', { style: { marginTop: '16px' } },
          h('div', { className: 'ms-section-title', style: { marginBottom: '7px' } }, '反馈记录'),
          h('div', { className: 'ms-feedback-list' },
            feedbacks.map(function (f) {
              return h('div', { className: 'ms-feedback-item', key: f.id },
                h('div', { className: 'ms-feedback-item-head' },
                  h('strong', null, f.name + ' · ' + f.role),
                  h('span', { className: 'ms-feedback-score' }, '★ ' + (f.score || 0).toFixed(1))
                ),
                f.comment ? h('p', null, f.comment) : h('p', { className: 'ms-faint' }, '只留下了分数。'),
                h('div', { className: 'ms-faint', style: { fontSize: '8.5px', marginTop: '3px' } }, $.dateLabel(f.createdAt ? f.createdAt.slice(0, 10) : ''))
              );
            })
          )
        ) : null,
        h('div', { className: 'ms-right-foot', style: { marginTop: '16px' } },
          h('strong', { style: { color: 'var(--ms-muted)' } }, '迭代记录'),
          h('div', null, 'v1.0 · 时间轴 / 3D 场景 / 地图迁移 / 照片入景 / 体验反馈'),
          h('div', null, '下一步候选：多人共同编辑、真实 GPS 轨迹、导出 360° 明信片。')
        )
      );
    }

    function RightPanel(props) {
      const trip = props.trip;
      const city = props.city;
      const photos = trip.photos || [];
      const cover = photos.find(function (p) { return p.id === trip.coverPhotoId; }) || photos[0];
      const days = $.daysBetween(trip.date, trip.endDate || trip.date);
      return h('aside', { className: 'ms-right' },
        h('div', { className: 'ms-cover' },
          cover ? h('img', { src: cover.dataUrl, alt: cover.caption || trip.title }) : null,
          h('div', { className: 'ms-cover-badge' }, city.en),
          h('div', { className: 'ms-cover-copy' },
            h('small', null, 'MEMORY OF ' + $.year(trip.date)),
            h('strong', null, trip.title)
          )
        ),
        h('div', { className: 'ms-right-title' }, h('span', null, '旅行档案'), h('span', { className: 'ms-nowrap' }, $.dateLabel(trip.date))),
        h('div', { className: 'ms-meta-grid' },
          h('div', { className: 'ms-meta-card' }, h('small', null, '地点'), h('strong', null, city.name + ' · ' + city.province)),
          h('div', { className: 'ms-meta-card' }, h('small', null, '心情'), h('strong', null, trip.mood || '平静')),
          h('div', { className: 'ms-meta-card' }, h('small', null, '在路上的天数'), h('strong', null, days + ' 天')),
          h('div', { className: 'ms-meta-card' }, h('small', null, '场景元素'), h('strong', null, String((trip.elements || []).length) + ' 件'))
        ),
        h('div', { className: 'ms-right-title' }, h('span', null, '旅行手记')),
        h('div', { className: 'ms-note-preview' }, trip.notes || '这一页还空着。把当时的风、声音、气味写下来吧。'),
        h('button', { type: 'button', className: 'ms-link-btn', onClick: props.onOpenNotes }, '打开手记 · 继续写 →'),
        h('div', { className: 'ms-right-title' }, h('span', null, '同行记忆'), h('span', null, photos.length + ' 张')),
        photos.length ? h('div', { className: 'ms-photo-strip' },
          photos.slice(0, 6).map(function (photo) {
            return h('button', { key: photo.id, type: 'button', className: 'ms-photo-thumb', onClick: function () { props.onOpenPhoto(photo); }, title: photo.caption || '旅行照片' },
              h('img', { src: photo.dataUrl, alt: photo.caption || '旅行照片', loading: 'lazy' })
            );
          })
        ) : h('div', { className: 'ms-empty', style: { padding: '14px 10px' } }, '上传第一张照片，让它出现在场景里的记忆相框中。'),
        h('div', { className: 'ms-right-title' }, h('span', null, '这一页的气味')),
        h('blockquote', { className: 'ms-quote' }, city.tagline),
        h('div', { className: 'ms-right-foot' },
          h('div', null, '自动保存在本机浏览器 · v' + APP_VERSION),
          h('div', null, '3D 引擎：自研透视渲染 / 软阴影 / 水面前向着色'),
          h('button', { type: 'button', className: 'ms-soft-btn', style: { marginTop: '7px' }, onClick: props.onFeedback },
            h(Icon, { name: 'message', size: 11 }), '邀请同学体验'
          )
        )
      );
    }

    const LEFT_TABS = [
      { id: 'elements', label: '元素', icon: 'layers' },
      { id: 'light', label: '光影', icon: 'sun' },
      { id: 'journey', label: '手记', icon: 'book' },
      { id: 'map', label: '地图', icon: 'map' },
      { id: 'photos', label: '相册', icon: 'camera' },
      { id: 'feedback', label: '反馈', icon: 'message' },
    ];

    function MemoSphereApp() {
      const [data, setData] = useState(loadState);
      const [tab, setTab] = useState('elements');
      const [catalogCat, setCatalogCat] = useState('建筑');
      const [query, setQuery] = useState('');
      const [selectedId, setSelectedId] = useState(null);
      const [toast, setToast] = useState(null);
      const [stats, setStats] = useState({ fps: 60, calls: 0, elements: 0, dpr: 1 });
      const [addOpen, setAddOpen] = useState(false);
      const [leftOpen, setLeftOpen] = useState(false);
      const [lightbox, setLightbox] = useState(null);
      const [confirmState, setConfirmState] = useState(null);
      const [uploadBusy, setUploadBusy] = useState(false);
      const [flashKey, setFlashKey] = useState(0);
      const [fullscreen, setFullscreen] = useState(false);
      const [moveMode, setMoveMode] = useState(false);
      const [presenting, setPresenting] = useState(false);

      const stageRef = useRef(null);
      const canvasRef = useRef(null);
      const rendererRef = useRef(null);
      const importRef = useRef(null);
      const toastTimer = useRef(null);
      const saveFailed = useRef(false);
      const autoRotateBefore = useRef(false);
      const stateJsonRef = useRef('');

      const trips = useMemo(function () {
        return data.trips.slice().sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); });
      }, [data.trips]);
      const trip = data.trips.find(function (t) { return t.id === data.activeTripId; }) || trips[0];
      const city = CITY_BY_ID[trip.cityId] || CITIES[0];
      const photos = trip.photos || [];
      const elements = trip.elements || [];
      const selected = elements.find(function (e) { return e.id === selectedId; }) || null;
      const weather = WEATHERS.find(function (w) { return w.id === trip.weather; }) || WEATHERS[0];
      const quality = QUALITY[data.settings.quality] || QUALITY.high;
      const currentIndex = trips.findIndex(function (t) { return t.id === trip.id; });
      const kelvin = $.kelvinRgb(trip.temperature || 4300);

      const latest = useRef(null);
      latest.current = { trip, settings: data.settings };

      const notify = useCallback(function (message, error) {
        setToast({ message, error: !!error });
        if (toastTimer.current) window.clearTimeout(toastTimer.current);
        toastTimer.current = window.setTimeout(function () { setToast(null); }, 3400);
      }, []);

      useEffect(function () {
        return function () { if (toastTimer.current) window.clearTimeout(toastTimer.current); };
      }, []);

      useEffect(function () {
        const timer = window.setTimeout(function () {
          const serialized = JSON.stringify(data);
          stateJsonRef.current = serialized;
          const result = persistState(data);
          if (!result.ok && !saveFailed.current) {
            saveFailed.current = true;
            notify(result.message, true);
          } else if (result.ok) {
            saveFailed.current = false;
          }
        }, 420);
        return function () { window.clearTimeout(timer); };
      }, [data, notify]);

      useEffect(function () {
        function onStorage(e) {
          if (e.key !== STORAGE_KEY || !e.newValue) return;
          if (e.newValue === stateJsonRef.current) return;
          try {
            const next = normalizeState(JSON.parse(e.newValue));
            stateJsonRef.current = e.newValue;
            setData(next);
          } catch (err) {
            console.error('[MemoSphere] cross-window sync failed', err);
          }
        }
        window.addEventListener('storage', onStorage);
        return function () { window.removeEventListener('storage', onStorage); };
      }, []);

      useLayoutEffect(function () {
        const canvas = canvasRef.current;
        if (!canvas) return undefined;
        const renderer = new SceneRenderer(canvas);
        rendererRef.current = renderer;
        renderer.setStatsListener(function (next) { setStats(next); });
        renderer.onSelect = function (id) { setSelectedId(id); setTab('elements'); setLeftOpen(true); };
        renderer.onElementMove = function (id, x, z) { updateElement(id, { x, z }); };
        const first = latest.current;
        renderer.setScene(first.trip, first.settings, { instant: true });
        renderer.start();
        let observer = null;
        if (window.ResizeObserver && stageRef.current) {
          observer = new ResizeObserver(function () { renderer.resize(); });
          observer.observe(stageRef.current);
        }
        function onResize() { renderer.resize(); }
        function onFullscreen() { setFullscreen(!!document.fullscreenElement); }
        window.addEventListener('resize', onResize);
        document.addEventListener('fullscreenchange', onFullscreen);
        return function () {
          if (observer) observer.disconnect();
          window.removeEventListener('resize', onResize);
          document.removeEventListener('fullscreenchange', onFullscreen);
          renderer.destroy();
          rendererRef.current = null;
        };
      }, []);

      useEffect(function () {
        const renderer = rendererRef.current;
        if (!renderer) return;
        renderer.setScene(trip, data.settings);
      }, [trip, data.settings]);

      useEffect(function () {
        if (rendererRef.current) rendererRef.current.setSelected(selectedId);
      }, [selectedId]);

      useEffect(function () {
        if (rendererRef.current) rendererRef.current.setMoveMode(moveMode);
      }, [moveMode]);

      useEffect(function () {
        if (rendererRef.current) rendererRef.current.resize();
      }, [data.settings.quality]);

      useEffect(function () {
        if (!presenting) return undefined;
        const timer = window.setInterval(function () {
          setSelectedId(null);
          setData(function (prev) {
            const ordered = prev.trips.slice().sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); });
            if (!ordered.length) return prev;
            const index = ordered.findIndex(function (t) { return t.id === prev.activeTripId; });
            const next = ordered[(index + 1 + ordered.length) % ordered.length];
            return Object.assign({}, prev, { activeTripId: next.id });
          });
          setFlashKey(function (k) { return k + 1; });
        }, 7600);
        return function () { window.clearInterval(timer); };
      }, [presenting]);

      function togglePresenting() {
        if (presenting) {
          setPresenting(false);
          setSettings({ autoRotate: autoRotateBefore.current });
          notify('已停止旅程放映');
        } else {
          autoRotateBefore.current = !!data.settings.autoRotate;
          setSettings({ autoRotate: true });
          setPresenting(true);
          notify('旅程放映开始 · 每 7.6 秒前往下一个时间节点');
        }
      }

      useEffect(function () {
        function onKey(e) {
          if (e.defaultPrevented) return;
          const target = e.target;
          if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
          if (e.key === 'ArrowLeft' && currentIndex > 0) {
            e.preventDefault();
            selectTrip(trips[currentIndex - 1].id);
          } else if (e.key === 'ArrowRight' && currentIndex < trips.length - 1) {
            e.preventDefault();
            selectTrip(trips[currentIndex + 1].id);
          } else if (e.key === 'Escape') {
            setLeftOpen(false);
            setSelectedId(null);
          }
        }
        window.addEventListener('keydown', onKey);
        return function () { window.removeEventListener('keydown', onKey); };
      }, [currentIndex, trips, selectedId]);

      function updateTrip(patch) {
        setData(function (prev) {
          return Object.assign({}, prev, {
            trips: prev.trips.map(function (t) {
              if (t.id !== prev.activeTripId) return t;
              return Object.assign({}, t, patch, { updatedAt: new Date().toISOString() });
            }),
          });
        });
      }

      function updateElement(id, patch) {
        setData(function (prev) {
          return Object.assign({}, prev, {
            trips: prev.trips.map(function (t) {
              if (t.id !== prev.activeTripId) return t;
              return Object.assign({}, t, {
                elements: (t.elements || []).map(function (e) { return e.id === id ? Object.assign({}, e, patch) : e; }),
                updatedAt: new Date().toISOString(),
              });
            }),
          });
        });
      }

      function selectTrip(id) {
        if (!id || id === trip.id) return;
        setSelectedId(null);
        setData(function (prev) { return Object.assign({}, prev, { activeTripId: id }); });
        setFlashKey(function (k) { return k + 1; });
        setLeftOpen(false);
      }

      function changeCity(cityId) {
        const nextCity = CITY_BY_ID[cityId];
        if (!nextCity || cityId === trip.cityId) return;
        setSelectedId(null);
        setData(function (prev) {
          return Object.assign({}, prev, {
            trips: prev.trips.map(function (t) {
              if (t.id !== prev.activeTripId) return t;
              const seed = (t.seed || 1) + 17;
              const nextElements = buildScene(nextCity, seed, 0);
              const frame = nextElements.find(function (e) { return e.type === 'photoFrame'; });
              if (frame && t.photos && t.photos[0]) frame.photoId = t.photos[0].id;
              return Object.assign({}, t, {
                cityId,
                seed,
                hour: nextCity.bestHour,
                weather: nextCity.bestWeather,
                elements: nextElements,
                updatedAt: new Date().toISOString(),
              });
            }),
          });
        });
        setFlashKey(function (k) { return k + 1; });
        notify('场景已迁徙到「' + nextCity.name + '」');
      }

      function regenerateScene() {
        setConfirmState({
          title: '重新生成这座城？',
          message: '当前节点里的元素改动会被替换，旅行手记和照片会保留。',
          confirmText: '重新生成',
          onConfirm: function () {
            setConfirmState(null);
            setSelectedId(null);
            setData(function (prev) {
              return Object.assign({}, prev, {
                trips: prev.trips.map(function (t) {
                  if (t.id !== prev.activeTripId) return t;
                  const seed = (t.seed || 1) + Math.floor(Math.random() * 900) + 13;
                  const nextElements = buildScene(city, seed, 0);
                  const frame = nextElements.find(function (e) { return e.type === 'photoFrame'; });
                  if (frame && t.photos && t.photos[0]) frame.photoId = t.photos[0].id;
                  return Object.assign({}, t, { seed, elements: nextElements, updatedAt: new Date().toISOString() });
                }),
              });
            });
            setFlashKey(function (k) { return k + 1; });
            notify('已生成一版新的「' + city.name + '」');
          },
        });
      }

      function addTrip(form) {
        const created = createTrip(form.cityId, form.date, form.title, {
          hour: form.hour,
          weather: form.weather,
          mood: form.mood,
          notes: form.notes,
          seed: Math.floor(Math.random() * 9999),
        });
        setData(function (prev) {
          return Object.assign({}, prev, {
            trips: prev.trips.concat([created]),
            activeTripId: created.id,
          });
        });
        setAddOpen(false);
        setSelectedId(null);
        setFlashKey(function (k) { return k + 1; });
        notify('「' + created.title + '」已加入时间轴');
      }

      function requestDeleteTrip(id) {
        const target = data.trips.find(function (t) { return t.id === id; }) || trip;
        if (trips.length <= 1) {
          notify('至少保留一个时间节点。', true);
          return;
        }
        const index = trips.findIndex(function (t) { return t.id === target.id; });
        const next = trips[index + 1] || trips[index - 1] || trips.find(function (t) { return t.id !== target.id; });
        setConfirmState({
          title: '删除「' + target.title + '」？',
          message: '这个时间节点的场景、手记和照片会一起从本机移除，无法撤销。',
          confirmText: '删除节点',
          onConfirm: function () {
            setConfirmState(null);
            setData(function (prev) {
              const remaining = prev.trips.filter(function (t) { return t.id !== target.id; });
              return Object.assign({}, prev, {
                trips: remaining,
                activeTripId: prev.activeTripId === target.id ? (next ? next.id : remaining[0].id) : prev.activeTripId,
              });
            });
            if (target.id === trip.id) {
              setSelectedId(null);
              setFlashKey(function (k) { return k + 1; });
            }
            notify('时间节点「' + target.title + '」已删除');
          },
        });
      }

      function deleteTrip() { requestDeleteTrip(trip.id); }

      function addElement(type) {
        const meta = TYPE_BY_ID[type];
        if (!meta) return;
        const angle = Math.random() * Math.PI * 2;
        const radius = 2.8 + Math.random() * 5.6;
        const element = createElement(type, Math.cos(angle) * radius, 3.2 + Math.sin(angle) * radius * 0.55);
        if (type === 'photoFrame' && photos[0]) element.photoId = photos[0].id;
        if (type === 'sign') element.name = '手写路牌';
        if (type === 'flag') element.name = '经幡';
        if (type === 'lamp') element.name = '街灯';
        element.variant = Math.floor(Math.random() * 4);
        setData(function (prev) {
          return Object.assign({}, prev, {
            trips: prev.trips.map(function (t) {
              if (t.id !== prev.activeTripId) return t;
              return Object.assign({}, t, { elements: (t.elements || []).concat([element]), updatedAt: new Date().toISOString() });
            }),
          });
        });
        setSelectedId(element.id);
        notify('已添加「' + meta.name + '」');
      }

      function removeElement(id) {
        setData(function (prev) {
          return Object.assign({}, prev, {
            trips: prev.trips.map(function (t) {
              if (t.id !== prev.activeTripId) return t;
              return Object.assign({}, t, { elements: (t.elements || []).filter(function (e) { return e.id !== id; }), updatedAt: new Date().toISOString() });
            }),
          });
        });
        setSelectedId(function (current) { return current === id ? null : current; });
        notify('已从场景移除');
      }

      function duplicateElement(element) {
        if (!element) return;
        const copy = Object.assign({}, element, {
          id: $.uid('el'),
          x: element.x + 1.1,
          z: element.z + 1.1,
          name: element.name + ' · 副本',
        });
        setData(function (prev) {
          return Object.assign({}, prev, {
            trips: prev.trips.map(function (t) {
              if (t.id !== prev.activeTripId) return t;
              return Object.assign({}, t, { elements: (t.elements || []).concat([copy]), updatedAt: new Date().toISOString() });
            }),
          });
        });
        setSelectedId(copy.id);
        notify('已复制元素');
      }

      function setSettings(patch) {
        setData(function (prev) { return Object.assign({}, prev, { settings: Object.assign({}, prev.settings, patch) }); });
      }

      function setTheme(theme) {
        setData(function (prev) { return Object.assign({}, prev, { theme }); });
      }

      function applyLightPreset(name) {
        const presets = {
          dawn: { hour: 6.6, temperature: 3500, weather: 'mist' },
          golden: { hour: 17.6, temperature: 3300, weather: 'clear' },
          blue: { hour: 19.4, temperature: 5200, weather: 'clear' },
          midnight: { hour: 22.2, temperature: 2700, weather: 'clear' },
        };
        const p = presets[name];
        if (p) updateTrip(p);
      }

      function appendPhoto(photo) {
        setData(function (prev) {
          return Object.assign({}, prev, {
            trips: prev.trips.map(function (t) {
              if (t.id !== prev.activeTripId) return t;
              const nextPhotos = (t.photos || []).concat([photo]);
              const hasFrame = (t.elements || []).some(function (e) { return e.type === 'photoFrame' && e.photoId; });
              const nextElements = (t.elements || []).map(function (e) {
                if (!hasFrame && e.type === 'photoFrame' && !e.photoId) return Object.assign({}, e, { photoId: photo.id });
                return e;
              });
              return Object.assign({}, t, {
                photos: nextPhotos,
                elements: nextElements,
                coverPhotoId: t.coverPhotoId || photo.id,
                updatedAt: new Date().toISOString(),
              });
            }),
          });
        });
      }

      async function handlePhotoFiles(fileList) {
        const files = Array.from(fileList || []).filter(function (f) { return f.type && f.type.indexOf('image/') === 0; }).slice(0, 8);
        if (!files.length) return;
        setUploadBusy(true);
        let added = 0;
        for (let i = 0; i < files.length; i += 1) {
          try {
            const dataUrl = await resizeImage(files[i], 1000);
            appendPhoto({
              id: $.uid('photo'),
              dataUrl,
              caption: files[i].name.replace(/\.[^.]+$/, '').slice(0, 40) || '旅行照片',
              createdAt: $.today(),
              kind: 'upload',
            });
            added += 1;
          } catch (err) {
            console.error('[MemoSphere] photo import failed', err);
          }
        }
        setUploadBusy(false);
        if (added) notify('已把 ' + added + ' 张照片放进「' + trip.title + '」');
        else notify('这些文件没能读取，换一张 JPG 或 PNG 试试。', true);
      }

      function updatePhoto(id, patch) {
        setData(function (prev) {
          return Object.assign({}, prev, {
            trips: prev.trips.map(function (t) {
              if (t.id !== prev.activeTripId) return t;
              return Object.assign({}, t, { photos: (t.photos || []).map(function (p) { return p.id === id ? Object.assign({}, p, patch) : p; }) });
            }),
          });
        });
      }

      function removePhoto(id) {
        setData(function (prev) {
          return Object.assign({}, prev, {
            trips: prev.trips.map(function (t) {
              if (t.id !== prev.activeTripId) return t;
              const nextPhotos = (t.photos || []).filter(function (p) { return p.id !== id; });
              return Object.assign({}, t, {
                photos: nextPhotos,
                coverPhotoId: t.coverPhotoId === id ? (nextPhotos[0] ? nextPhotos[0].id : null) : t.coverPhotoId,
                elements: (t.elements || []).map(function (e) { return e.photoId === id ? Object.assign({}, e, { photoId: null }) : e; }),
              });
            }),
          });
        });
        notify('照片已从时间节点移除');
      }

      function addPhotoToScene(photo) {
        if (!photo) return;
        const emptyFrame = elements.find(function (e) { return e.type === 'photoFrame' && !e.photoId; });
        if (emptyFrame) {
          updateElement(emptyFrame.id, { photoId: photo.id });
          setSelectedId(emptyFrame.id);
        } else {
          const frame = createElement('photoFrame', 5.4 + Math.random() * 1.6, 6.2 + Math.random() * 1.4, { photoId: photo.id, name: '记忆相框' });
          frame.variant = 0;
          setData(function (prev) {
            return Object.assign({}, prev, {
              trips: prev.trips.map(function (t) {
                if (t.id !== prev.activeTripId) return t;
                return Object.assign({}, t, { elements: (t.elements || []).concat([frame]) });
              }),
            });
          });
          setSelectedId(frame.id);
        }
        setLightbox(null);
        notify('照片已挂进 3D 场景');
      }

      function exportJson() {
        downloadFile('MemoSphere-' + $.slug(trip.title) + '-' + trip.date + '.json', JSON.stringify(data, null, 2), 'application/json;charset=utf-8');
        notify('旅程备份已导出');
      }

      function exportMarkdown() {
        const lines = ['# MemoSphere · 旅行时间轴', ''];
        trips.forEach(function (t) {
          const c = CITY_BY_ID[t.cityId] || CITIES[0];
          lines.push('## ' + $.dateLabel(t.date) + ' · ' + t.title);
          lines.push('- 地点：' + c.name + '（' + c.province + '）');
          lines.push('- 心情：' + (t.mood || '平静') + ' · 天气：' + (WEATHERS.find(function (w) { return w.id === t.weather; }) || WEATHERS[0]).name);
          lines.push('- 坐标：' + c.lon.toFixed(2) + '°E, ' + c.lat.toFixed(2) + '°N');
          lines.push('');
          lines.push(t.notes || '（这一页还没有手记）');
          lines.push('');
          if (t.photos && t.photos.length) lines.push('照片：' + t.photos.length + ' 张（见 JSON 备份中的 dataUrl 或插件内相册）');
          lines.push('');
        });
        downloadFile('MemoSphere-旅行手记.md', lines.join('\n'), 'text/markdown;charset=utf-8');
        notify('旅行手记已导出为 Markdown');
      }

      function exportFeedback() {
        if (!data.feedbacks.length) {
          notify('还没有收到反馈。', true);
          return;
        }
        downloadFile('MemoSphere-体验反馈.json', JSON.stringify(data.feedbacks, null, 2), 'application/json;charset=utf-8');
        notify('反馈已导出');
      }

      function handleImport(e) {
        const file = e.target.files && e.target.files[0];
        e.target.value = '';
        if (!file) return;
        if (file.size > 30 * 1024 * 1024) {
          notify('备份文件超过 30MB，浏览器可能会很吃力。', true);
          return;
        }
        const reader = new FileReader();
        reader.onload = function () {
          try {
            const next = normalizeState(JSON.parse(String(reader.result)));
            setData(next);
            setSelectedId(null);
            setFlashKey(function (k) { return k + 1; });
            notify('旅程备份已载入');
          } catch (err) {
            console.error('[MemoSphere] import failed', err);
            notify('这个文件不是有效的 MemoSphere 备份。', true);
          }
        };
        reader.onerror = function () { notify('备份读取失败。', true); };
        reader.readAsText(file);
      }

      function snapshot() {
        const renderer = rendererRef.current;
        if (!renderer) return;
        const dataUrl = renderer.snapshot();
        if (!dataUrl) {
          notify('场景快照生成失败。', true);
          return;
        }
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = 'MemoSphere-' + $.slug(trip.title) + '.png';
        document.body.appendChild(a);
        a.click();
        a.remove();
        notify('场景快照已保存为 PNG');
      }

      function toggleFullscreen() {
        if (!stageRef.current) return;
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(function () {});
        } else if (stageRef.current.requestFullscreen) {
          stageRef.current.requestFullscreen().catch(function () { notify('当前环境不允许全屏。', true); });
        }
      }

      function submitFeedback(entry) {
        setData(function (prev) { return Object.assign({}, prev, { feedbacks: [entry].concat(prev.feedbacks || []) }); });
        notify('已收下这份反馈，谢谢你。');
      }

      function selectElement(id) {
        setSelectedId(id);
        setLeftOpen(true);
      }

      const catalogTypes = ELEMENT_CATALOG.filter(function (t) { return t.cat === catalogCat; });
      const filteredElements = elements.filter(function (el) {
        if (!query.trim()) return true;
        const meta = TYPE_BY_ID[el.type] || {};
        const hay = (el.name || '') + ' ' + (meta.name || '') + ' ' + el.type;
        return hay.toLowerCase().indexOf(query.trim().toLowerCase()) >= 0;
      });

      function renderElementsTab() {
        return h('div', null,
          h(Section, { title: '添加元素', hint: '点击即放入场景' },
            h('div', { className: 'ms-chip-row', style: { marginBottom: '8px' } },
              ELEMENT_CATEGORIES.map(function (cat) {
                return h('button', {
                  key: cat, type: 'button',
                  className: 'ms-chip' + (catalogCat === cat ? ' is-active' : ''),
                  onClick: function () { setCatalogCat(cat); },
                }, cat);
              })
            ),
            h('div', { className: 'ms-palette-grid' },
              catalogTypes.map(function (t) {
                return h('button', { key: t.type, type: 'button', className: 'ms-palette-btn', onClick: function () { addElement(t.type); }, title: '添加' + t.name },
                  h('span', { className: 'ms-ico' }, h(Icon, { name: TYPE_ICONS[t.type] || 'box', size: 15 })),
                  h('span', null, t.name)
                );
              })
            )
          ),
          h(Section, { title: '场景图层', hint: elements.length + ' 件元素' },
            h('input', {
              className: 'ms-input', value: query, onChange: function (e) { setQuery(e.target.value); },
              placeholder: '搜索场景元素…', style: { marginBottom: '6px' },
            }),
            filteredElements.length ? h('div', { className: 'ms-layer-list' },
              filteredElements.map(function (el) {
                const meta = TYPE_BY_ID[el.type] || { name: el.type };
                return h('div', {
                  key: el.id,
                  className: 'ms-layer' + (el.id === selectedId ? ' is-selected' : ''),
                  role: 'button', tabIndex: 0,
                  onClick: function () { selectElement(el.id); },
                  onKeyDown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectElement(el.id); } },
                },
                h('span', { className: 'ms-layer-ico' }, h(Icon, { name: TYPE_ICONS[el.type] || 'box', size: 13 })),
                h('span', { className: 'ms-layer-copy' },
                  h('span', { className: 'ms-layer-name' }, el.name || meta.name),
                  h('span', { className: 'ms-layer-meta' }, meta.name + ' · x ' + Number(el.x).toFixed(1) + ' / z ' + Number(el.z).toFixed(1))
                ),
                h('button', {
                  type: 'button', className: 'ms-layer-del', title: '删除',
                  onClick: function (e) { e.stopPropagation(); removeElement(el.id); },
                }, h(Icon, { name: 'trash', size: 11 }))
                );
              })
            ) : h('div', { className: 'ms-empty' }, '没有找到匹配的元素。'),
            selected ? h('div', { className: 'ms-inspector' },
              h('div', { className: 'ms-inspector-head' },
                h('div', { className: 'ms-inspector-name' }, selected.name || (TYPE_BY_ID[selected.type] || {}).name || '场景元素'),
                h('div', { className: 'ms-inspector-actions' },
                  h('button', { type: 'button', className: 'ms-icon-btn', style: { width: '25px', height: '25px' }, title: '聚焦', onClick: function () { if (rendererRef.current) rendererRef.current.focusElement(selected); } }, h(Icon, { name: 'target', size: 12 })),
                  h('button', { type: 'button', className: 'ms-icon-btn', style: { width: '25px', height: '25px' }, title: '复制', onClick: function () { duplicateElement(selected); } }, h(Icon, { name: 'copy', size: 12 })),
                  h('button', { type: 'button', className: 'ms-icon-btn', style: { width: '25px', height: '25px' }, title: '删除', onClick: function () { removeElement(selected.id); } }, h(Icon, { name: 'trash', size: 12 }))
                )
              ),
              h(Field, { label: '名称' },
                h('input', { className: 'ms-input', value: selected.name || '', onChange: function (e) { updateElement(selected.id, { name: e.target.value }); } })
              ),
              h('div', { className: 'ms-row' },
                h(Field, { label: 'X', em: Number(selected.x).toFixed(1) },
                  h('input', { className: 'ms-range', type: 'range', min: -28, max: 28, step: 0.1, value: selected.x, onChange: function (e) { updateElement(selected.id, { x: Number(e.target.value) }); } })
                ),
                h(Field, { label: 'Z', em: Number(selected.z).toFixed(1) },
                  h('input', { className: 'ms-range', type: 'range', min: -24, max: 24, step: 0.1, value: selected.z, onChange: function (e) { updateElement(selected.id, { z: Number(e.target.value) }); } })
                )
              ),
              h('div', { className: 'ms-row' },
                h(Field, { label: '缩放', em: Number(selected.scale).toFixed(2) + '×' },
                  h('input', { className: 'ms-range', type: 'range', min: 0.45, max: 2.1, step: 0.01, value: selected.scale, onChange: function (e) { updateElement(selected.id, { scale: Number(e.target.value) }); } })
                ),
                h(Field, { label: '朝向', em: Math.round((selected.rotation || 0) * 180 / Math.PI) + '°' },
                  h('input', { className: 'ms-range', type: 'range', min: -180, max: 180, step: 1, value: Math.round((selected.rotation || 0) * 180 / Math.PI), onChange: function (e) { updateElement(selected.id, { rotation: Number(e.target.value) * Math.PI / 180 }); } })
                )
              ),
              h(Field, { label: '颜色', em: '材质与灯光会改变它' },
                h('div', { className: 'ms-swatch-row' },
                  [selected.color || city.palette.accent, city.palette.wall, city.palette.accent, city.palette.nature, city.palette.roof, '#d9c6a3', '#9d4d43', '#5b7f82', '#202a30', '#f1e8d7'].map(function (color, i) {
                    return h('button', {
                      key: color + i, type: 'button',
                      className: 'ms-swatch' + ((selected.color || city.palette.accent) === color ? ' is-active' : ''),
                      style: { background: color },
                      title: color,
                      onClick: function () { updateElement(selected.id, { color }); },
                    });
                  }),
                  h('input', { className: 'ms-color-input', type: 'color', value: selected.color || city.palette.accent, onChange: function (e) { updateElement(selected.id, { color: e.target.value }); }, 'aria-label': '自定义颜色' })
                )
              ),
              h(Field, { label: '材质' },
                h('select', { className: 'ms-select', value: selected.material || 'tile', onChange: function (e) { updateElement(selected.id, { material: e.target.value }); } },
                  MATERIALS.map(function (m) { return h('option', { key: m.id, value: m.id }, m.name); })
                )
              ),
              selected.type === 'photoFrame' ? h(Field, { label: '相框中的照片' },
                h('select', {
                  className: 'ms-select', value: selected.photoId || '',
                  onChange: function (e) { updateElement(selected.id, { photoId: e.target.value || null }); },
                },
                h('option', { value: '' }, '留空 / 稍后放入'),
                photos.map(function (p) { return h('option', { key: p.id, value: p.id }, p.caption || '旅行照片'); })
                )
              ) : null,
              h('div', { className: 'ms-faint', style: { fontSize: '9px', marginTop: '7px', lineHeight: 1.5 } }, '提示：打开左侧「移动」工具，或按住 Alt 直接拖动场景中的元素。')
            ) : h('div', { className: 'ms-empty', style: { marginTop: '8px', padding: '12px' } }, '点击图层或场景中的物体，可修改它的名字、位置、颜色和材质。')
          )
        );
      }

      function renderLightTab() {
        return h('div', null,
          h(Section, { title: '页面主题', hint: (THEMES.find(function (t) { return t.id === data.theme; }) || THEMES[0]).name },
            h('div', { className: 'ms-segmented' },
              THEMES.map(function (t) {
                return h('button', {
                  key: t.id, type: 'button',
                  className: data.theme === t.id ? 'is-active' : '',
                  onClick: function () { setTheme(t.id); },
                }, t.name);
              })
            )
          ),
          h(Section, { title: '时间', hint: $.hourLabel(trip.hour) },
            h('input', {
              className: 'ms-range', type: 'range', min: 4, max: 23.9, step: 0.1, value: trip.hour,
              style: { '--range-p': ((trip.hour - 4) / 19.9 * 100) + '%' },
              onChange: function (e) { updateTrip({ hour: Number(e.target.value) }); },
            }),
            h('div', { className: 'ms-chip-row' },
              [{ id: 'dawn', label: '清晨', h: 6.6 }, { id: 'noon', label: '正午', h: 12 }, { id: 'golden', label: '黄昏', h: 17.6 }, { id: 'blue', label: '蓝调', h: 19.4 }, { id: 'night', label: '夜晚', h: 21.8 }].map(function (p) {
                return h('button', { key: p.id, type: 'button', className: 'ms-chip' + (Math.abs(trip.hour - p.h) < 0.25 ? ' is-active' : ''), onClick: function () { updateTrip({ hour: p.h }); } }, p.label);
              })
            )
          ),
          h(Section, { title: '天气', hint: weather.name },
            h('div', { className: 'ms-weather-row' },
              WEATHERS.map(function (w) {
                return h('button', {
                  key: w.id, type: 'button',
                  className: 'ms-weather-btn' + (trip.weather === w.id ? ' is-active' : ''),
                  onClick: function () { updateTrip({ weather: w.id }); },
                }, h(WeatherIcon, { id: w.id, size: 16 }), h('span', null, w.name));
              })
            )
          ),
          h(Section, { title: '灯光色温', hint: (trip.temperature || 4300) + 'K' },
            h('input', {
              className: 'ms-range', type: 'range', min: 2200, max: 9000, step: 100, value: trip.temperature || 4300,
              style: { '--range-p': (((trip.temperature || 4300) - 2200) / 6800 * 100) + '%' },
              onChange: function (e) { updateTrip({ temperature: Number(e.target.value) }); },
            }),
            h('div', { className: 'ms-kelvin-preview' },
              h('span', { className: 'ms-kelvin-dot', style: { background: 'rgb(' + Math.round(kelvin.r) + ',' + Math.round(kelvin.g) + ',' + Math.round(kelvin.b) + ')', color: 'rgb(' + Math.round(kelvin.r) + ',' + Math.round(kelvin.g) + ',' + Math.round(kelvin.b) + ')' } }),
              h('div', { className: 'ms-kelvin-copy' },
                h('strong', null, (trip.temperature || 4300) <= 3300 ? '烛火暖白' : (trip.temperature || 4300) <= 5000 ? '日落金白' : (trip.temperature || 4300) <= 6500 ? '自然日光' : '清冷天光'),
                h('span', null, '色温会同时改变建筑受光、窗灯与水面反光')
              )
            ),
            h('div', { className: 'ms-chip-row', style: { marginTop: '6px' } },
              [{ label: '晨雾', id: 'dawn' }, { label: '金色时刻', id: 'golden' }, { label: '蓝调', id: 'blue' }, { label: '午夜', id: 'midnight' }].map(function (p) {
                return h('button', { key: p.id, type: 'button', className: 'ms-chip', onClick: function () { applyLightPreset(p.id); } }, p.label);
              })
            )
          ),
          h(Section, { title: '渲染质量', hint: quality.name + ' · ' + stats.fps + ' FPS' },
            h('div', { className: 'ms-segmented' },
              Object.keys(QUALITY).map(function (id) {
                return h('button', {
                  key: id, type: 'button',
                  className: data.settings.quality === id ? 'is-active' : '',
                  onClick: function () { setSettings({ quality: id }); },
                }, QUALITY[id].name);
              })
            ),
            h('div', { style: { marginTop: '5px' } },
              h(Toggle, { label: '实时软阴影', checked: data.settings.shadows, onChange: function (v) { setSettings({ shadows: v }); } }),
              h(Toggle, { label: '空气透视 / 雾', checked: data.settings.fog !== false, onChange: function (v) { setSettings({ fog: v }); } }),
              h(Toggle, { label: '地面网格', checked: data.settings.grid, onChange: function (v) { setSettings({ grid: v }); } }),
              h(Toggle, { label: '自动环绕', checked: data.settings.autoRotate, onChange: function (v) { setSettings({ autoRotate: v }); } })
            )
          ),
          h(Section, { title: '场景统计' },
            h('div', { className: 'ms-stat-row' },
              h('div', { className: 'ms-stat' }, h('strong', null, String(elements.length)), h('span', null, '元素')),
              h('div', { className: 'ms-stat' }, h('strong', null, String(stats.calls || 0)), h('span', null, '绘制面')),
              h('div', { className: 'ms-stat' }, h('strong', null, stats.fps + ''), h('span', null, 'FPS'))
            ),
            h('div', { className: 'ms-right-foot', style: { marginTop: '9px' } },
              '渲染策略：视锥裁剪 → 深度画家排序 → 分层软阴影 → 窗格实例化。画布 DPR 动态封顶，切换「流畅」可在低配设备上稳定交互。'
            )
          )
        );
      }

      function renderJourneyTab() {
        return h('div', null,
          h(Section, { title: '这一页', hint: $.dateLabel(trip.date) },
            h(Field, { label: '旅行主题' },
              h('input', { className: 'ms-input', value: trip.title, onChange: function (e) { updateTrip({ title: e.target.value }); } })
            ),
            h('div', { className: 'ms-row' },
              h(Field, { label: '日期' },
                h('input', { className: 'ms-input', type: 'date', value: trip.date, onChange: function (e) { updateTrip({ date: e.target.value }); } })
              ),
              h(Field, { label: '心情' },
                h('select', { className: 'ms-select', value: trip.mood || '平静', onChange: function (e) { updateTrip({ mood: e.target.value }); } },
                  MOODS.map(function (m) { return h('option', { key: m, value: m }, m); })
                )
              )
            ),
            h(Field, { label: '城市', em: city.lon.toFixed(2) + '°E · ' + city.lat.toFixed(2) + '°N' },
              h('select', { className: 'ms-select', value: trip.cityId, onChange: function (e) { changeCity(e.target.value); } },
                CITIES.map(function (c) { return h('option', { key: c.id, value: c.id }, c.name + ' · ' + c.province); })
              )
            ),
            h('div', { className: 'ms-faint', style: { fontSize: '10px', lineHeight: 1.6 } }, city.tagline + '。切换城市会为这个时间节点重建场景，但手记和照片会保留。')
          ),
          h(Section, { title: '旅行手记', hint: (trip.notes || '').length + ' 字' },
            h('textarea', {
              className: 'ms-textarea', value: trip.notes || '', style: { minHeight: '150px' },
              placeholder: '把当时的风、声音、气味写下来。它会在右侧档案和导出的 Markdown 里出现。',
              onChange: function (e) { updateTrip({ notes: e.target.value }); },
            }),
            h('div', { className: 'ms-row', style: { marginTop: '7px' } },
              h('button', { type: 'button', className: 'ms-soft-btn', onClick: function () { setTab('photos'); } }, h(Icon, { name: 'camera', size: 11 }), '添加照片'),
              h('button', { type: 'button', className: 'ms-soft-btn', onClick: regenerateScene }, h(Icon, { name: 'refresh', size: 11 }), '重建场景')
            )
          ),
          h(Section, { title: '这一页的坐标' },
            h(ChinaMap, { cityId: trip.cityId, onPick: changeCity, height: 180 })
          ),
          h(Section, { title: '数据与同步' },
            h('div', { className: 'ms-row', style: { flexWrap: 'wrap' } },
              h('button', { type: 'button', className: 'ms-soft-btn', onClick: exportJson }, h(Icon, { name: 'download', size: 11 }), '导出备份'),
              h('button', { type: 'button', className: 'ms-soft-btn', onClick: function () { importRef.current && importRef.current.click(); } }, h(Icon, { name: 'upload', size: 11 }), '载入备份'),
              h('button', { type: 'button', className: 'ms-soft-btn', onClick: exportMarkdown }, h(Icon, { name: 'file', size: 11 }), 'Markdown')
            ),
            h('div', { className: 'ms-faint', style: { fontSize: '9.5px', lineHeight: 1.6, marginTop: '7px' } }, '所有手记、照片和场景参数会自动保存在本机浏览器。导出 JSON 后可以带到另一台电脑继续编辑。'),
            h('button', { type: 'button', className: 'ms-link-btn', style: { color: 'var(--ms-danger)' }, onClick: deleteTrip }, h(Icon, { name: 'trash', size: 11 }), '删除这个时间节点')
          )
        );
      }

      function renderMapTab() {
        const visited = Array.from(new Set(trips.map(function (t) { return t.cityId; })));
        return h('div', null,
          h(Section, { title: '中国旅行足迹', hint: visited.length + ' 座城' },
            h(ChinaMap, { cityId: trip.cityId, onPick: changeCity, height: 280 }),
            h('div', { className: 'ms-faint', style: { fontSize: '9.5px', lineHeight: 1.6, marginTop: '7px' } }, '点击地图上的城市标记，当前时间节点的 3D 场景会迁徙过去。坐标会同步显示在场景与档案中。')
          ),
          h(Section, { title: '已到访的城市', hint: visited.length + ' 座' },
            h('div', { className: 'ms-city-list' },
              visited.map(function (id) {
                const c = CITY_BY_ID[id];
                return h('button', { key: id, type: 'button', className: 'ms-city-pill' + (id === trip.cityId ? ' is-active' : ''), onClick: function () { changeCity(id); } }, c.name);
              })
            )
          ),
          h(Section, { title: '时间轴上的旅程' },
            h('div', { style: { display: 'flex', flexDirection: 'column', gap: '4px' } },
              trips.map(function (t) {
                const c = CITY_BY_ID[t.cityId] || CITIES[0];
                return h('button', {
                  key: t.id, type: 'button',
                  className: 'ms-layer' + (t.id === trip.id ? ' is-selected' : ''),
                  onClick: function () { selectTrip(t.id); },
                },
                h('span', { className: 'ms-layer-ico' }, h(Icon, { name: 'location', size: 12 })),
                h('span', { className: 'ms-layer-copy' },
                  h('span', { className: 'ms-layer-name' }, t.title),
                  h('span', { className: 'ms-layer-meta' }, c.name + ' · ' + $.dateLabel(t.date))
                ),
                h(Icon, { name: 'chevronRight', size: 12 })
                );
              })
            )
          )
        );
      }

      function renderPhotosTab() {
        return h('div', null,
          h(Section, { title: '旅行相册', hint: photos.length + ' 张' },
            h(PhotoGrid, {
              photos,
              coverId: trip.coverPhotoId,
              busy: uploadBusy,
              onFiles: handlePhotoFiles,
              onOpen: function (photo) { setLightbox(photo); },
              onCaption: function (id, caption) { updatePhoto(id, { caption }); },
              onCover: function (id) { updateTrip({ coverPhotoId: id }); notify('封面已更新'); },
              onDelete: removePhoto,
              onAddScene: addPhotoToScene,
            })
          ),
          h(Section, { title: '照片如何进入 3D 场景' },
            h('div', { className: 'ms-faint', style: { fontSize: '10px', lineHeight: 1.7 } },
              '每张照片都可以「放入 3D 场景」，它会出现在场景里的记忆相框上。旋转镜头时，相框会像一张立起来的明信片，和建筑、树木一起接受光照。'
            )
          )
        );
      }

      function renderFeedbackTab() {
        return h(FeedbackPanel, {
          feedbacks: data.feedbacks || [],
          onSubmit: submitFeedback,
          onExport: exportFeedback,
        });
      }

      function renderTab() {
        if (tab === 'light') return renderLightTab();
        if (tab === 'journey') return renderJourneyTab();
        if (tab === 'map') return renderMapTab();
        if (tab === 'photos') return renderPhotosTab();
        if (tab === 'feedback') return renderFeedbackTab();
        return renderElementsTab();
      }

      const dayCount = $.daysBetween(trip.date, trip.endDate || trip.date);
      const selectedLabel = selected ? (selected.name || (TYPE_BY_ID[selected.type] || {}).name || '场景元素') : null;

      return h('div', { className: 'ms-app' + (presenting ? ' is-presenting' : ''), 'data-theme': data.theme },
        h('header', { className: 'ms-top' },
          h('button', { type: 'button', className: 'ms-icon-btn ms-left-toggle', onClick: function () { setLeftOpen(function (v) { return !v; }); }, 'aria-label': '打开场景面板' }, h(Icon, { name: 'panel', size: 16 })),
          h('div', { className: 'ms-brand' },
            h('div', { className: 'ms-brand-mark' }, h(LogoMark, { size: 27 })),
            h('div', { className: 'ms-brand-copy' },
              h('span', { className: 'ms-brand-name' }, 'MemoSphere'),
              h('span', { className: 'ms-brand-sub' }, '4D TRAVEL ATELIER')
            )
          ),
          h('div', { className: 'ms-top-context' },
            h(Icon, { name: 'globe', size: 13 }),
            h('span', null, city.name + ' · ' + $.year(trip.date)),
            h('span', { className: 'ms-dot' }),
            h('strong', null, trip.title),
            h('span', { className: 'ms-dot' }),
            h('span', null, '本机自动保存')
          ),
          h('div', { className: 'ms-top-actions' },
            h('div', { className: 'ms-theme-switch', role: 'group', 'aria-label': '界面主题' },
              THEMES.map(function (t) {
                return h('button', {
                  key: t.id, type: 'button',
                  className: 'ms-theme-dot' + (data.theme === t.id ? ' is-active' : ''),
                  'data-theme-id': t.id,
                  title: t.name + ' · ' + t.hint,
                  'aria-label': t.name,
                  'aria-pressed': data.theme === t.id ? 'true' : 'false',
                  onClick: function () { setTheme(t.id); },
                }, h('span'));
              })
            ),
            h('button', { type: 'button', className: 'ms-ghost-btn', onClick: exportJson, title: '导出旅程备份' },
              h(Icon, { name: 'download', size: 13 }), h('span', null, '导出')
            ),
            h('button', {
              type: 'button', className: 'ms-ghost-btn' + (presenting ? ' is-active' : ''), onClick: togglePresenting,
              title: presenting ? '停止自动放映' : '自动放映整条时间轴',
            }, h(Icon, { name: presenting ? 'pause' : 'play', size: 12 }), h('span', null, presenting ? '停止' : '放映')),
            h('button', { type: 'button', className: 'ms-primary-btn', onClick: function () { setAddOpen(true); } },
              h(Icon, { name: 'plus', size: 14 }), h('span', null, '新时间节点')
            ),
            h('button', { type: 'button', className: 'ms-icon-btn', title: '邀请同学体验', onClick: function () { setTab('feedback'); setLeftOpen(true); } }, h(Icon, { name: 'message', size: 15 }))
          )
        ),
        h('div', { className: 'ms-body' },
          h('aside', { className: 'ms-left' + (leftOpen ? ' is-open' : '') },
            h('nav', { className: 'ms-tabs', 'aria-label': 'MemoSphere 面板' },
              LEFT_TABS.map(function (t) {
                return h('button', {
                  key: t.id, type: 'button',
                  className: 'ms-tab' + (tab === t.id ? ' is-active' : ''),
                  onClick: function () { setTab(t.id); },
                }, h(Icon, { name: t.icon, size: 16 }), h('span', null, t.label));
              })
            ),
            h('div', { className: 'ms-left-scroll' },
              renderTab()
            )
          ),
          h('main', { className: 'ms-stage', ref: stageRef },
            h('canvas', { ref: canvasRef, 'aria-label': 'MemoSphere 3D 旅行场景' }),
            h('div', { className: 'ms-stage-shade' }),
            flashKey > 0 ? h('div', { key: flashKey, className: 'ms-scene-flash' }) : null,
            presenting ? h('div', { className: 'ms-presenting-badge' },
              h('span', { className: 'ms-live-dot' }),
              h('span', null, 'JOURNEY REEL'),
              h('em', null, '自动放映中')
            ) : null,
            h('div', { className: 'ms-stage-top' },
              h('div', { className: 'ms-scene-heading' },
                h('div', { className: 'ms-scene-kicker' }, 'MEMOSPHERE · 4D TRAVEL ATLAS'),
                h('h1', { className: 'ms-scene-title' }, trip.title),
                h('div', { className: 'ms-scene-sub' },
                  h('span', null, city.name + ' · ' + city.province),
                  h('span', { className: 'ms-coord' }, city.lon.toFixed(2) + '°E / ' + city.lat.toFixed(2) + '°N'),
                  h('span', { className: 'ms-dot' }),
                  h('span', null, $.dateLabel(trip.date)),
                  h('span', { className: 'ms-dot' }),
                  h('span', null, trip.mood || '平静'),
                  h('span', { className: 'ms-dot' }),
                  h('span', null, '第 ' + (currentIndex + 1) + ' / ' + trips.length + ' 个节点')
                )
              ),
              h('button', { type: 'button', className: 'ms-stage-clock', onClick: function () { setTab('light'); setLeftOpen(true); }, title: '打开光影控制' },
                h('div', { className: 'ms-clock-time' }, $.hourLabel(trip.hour)),
                h('div', { className: 'ms-clock-label' }, 'LOCAL LIGHT'),
                h('div', { className: 'ms-clock-weather' },
                  h(WeatherIcon, { id: trip.weather, size: 14 }),
                  h('span', null, weather.name + ' · ' + (trip.temperature || 4300) + 'K')
                )
              )
            ),
            h('div', { className: 'ms-stage-tools' },
              h('button', { type: 'button', className: 'ms-tool', title: '复位镜头', onClick: function () { if (rendererRef.current) rendererRef.current.resetCamera(); } }, h(Icon, { name: 'refresh', size: 15 })),
              h('button', { type: 'button', className: 'ms-tool', title: '放大', onClick: function () { if (rendererRef.current) rendererRef.current.zoom(-4); } }, h(Icon, { name: 'zoomIn', size: 15 })),
              h('button', { type: 'button', className: 'ms-tool', title: '缩小', onClick: function () { if (rendererRef.current) rendererRef.current.zoom(4); } }, h(Icon, { name: 'zoomOut', size: 15 })),
              h('div', { className: 'ms-tool-divider' }),
              h('button', { type: 'button', className: 'ms-tool' + (moveMode ? ' is-active' : ''), title: '移动元素（也可按住 Alt 拖动）', 'aria-pressed': moveMode ? 'true' : 'false', onClick: function () { setMoveMode(function (v) { return !v; }); } }, h(Icon, { name: 'move', size: 15 })),
              h('button', { type: 'button', className: 'ms-tool' + (data.settings.autoRotate ? ' is-active' : ''), title: '自动环绕', 'aria-pressed': data.settings.autoRotate ? 'true' : 'false', onClick: function () { setSettings({ autoRotate: !data.settings.autoRotate }); } }, h(Icon, { name: 'rotate', size: 15 })),
              h('button', { type: 'button', className: 'ms-tool' + (data.settings.grid ? ' is-active' : ''), title: '地面网格', 'aria-pressed': data.settings.grid ? 'true' : 'false', onClick: function () { setSettings({ grid: !data.settings.grid }); } }, h(Icon, { name: 'grid', size: 15 })),
              h('div', { className: 'ms-tool-divider' }),
              h('button', { type: 'button', className: 'ms-tool', title: '保存场景快照 PNG', onClick: snapshot }, h(Icon, { name: 'screenshot', size: 15 })),
              h('button', { type: 'button', className: 'ms-tool' + (fullscreen ? ' is-active' : ''), title: fullscreen ? '退出全屏' : '全屏', onClick: toggleFullscreen }, h(Icon, { name: 'expand', size: 15 }))
            ),
            h('div', { className: 'ms-stage-bottom' },
              selected ? h('div', { className: 'ms-stage-hud' },
                h(Icon, { name: TYPE_ICONS[selected.type] || 'box', size: 12 }),
                h('b', null, selectedLabel),
                h('span', { className: 'ms-hud-sep' }),
                h('span', null, 'x ' + Number(selected.x).toFixed(1) + ' / z ' + Number(selected.z).toFixed(1)),
                h('button', { type: 'button', className: 'ms-soft-btn', style: { height: '21px', marginLeft: '3px' }, onClick: function () { setTab('elements'); setLeftOpen(true); } }, '编辑')
              ) : h('div', { className: 'ms-stage-tip' },
                h('span', null, '拖动旋转 · 滚轮缩放 · 双击复位 · '),
                h('kbd', null, 'Alt'),
                h('span', null, ' 拖动元素')
              ),
              h('div', { className: 'ms-stage-hud' },
                h('span', null, 'FPS '), h('b', null, String(stats.fps)),
                h('span', { className: 'ms-hud-sep' }),
                h('span', null, '元素 '), h('b', null, String(elements.length)),
                h('span', { className: 'ms-hud-sep' }),
                h('span', null, '面 '), h('b', null, String(stats.calls || 0)),
                h('span', { className: 'ms-hud-sep' }),
                h('span', null, quality.name)
              )
            ),
            h(Timeline, { trips, activeId: trip.id, onSelect: selectTrip, onAdd: function () { setAddOpen(true); }, onDelete: requestDeleteTrip })
          ),
          h(RightPanel, {
            trip,
            city,
            onOpenPhoto: function (photo) { setLightbox(photo); },
            onOpenNotes: function () { setTab('journey'); setLeftOpen(true); },
            onFeedback: function () { setTab('feedback'); setLeftOpen(true); },
          })
        ),
        addOpen ? h(AddTripModal, {
          initialCity: city,
          onClose: function () { setAddOpen(false); },
          onCreate: addTrip,
        }) : null,
        confirmState ? h(ConfirmModal, {
          open: true,
          title: confirmState.title,
          message: confirmState.message,
          confirmText: confirmState.confirmText,
          onCancel: function () { setConfirmState(null); },
          onConfirm: confirmState.onConfirm,
        }) : null,
        lightbox ? h(Lightbox, {
          photo: lightbox,
          onClose: function () { setLightbox(null); },
          onAddScene: addPhotoToScene,
        }) : null,
        h('input', { ref: importRef, type: 'file', accept: '.json,application/json', style: { display: 'none' }, onChange: handleImport }),
        toast ? h('div', { className: 'ms-toast' + (toast.error ? ' is-error' : ''), role: 'status' }, toast.message) : null
      );
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.effect(function () {
          const style = document.createElement('style');
          style.dataset.dshMemosphere = '1';
          style.textContent = CSS;
          document.head.appendChild(style);
          return function () { style.remove(); };
        });

        ctx.slots.inject('sidebar.panellist', function () {
          return ctx.slots.register({
            name: 'sidebar.panellist',
            id: 'memosphere',
            order: 40,
            label: 'MemoSphere',
          }, MemoSphereIcon);
        });

        ctx.slots.inject('main', function () {
          return ctx.slots.register({
            name: 'main',
            key: 'memosphere',
          }, MemoSphereApp);
        });
      },
    };
  },
});
