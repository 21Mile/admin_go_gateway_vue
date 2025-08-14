<template>
  <div class="dashboard-editor-container">
    <panel-group :data="panelGroupData" />
    <el-row :gutter="32">
      <el-col :xs="24" :sm="24" :lg="16">
        <div class="chart-wrapper">
          <line-chart :chart-data="lineChartData" />
        </div>
      </el-col>
      <el-col :xs="24" :sm="24" :lg="8">
        <div class="chart-wrapper">
          <pie-chart :chart-data="pieChartData" />
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import PanelGroup from './components/PanelGroup'
import LineChart from './components/LineChart'
import PieChart from './components/PieChart'
import { panelGroupData, flowStat, serviceStat } from '@/api/dashboard'

export default {
  name: 'DashboardAdmin',
  components: { PanelGroup, LineChart, PieChart },
  data() {
    return {
      panelGroupData: {
        service_num: 23,
        app_num: 1200,
        current_qps: 0,
        today_request_num: 5
      },
      lineChartData: { title: '全站流量统计', today: [], yesterday: [] },
      pieChartData: { title: '服务占比', legend: [], series: [] }
    }
  },
  created() {
    this.fetchPanelGroupData()
    this.fetchFlowStat()
    this.fetchServiceStat()

    // 每5分钟拉取 current_qps
    this._qpsTimer = setInterval(this.fetchCurrentQps, 5 * 60 * 1000)
  },
  beforeDestroy() {
    clearInterval(this._qpsTimer)
  },
  methods: {
    fetchPanelGroupData() {
      panelGroupData().then(res => {
        this.panelGroupData = res.data
      })
    },
    // 只更新 current_qps
    fetchCurrentQps() {
      panelGroupData().then(res => {
        // 只改这一项
        this.panelGroupData.current_qps = res.data.current_qps
      }).catch(() => {})
    },
    fetchFlowStat() {
      flowStat().then(res => {
        this.lineChartData.today = res.data.today
        this.lineChartData.yesterday = res.data.yesterday
      })
    },
    fetchServiceStat() {
      serviceStat().then(res => {
        this.pieChartData.legend = res.data.legend
        this.pieChartData.series = res.data.data
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.dashboard-editor-container {
  padding: 32px;
  background-color: rgb(240, 242, 245);
  position: relative;

  .github-corner {
    position: absolute;
    top: 0px;
    border: 0;
    right: 0;
  }

  .chart-wrapper {
    background: #fff;
    padding: 16px 16px 0;
    margin-bottom: 32px;
  }
}

@media (max-width:1024px) {
  .chart-wrapper {
    padding: 8px;
  }
}
</style>
