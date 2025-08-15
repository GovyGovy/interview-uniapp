# Uniapp ECharts 增长趋势统计图

这是一个使用uniapp和echarts实现的增长趋势统计图表项目。

## 功能特性

- 📊 使用ECharts绘制曲线图
- 🔄 调用后端API获取实时数据
- 📱 支持多端运行（H5、小程序、App）
- 🎨 美观的UI设计，包含加载状态
- 📈 展示用户、队伍、作品的增长趋势
- 👆 移动端触摸交互优化
- 📐 响应式设计，适配不同屏幕尺寸
- 🎯 自定义图例，清晰标识数据系列

## 技术栈

- uniapp
- echarts 6.0.0
- uni-echarts 1.1.0

## 安装依赖

```bash
npm install
```

## 运行项目

### H5端
```bash
npm run dev:h5
```

### 微信小程序
```bash
npm run dev:mp-weixin
```

### App端
```bash
npm run dev:app
```

## 后端接口

项目调用后端接口：`http://127.0.0.1:8080/admin/work/getUserTeamWorkTrend`

### 接口说明
- **请求方式**: GET
- **接口路径**: `/admin/work/getUserTeamWorkTrend`
- **返回数据**: 包含时间、用户数量、队伍数量、作品数量的增长趋势数据

### 数据格式
```json
{
  "code": 1,
  "msg": "",
  "data": [
    {
      "time": "2024-08-07",
      "user": 0,
      "team": 0,
      "work": 0
    }
  ]
}
```

## 项目结构

```
uniapp-echart/
├── pages/
│   └── index/
│       └── index.vue          # 主页面，包含图表
├── static/                    # 静态资源
├── package.json              # 项目依赖
├── manifest.json             # 项目配置
└── pages.json               # 页面路由配置
```

## 注意事项

1. 确保后端服务运行在 `127.0.0.1:8080`
2. 如果后端接口无法访问，系统会自动使用模拟数据
3. 图表支持触摸交互，适合移动端操作
4. 图表会自动适配屏幕尺寸变化
5. 支持触摸滑动和缩放操作

## 自定义配置

可以在 `pages/index/index.vue` 文件中修改：
- 图表样式和颜色
- 模拟数据
- 接口地址
- 图表配置选项 