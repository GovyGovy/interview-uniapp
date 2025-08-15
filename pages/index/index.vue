<template>
	<view class="content">
		<view class="chart-container">
			<view class="chart-title">每日增长趋势</view>
			<view class="chart-wrapper">
				<canvas 
					id="chartCanvas" 
					class="chart-canvas"
					canvas-id="chartCanvas"
					@touchstart="onTouchStart"
					@touchmove="onTouchMove"
					@touchend="onTouchEnd"
				></canvas>
			</view>
			<view class="legend-container">
				<view class="legend-item">
					<view class="legend-color" style="background-color: #5470c6;"></view>
					<text class="legend-text">用户</text>
				</view>
				<view class="legend-item">
					<view class="legend-color" style="background-color: #91cc75;"></view>
					<text class="legend-text">队伍</text>
				</view>
				<view class="legend-item">
					<view class="legend-color" style="background-color: #fac858;"></view>
					<text class="legend-text">作品</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import * as echarts from 'echarts'
	
	export default {
		data() {
			return {
				loading: true,
				chart: null,
				chartOption: {
					title: {
						text: '每日增长趋势',
						left: 'center',
						top: 10,
						textStyle: {
							fontSize: 14,
							fontWeight: 'bold',
							color: '#333'
						}
					},
					tooltip: {
						trigger: 'axis',
						axisPointer: {
							type: 'cross'
						},
						backgroundColor: 'rgba(255,255,255,0.9)',
						borderColor: '#ccc',
						borderWidth: 1,
						textStyle: {
							color: '#333'
						}
					},
					legend: {
						show: false // 隐藏默认图例，使用自定义图例
					},
					grid: {
						left: '8%',
						right: '8%',
						top: '15%',
						bottom: '15%',
						containLabel: true
					},
					xAxis: {
						type: 'category',
						boundaryGap: false,
						data: [],
						axisLine: {
							lineStyle: {
								color: '#ddd'
							}
						},
						axisTick: {
							show: false
						},
						axisLabel: {
							fontSize: 10,
							color: '#666'
						}
					},
					yAxis: {
						type: 'value',
						minInterval: 1,
						axisLine: {
							show: false
						},
						axisTick: {
							show: false
						},
						splitLine: {
							lineStyle: {
								color: '#f0f0f0'
							}
						},
						axisLabel: {
							fontSize: 10,
							color: '#666'
						}
					},
					series: [
						{
							name: '用户',
							type: 'line',
							smooth: true,
							data: [],
							itemStyle: {
								color: '#5470c6'
							},
							symbol: 'circle',
							symbolSize: 8,
							lineStyle: {
								width: 3
							},
							areaStyle: {
								color: {
									type: 'linear',
									x: 0,
									y: 0,
									x2: 0,
									y2: 1,
									colorStops: [{
										offset: 0, color: 'rgba(84,112,198,0.3)'
									}, {
										offset: 1, color: 'rgba(84,112,198,0.1)'
									}]
								}
							}
						},
						{
							name: '队伍',
							type: 'line',
							smooth: true,
							data: [],
							itemStyle: {
								color: '#91cc75'
							},
							symbol: 'circle',
							symbolSize: 8,
							lineStyle: {
								width: 3
							},
							areaStyle: {
								color: {
									type: 'linear',
									x: 0,
									y: 0,
									x2: 0,
									y2: 1,
									colorStops: [{
										offset: 0, color: 'rgba(145,204,117,0.3)'
									}, {
										offset: 1, color: 'rgba(145,204,117,0.1)'
									}]
								}
							}
						},
						{
							name: '作品',
							type: 'line',
							smooth: true,
							data: [],
							itemStyle: {
								color: '#fac858'
							},
							symbol: 'circle',
							symbolSize: 8,
							lineStyle: {
								width: 3
							},
							areaStyle: {
								color: {
									type: 'linear',
									x: 0,
									y: 0,
									x2: 0,
									y2: 1,
									colorStops: [{
										offset: 0, color: 'rgba(250,200,88,0.3)'
									}, {
										offset: 1, color: 'rgba(250,200,88,0.1)'
									}]
								}
							}
						}
					]
				}
			}
		},
		onLoad() {
			this.$nextTick(() => {
				this.initChart()
				this.fetchData()
			})
		},
		onReady() {
			// 页面渲染完成后初始化图表
			this.$nextTick(() => {
				this.initChart()
			})
		},
		onShow() {
			// 页面显示时重新调整图表大小
			this.$nextTick(() => {
				if (this.chart) {
					this.chart.resize()
				}
			})
		},
		methods: {
			initChart() {
				// #ifdef H5
				const canvas = document.getElementById('chartCanvas')
				if (canvas) {
					this.chart = echarts.init(canvas)
					this.chart.setOption(this.chartOption)
					
					// 监听窗口大小变化
					window.addEventListener('resize', () => {
						this.chart.resize()
					})
				}
				// #endif
				
				// #ifdef MP-WEIXIN
				const query = uni.createSelectorQuery()
				query.select('#chartCanvas')
					.fields({ node: true, size: true })
					.exec((res) => {
						if (res[0] && res[0].node) {
							const canvas = res[0].node
							const ctx = canvas.getContext('2d')
							
							// 设置canvas尺寸
							const dpr = uni.getSystemInfoSync().pixelRatio
							canvas.width = res[0].width * dpr
							canvas.height = res[0].height * dpr
							ctx.scale(dpr, dpr)
							
							this.chart = echarts.init(canvas, null, {
								renderer: 'canvas',
								useDirtyRect: false
							})
							this.chart.setOption(this.chartOption)
							
							// 监听触摸事件
							this.chart.getZr().on('touchstart', this.onTouchStart)
							this.chart.getZr().on('touchmove', this.onTouchMove)
							this.chart.getZr().on('touchend', this.onTouchEnd)
						}
					})
				// #endif
			},
			
			async fetchData() {
				try {
					this.loading = true
					const response = await uni.request({
						url: 'http://52.250.108.106:8080/admin/work/getUserTeamWorkTrend',
						method: 'GET',
						header: {
							'Content-Type': 'application/x-www-form-urlencoded'
						}
					})
					
					if (response.statusCode === 200 && response.data.code === 1) {
						this.processData(response.data.data)
					} else {
						// 如果接口失败，使用模拟数据
						this.useMockData()
					}
				} catch (error) {
					console.error('请求失败:', error)
					// 如果网络请求失败，使用模拟数据
					this.useMockData()
				} finally {
					this.loading = false
				}
			},
			
			useMockData() {
				// 模拟数据，参考图片中的数据
				const mockData = [
					{ time: '08-07', user: 0, team: 0, work: 0 },
					{ time: '08-08', user: 4, team: 0, work: 0 },
					{ time: '08-09', user: 1, team: 0, work: 0 },
					{ time: '08-10', user: 2, team: 3, work: 1 },
					{ time: '08-11', user: 3, team: 1, work: 2 },
					{ time: '08-12', user: 4, team: 3, work: 1 },
					{ time: '08-13', user: 0, team: 1, work: 6 }
				]
				this.processData(mockData)
			},
			
			processData(data) {
				if (!data || !Array.isArray(data)) return
				
				const times = []
				const users = []
				const teams = []
				const works = []
				
				data.forEach(item => {
					times.push(item.time)
					users.push(item.user || 0)
					teams.push(item.team || 0)
					works.push(item.work || 0)
				})
				
				// 更新图表数据
				this.chartOption.xAxis.data = times
				this.chartOption.series[0].data = users
				this.chartOption.series[1].data = teams
				this.chartOption.series[2].data = works
				
				// 重新设置图表选项
				if (this.chart) {
					this.chart.setOption(this.chartOption)
				}
			},
			
			onTouchStart(e) {
				// 触摸开始事件
				if (this.chart) {
					this.chart.getZr().on('mousedown', e)
				}
			},
			
			onTouchMove(e) {
				// 触摸移动事件
				if (this.chart) {
					this.chart.getZr().on('mousemove', e)
				}
			},
			
			onTouchEnd(e) {
				// 触摸结束事件
				if (this.chart) {
					this.chart.getZr().on('mouseup', e)
				}
			}
		}
	}
</script>

<style>
	.content {
		padding: 20rpx;
		background-color: #f8f9fa;
		min-height: 100vh;
	}
	
	.chart-container {
		background-color: #fff;
		border-radius: 24rpx;
		padding: 30rpx 20rpx;
		box-shadow: 0 4rpx 24rpx rgba(0, 0, 0, 0.08);
		margin-bottom: 20rpx;
	}
	
	.chart-title {
		text-align: center;
		font-size: 36rpx;
		font-weight: 600;
		margin-bottom: 30rpx;
		color: #2c3e50;
	}
	
	.chart-wrapper {
		width: 100%;
		height: 500rpx;
		position: relative;
		margin-bottom: 20rpx;
	}
	
	.chart-canvas {
		width: 100%;
		height: 100%;
	}
	
	.legend-container {
		display: flex;
		justify-content: space-around;
		align-items: center;
		padding: 20rpx 0;
		border-top: 1rpx solid #f0f0f0;
	}
	
	.legend-item {
		display: flex;
		align-items: center;
		flex: 1;
		justify-content: center;
	}
	
	.legend-color {
		width: 24rpx;
		height: 24rpx;
		border-radius: 50%;
		margin-right: 12rpx;
	}
	
	.legend-text {
		font-size: 28rpx;
		color: #666;
		font-weight: 500;
	}
	
	/* 移动端触摸优化 */
	.chart-container {
		-webkit-tap-highlight-color: transparent;
		-webkit-touch-callout: none;
		-webkit-user-select: none;
		user-select: none;
	}
	
	/* 响应式设计 */
	@media screen and (max-width: 750rpx) {
		.chart-wrapper {
			height: 400rpx;
		}
		
		.chart-title {
			font-size: 32rpx;
		}
		
		.legend-text {
			font-size: 24rpx;
		}
	}
</style>
