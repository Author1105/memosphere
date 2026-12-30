# MemoSphere · 4D 旅行场景工作台

一个安装在 **DeepSeek Harness（DSH）** 左侧边栏的原生插件。选一个日期、一座城、一种光，MemoSphere 会为它生成一座可以走进去的 3D 场景；手记、照片和地图上的坐标，都停在同一个时间节点上。

![MemoSphere 界面](MemoSphere-漠河-封面.png)

## 功能

- 四维旅行场景：3D 场景 + 时间轴，地点、日期、天气、光线与手记绑定在同一个旅行节点；
- 六类场景元素：建筑、自然、人物、动物、街道、装饰，支持在场景里添加、移动、修改颜色与材质；
- 旅行档案：手记、中国旅行足迹地图、照片相册；照片可以放进 3D 场景成为记忆相框；
- 三套主题：雪原白 / 湖蓝 / 星夜，可调时间、天气、灯光色温与渲染质量；
- 本地保存：数据写入浏览器 `localStorage`，支持 JSON / Markdown 导出与备份载入；
- 体验反馈：内置 5 个任务的体验测试问卷，适合课堂试用与收集改进意见。

## 安装

1. 克隆或下载本仓库，找到 `memosphere/` 目录。
2. 在 DSH 中使用 Plugin Manager 的本地目录安装，或让 Agent 调用：

```text
plugin_manager install_bundle
target: <本仓库>/memosphere 的绝对路径
```

3. 重新加载 DSH 页面；左侧栏出现 **MemoSphere** 图标后，点击进入工作台。

如果刚安装后侧栏还没有出现最新界面，刷新一次 DSH 页面（或重启 DSH）以加载新的 client 模块。

## 仓库内容

```text
memosphere/
  package.json            DSH bundle 清单
  client.js               构建后的浏览器端代码
  index.js                Host 半（空 apply）
  cordis.patch.yml        侧边栏插入配置
  icon.svg                插件图标
  locale/                 中英文插件名与描述
  assets/china-path.txt   中国地图轮廓
  src/                    插件源码与样式
  build.py                从 src 重新构建 client.js
  test_*.cjs              本地测试脚本
  README-MemoSphere.md    完整功能、快捷键、测试与边界说明
 体验测试问卷.md          课堂体验测试问卷
```

完整的使用说明、技术结构、测试记录与已知限制见 [memosphere/README-MemoSphere.md](memosphere/README-MemoSphere.md)。

## 说明

- 本仓库是课程作业的插件源码与使用说明。课堂展示页放在课程作品展仓库中，不在本仓库内。
- 演示视频体积较大，未放入本仓库；展示页内嵌了 56 秒的漠河 4D 录屏。
- 插件数据只保存在本机浏览器，不会上传到服务器，也不调用外部接口。
- 插件仍处在 v1.0.0：3D 场景是风格化立体插画，不是照片级建模；下一步计划迁移到 Three.js / WebGL，并支持真实 GPS 轨迹、360° 明信片与多人协同。

## 验证

在 DSH 的 desktop profile 中安装并启用后，已通过以下验证：

- 侧栏入口与主面板注册；
- 6 个时间节点切换、3D 场景旋转 / 缩放 / 元素编辑；
- 手记、地图迁徙、相册照片入景；
- 三套主题、时间 / 天气 / 灯光色温联动；
- 体验反馈与 JSON / Markdown 导出；
- 无外部网络请求，断网可运行。

> 这是一份课程作业，著作权归作者所有；转载或复用前请联系作者。
