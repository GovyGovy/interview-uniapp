"use strict";
const proxyConfig = {
  // 开发环境配置
  development: {
    // 使用Vite代理
    vite: {
      enabled: true,
      baseUrl: "/api",
      target: "http://127.0.0.1:8080"
    },
    // 使用独立代理服务器
    express: {
      enabled: false,
      baseUrl: "http://localhost:3001/api",
      target: "http://127.0.0.1:8080"
    }
  },
  // 生产环境配置
  production: {
    // 生产环境直接访问后端
    direct: {
      enabled: true,
      baseUrl: "http://127.0.0.1:8080"
    }
  }
};
function getProxyConfig() {
  const env = "development";
  return proxyConfig[env];
}
function getApiBaseUrl() {
  const config = getProxyConfig();
  if (config.vite && config.vite.enabled) {
    return config.vite.baseUrl;
  }
  if (config.express && config.express.enabled) {
    return config.express.baseUrl;
  }
  if (config.direct && config.direct.enabled) {
    return config.direct.baseUrl;
  }
  return "/api";
}
function buildApiUrl(endpoint) {
  const baseUrl = getApiBaseUrl();
  return `${baseUrl}${endpoint}`;
}
const API_ENDPOINTS = {
  USER_TEAM_WORK_TREND: "/admin/work/getUserTeamWorkTrend"
};
exports.API_ENDPOINTS = API_ENDPOINTS;
exports.buildApiUrl = buildApiUrl;
//# sourceMappingURL=../../.sourcemap/mp-weixin/config/proxy.js.map
