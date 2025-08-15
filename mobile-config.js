// 移动端配置文件
export const mobileConfig = {
  // 触摸交互配置
  touch: {
    enable: true,
    threshold: 10, // 触摸阈值
    longPressDelay: 500, // 长按延迟
    swipeThreshold: 50 // 滑动阈值
  },
  
  // 图表配置
  chart: {
    // 移动端图表尺寸
    mobileHeight: 400,
    tabletHeight: 500,
    desktopHeight: 600,
    
    // 触摸区域配置
    touchArea: {
      padding: 20,
      minSize: 44 // 最小触摸区域
    },
    
    // 响应式断点
    breakpoints: {
      mobile: 750, // rpx
      tablet: 1200,
      desktop: 1500
    }
  },
  
  // 性能优化
  performance: {
    enableAnimation: true,
    animationDuration: 300,
    enableHover: false, // 移动端禁用hover效果
    enableZoom: true,
    zoomLevel: 1.5
  },
  
  // 主题配置
  theme: {
    colors: {
      primary: '#5470c6',
      secondary: '#91cc75',
      accent: '#fac858',
      background: '#f8f9fa',
      surface: '#ffffff',
      text: '#2c3e50',
      textSecondary: '#666666',
      border: '#f0f0f0'
    },
    
    // 移动端字体大小
    fontSize: {
      small: 10,
      medium: 12,
      large: 14,
      title: 16
    },
    
    // 间距配置
    spacing: {
      xs: 8,
      sm: 16,
      md: 24,
      lg: 32,
      xl: 40
    }
  }
}

// 导出默认配置
export default mobileConfig 