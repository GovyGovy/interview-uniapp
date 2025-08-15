"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      loading: true,
      chart: null,
      chartOption: {
        title: {
          text: "每日增长趋势",
          left: "center",
          top: 10,
          textStyle: {
            fontSize: 14,
            fontWeight: "bold",
            color: "#333"
          }
        },
        tooltip: {
          trigger: "axis",
          axisPointer: {
            type: "cross"
          },
          backgroundColor: "rgba(255,255,255,0.9)",
          borderColor: "#ccc",
          borderWidth: 1,
          textStyle: {
            color: "#333"
          }
        },
        legend: {
          show: false
          // 隐藏默认图例，使用自定义图例
        },
        grid: {
          left: "8%",
          right: "8%",
          top: "15%",
          bottom: "15%",
          containLabel: true
        },
        xAxis: {
          type: "category",
          boundaryGap: false,
          data: [],
          axisLine: {
            lineStyle: {
              color: "#ddd"
            }
          },
          axisTick: {
            show: false
          },
          axisLabel: {
            fontSize: 10,
            color: "#666"
          }
        },
        yAxis: {
          type: "value",
          minInterval: 1,
          axisLine: {
            show: false
          },
          axisTick: {
            show: false
          },
          splitLine: {
            lineStyle: {
              color: "#f0f0f0"
            }
          },
          axisLabel: {
            fontSize: 10,
            color: "#666"
          }
        },
        series: [
          {
            name: "用户",
            type: "line",
            smooth: true,
            data: [],
            itemStyle: {
              color: "#5470c6"
            },
            symbol: "circle",
            symbolSize: 8,
            lineStyle: {
              width: 3
            },
            areaStyle: {
              color: {
                type: "linear",
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [{
                  offset: 0,
                  color: "rgba(84,112,198,0.3)"
                }, {
                  offset: 1,
                  color: "rgba(84,112,198,0.1)"
                }]
              }
            }
          },
          {
            name: "队伍",
            type: "line",
            smooth: true,
            data: [],
            itemStyle: {
              color: "#91cc75"
            },
            symbol: "circle",
            symbolSize: 8,
            lineStyle: {
              width: 3
            },
            areaStyle: {
              color: {
                type: "linear",
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [{
                  offset: 0,
                  color: "rgba(145,204,117,0.3)"
                }, {
                  offset: 1,
                  color: "rgba(145,204,117,0.1)"
                }]
              }
            }
          },
          {
            name: "作品",
            type: "line",
            smooth: true,
            data: [],
            itemStyle: {
              color: "#fac858"
            },
            symbol: "circle",
            symbolSize: 8,
            lineStyle: {
              width: 3
            },
            areaStyle: {
              color: {
                type: "linear",
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [{
                  offset: 0,
                  color: "rgba(250,200,88,0.3)"
                }, {
                  offset: 1,
                  color: "rgba(250,200,88,0.1)"
                }]
              }
            }
          }
        ]
      }
    };
  },
  onLoad() {
    this.$nextTick(() => {
      this.initChart();
      this.fetchData();
    });
  },
  onReady() {
    this.$nextTick(() => {
      this.initChart();
    });
  },
  onShow() {
    this.$nextTick(() => {
      if (this.chart) {
        this.chart.resize();
      }
    });
  },
  methods: {
    initChart() {
      const query = common_vendor.index.createSelectorQuery();
      query.select("#chartCanvas").fields({ node: true, size: true }).exec((res) => {
        if (res[0] && res[0].node) {
          const canvas = res[0].node;
          const ctx = canvas.getContext("2d");
          const dpr = common_vendor.index.getSystemInfoSync().pixelRatio;
          canvas.width = res[0].width * dpr;
          canvas.height = res[0].height * dpr;
          ctx.scale(dpr, dpr);
          this.chart = common_vendor.init(canvas, null, {
            renderer: "canvas",
            useDirtyRect: false
          });
          this.chart.setOption(this.chartOption);
          this.chart.getZr().on("touchstart", this.onTouchStart);
          this.chart.getZr().on("touchmove", this.onTouchMove);
          this.chart.getZr().on("touchend", this.onTouchEnd);
        }
      });
    },
    async fetchData() {
      try {
        this.loading = true;
        const response = await common_vendor.index.request({
          url: "http://122.51.51.36:8081/admin/work/getUserTeamWorkTrend",
          method: "GET",
          header: {
            "Content-Type": "application/x-www-form-urlencoded"
          }
        });
        if (response.statusCode === 200 && response.data.code === 1) {
          this.processData(response.data.data);
        } else {
          this.useMockData();
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/index/index.vue:282", "请求失败:", error);
        this.useMockData();
      } finally {
        this.loading = false;
      }
    },
    useMockData() {
      const mockData = [
        { time: "08-07", user: 0, team: 0, work: 0 },
        { time: "08-08", user: 4, team: 0, work: 0 },
        { time: "08-09", user: 1, team: 0, work: 0 },
        { time: "08-10", user: 2, team: 3, work: 1 },
        { time: "08-11", user: 3, team: 1, work: 2 },
        { time: "08-12", user: 4, team: 3, work: 1 },
        { time: "08-13", user: 0, team: 1, work: 6 }
      ];
      this.processData(mockData);
    },
    processData(data) {
      if (!data || !Array.isArray(data))
        return;
      const times = [];
      const users = [];
      const teams = [];
      const works = [];
      data.forEach((item) => {
        times.push(item.time);
        users.push(item.user || 0);
        teams.push(item.team || 0);
        works.push(item.work || 0);
      });
      this.chartOption.xAxis.data = times;
      this.chartOption.series[0].data = users;
      this.chartOption.series[1].data = teams;
      this.chartOption.series[2].data = works;
      if (this.chart) {
        this.chart.setOption(this.chartOption);
      }
    },
    onTouchStart(e) {
      if (this.chart) {
        this.chart.getZr().on("mousedown", e);
      }
    },
    onTouchMove(e) {
      if (this.chart) {
        this.chart.getZr().on("mousemove", e);
      }
    },
    onTouchEnd(e) {
      if (this.chart) {
        this.chart.getZr().on("mouseup", e);
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o((...args) => $options.onTouchStart && $options.onTouchStart(...args)),
    b: common_vendor.o((...args) => $options.onTouchMove && $options.onTouchMove(...args)),
    c: common_vendor.o((...args) => $options.onTouchEnd && $options.onTouchEnd(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
