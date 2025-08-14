<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input
        v-model="listQuery.info"
        placeholder="服务名称/服务描述"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />

      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">
        Search
      </el-button>
      <router-link :to="'/service/service_create_http/'"> <!--这里设置了跳转路由规则 -->
        <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit">
          添加HTTP服务
        </el-button>
      </router-link>
      <router-link :to="'/service/service_create_tcp/'">
        <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit">
          添加TCP服务
        </el-button>
      </router-link>
      <router-link :to="'/service/service_create_grpc/'">
        <el-button class="filter-item" style="margin-left: 10px;" type="primary" icon="el-icon-edit">
          添加GRPC服务
        </el-button>
      </router-link>

    </div>

    <el-table
      :key="tableKey"
      v-loading="listLoading"
      :data="list"
      border
      fit
      highlight-current-row
      style="width: 100%;"
    >
      <el-table-column label="ID" prop="id" align="center" width="80">
        <template slot-scope="{row}">
          <span>{{ row.id }}</span>
        </template>
      </el-table-column>

      <el-table-column label="服务名称" min-width="150px" align="center">
        <template slot-scope="{row}">
          <span class="link-type">{{ row.service_name }}</span>
          <!-- <el-tag>{{ row.service_name }}</el-tag> -->
        </template>
      </el-table-column>
      <el-table-column label="服务描述" min-width="150px" align="center">
        <template slot-scope="{row}">
          <span class="link-type">{{ row.service_desc }}</span>
        </template>
      </el-table-column>
      <el-table-column label="服务类型" min-width="80px" align="center">
        <template slot-scope="{row}">
          <span class="link-type">{{ row.load_type | loadTypeFilter }}</span>
          <!-- <el-tag>{{ row.service_name }}</el-tag> -->
        </template>
      </el-table-column>
      <el-table-column label="服务地址" min-width="200px" align="center">
        <template slot-scope="{row}">
          <span class="link-type">{{ row.service_addr }}</span>
          <!-- <el-tag>{{ row.service_name }}</el-tag> -->
        </template>
      </el-table-column>
      <el-table-column label="QPS" min-width="75px" align="center">
        <template slot-scope="{row}">
          <span class="link-type">{{ row.qps }}</span>
          <!-- <el-tag>{{ row.service_name }}</el-tag> -->
        </template>
      </el-table-column>

      <el-table-column label="QPD" min-width="75px" align="center">
        <template slot-scope="{row}">
          <span class="link-type">{{ row.qpd }}</span>
          <!-- <el-tag>{{ row.service_name }}</el-tag> -->
        </template>
      </el-table-column>

      <el-table-column label="节点数量" min-width="100px" align="center">
        <template slot-scope="{row}">
          <span class="link-type">{{ row.total_node }}</span>
          <!-- <el-tag>{{ row.service_name }}</el-tag> -->
        </template>
      </el-table-column>

      <el-table-column label="操作" align="center" width="230" class-name="small-padding fixed-width">
        <template slot-scope="{row,$index}">
          <!-- 添加触发后的页面跳转，基于路由器 -->
          <router-link :to="'/service/service_stat/' + row.id">
            <el-button type="primary" size="mini">
              统计
            </el-button>
          </router-link>
          <router-link v-if="row.load_type === 0" :to="'/service/service_edit_http/' + row.id">
            <el-button type="primary" size="mini">
              修改
            </el-button>
          </router-link>
          <router-link v-if="row.load_type === 1" :to="'/service/service_edit_tcp/' + row.id">
            <el-button type="primary" size="mini">
              修改
            </el-button>
          </router-link>
          <router-link v-if="row.load_type === 2" :to="'/service/service_edit_grpc/' + row.id">
            <el-button type="primary" size="mini">
              修改
            </el-button>
          </router-link>
          <el-button size="mini" type="danger" @click="handleDelete(row, $index)">
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页查询 -->
    <pagination
      v-show="total > 0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList"
    />

  </div>
</template>

<script>
import { serviceList, serviceDelete } from '@/api/service'
import waves from '@/directive/waves' // waves directive
// import { parseTime } from '@/utils'
import Pagination from '@/components/Pagination' // secondary package based on el-pagination

// 常量定义
const loadTypeOptions = [
  { key: 0, display_name: 'HTTP' },
  { key: 1, display_name: 'TCP' },
  { key: 2, display_name: 'gRPC' }
]

const loadTypeKeyValue = loadTypeOptions.reduce(
  (acc, cur) => {
    acc[cur.key] = cur.display_name
    return acc
  }, {}
)

export default {
  name: 'ServiceName', // 页面名称
  components: { Pagination },
  directives: { waves },
  filters: {
    loadTypeFilter(type) {
      // console.log(type)
      return loadTypeKeyValue[type]
    }
  },
  data() { // 双向数据绑定
    return {
      tableKey: 0,
      list: null,
      total: 0,
      listLoading: true,
      listQuery: { // 查询参数
        page_no: 1,
        page_size: 20,
        info: ''

      },

      temp: {
        id: undefined

      }

    }
  },
  created() { // 渲染之前先调用的方法，取出数据
    this.getList()
  },
  methods: {
    getList() {
      this.listLoading = true
      serviceList(this.listQuery).then(response => {
        this.list = response.data.list // 这里要和swag中的字段对其
        this.total = response.data.total

        // Just to simulate the time of the request
        setTimeout(() => {
          this.listLoading = false
        }, 1.5 * 1000)
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 处理删除逻辑
    handleDelete(row, index) {
      this.$confirm('此操作将永久删除该服务, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // 用户点击了“确定”
        const deleteQuery = {
          'id': row.id
        }
        this.listLoading = true // 开始加载

        serviceDelete(deleteQuery)
          .then(response => {
            // 请求成功返回
            this.listLoading = false // 结束加载

            // 假设后端返回格式为 { errno: 0, message: "success", data: ... }
            // 请根据你实际的 API 返回结构调整判断条件和消息字段
            if (response.errno === 0) {
              // 后端确认删除成功
              // this.list.splice(index, 1); // 如果 getList 不会自动刷新且你想立刻看到效果，可以保留这行
              this.getList() // 推荐：重新获取列表以确保数据一致性

              this.$notify({
                title: 'Success',
                message: '删除成功', // 或者使用 response.message
                type: 'success',
                duration: 2000
              })
            } else {
              // 后端返回错误，删除失败
              this.$notify({
                title: 'Failed',
                message: response.message || '删除失败', // 显示后端返回的错误信息
                type: 'error', // 使用 error 类型
                duration: 3000 // 可以稍长一点
              })
              this.getList() // 推荐：重新获取列表以确保数据一致性
            }
          })
          .catch(error => {
            // 请求本身失败（如网络错误、服务器错误 500 等）
            this.listLoading = false // 结束加载
            console.error('Delete request failed:', error) // 记录错误到控制台
            this.$notify({
              title: 'Error',
              message: '删除请求失败，请检查网络或稍后重试',
              type: 'error',
              duration: 3000
            })
          })
      }).catch(() => {
        // 用户点击了“取消”或关闭了对话框
        this.$notify({
          title: 'Cancelled',
          message: '已取消删除',
          type: 'info',
          duration: 2000
        })
        // 注意：这里不需要操作 this.list
      })
      // 注意：不要在这里操作 this.list.splice(index, 1);
    }

  }
}
</script>
