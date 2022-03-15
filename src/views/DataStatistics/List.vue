<template>
  <div>
    <a-card :bordered="false">
      <div
        class="table-operator"
        style="margin-bottom:15px"
      >
        <a-button
          type="primary"
          icon="redo"
          @click="getDataList()"
          style="margin-left:15px"
        >刷新</a-button>
      </div>

      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="10">
            <a-col
              :md="4"
              :sm="24"
            >
              <a-form-item label="查询软件">
                <a-select
                  v-model="queryParam.id"
                  allowClear
                  showSearch
                  :filterOption="filterOption"
                  placeholder="软件"
                  @change="softChange"
                >
                  <a-select-option
                    v-for="item in softListEx"
                    :key="item.id"
                  >{{item.name}}</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>

            <a-col
              :md="2"
              :sm="24"
            >
              <a-button
                type="primary"
                @click="getDataList"
              >查询</a-button>
            </a-col>
          </a-row>
        </a-form>
      </div>

      <a-row :gutter="10">
        <a-col
          :md="4"
          :sm="24"
        >
          <a-card title="软件信息">
            <a-form>
              <a-form-item label="软件名">
                <a-input
                  v-model="entity.softName"
                  disabled
                />
              </a-form-item>
              <a-form-item label="1天内新增用户数">
                <a-input
                  v-model="entity.nearly1"
                  disabled
                />
              </a-form-item>
              <a-form-item label="在线用户数">
                <a-input
                  v-model="entity.onlineCount"
                  disabled
                />
              </a-form-item>
              <a-form-item label="7天内新增用户数">
                <a-input
                  v-model="entity.nearly7"
                  disabled
                />
              </a-form-item>
              <a-form-item label="总用户数">
                <a-input
                  v-model="entity.allCount"
                  disabled
                />
              </a-form-item>
              <a-form-item label="30天内新增用户数">
                <a-input
                  v-model="entity.nearly30"
                  disabled
                />
              </a-form-item>

            </a-form>
          </a-card>
        </a-col>
        <a-col
          :md="10"
          :sm="24"
        >
          <a-table
            ref="table"
            :columns="columns"
            :rowKey="row => row.id"
            :dataSource="data"
            :pagination="pagination"
            :loading="loading"
            @change="handleTableChange"
            :bordered="true"
            size="small"
          >
            <template slot="title">
              数据排行
            </template>
            <span
              slot="status"
              slot-scope="text"
            >
              <a-tag
                color="#f50"
                v-if="text==0"
              >停用</a-tag>
              <a-tag
                color="#108ee9"
                v-else-if="text==1"
              >正常</a-tag>
              <a-tag
                color="#F4A460"
                v-else
              >未知</a-tag>
            </span>

            <a-tooltip
              slot="longText"
              slot-scope="text"
            >
              <span slot="title">
                {{text}}
              </span>{{getSubStr(text)}}
            </a-tooltip>

            <span
              slot="time"
              slot-scope="text"
            >
              {{getFormatDate(text)}}
            </span>

          </a-table>
        </a-col>
        <a-col
          :md="10"
          :sm="24"
        >
          <a-table
            ref="table2"
            :columns="columns2"
            :rowKey="row => row.id"
            :dataSource="data2"
            :pagination="pagination2"
            :loading="loading"
            @change="handleTableChange"
            :bordered="true"
            size="small"
          >
            <template slot="title">
              设备排行
            </template>
            <span
              slot="status"
              slot-scope="text"
            >
              <a-tag
                color="#f50"
                v-if="text==0"
              >停用</a-tag>
              <a-tag
                color="#108ee9"
                v-else-if="text==1"
              >正常</a-tag>
              <a-tag
                color="#F4A460"
                v-else
              >未知</a-tag>
            </span>

            <a-tooltip
              slot="longText"
              slot-scope="text"
            >
              <span slot="title">
                {{text}}
              </span>{{getSubStr(text)}}
            </a-tooltip>

            <span
              slot="time"
              slot-scope="text"
            >
              {{getFormatDate(text)}}
            </span>

          </a-table>
        </a-col>
      </a-row>
    </a-card>
    <chart></chart>
  </div>
</template>

<script>
import Chart from './Chart.vue'

const columns = [
  { title: '软件名', align:'center', dataIndex: 'fromSoftName', width: '8%' },
  { title: '类型', align:'center', dataIndex: 'type', width: '8%' },
  { title: '内容', align:'center', dataIndex: 'content', width: '8%' },
  { title: '次数', align:'center', dataIndex: 'count', width: '8%' }
]

const columns2 = [
  { title: '软件名', align:'center', dataIndex: 'fromSoftName', width: '8%' },
  { title: '设备信息', align:'center', dataIndex: 'deviceInfo', width: '8%' },
  { title: '数量', align:'center', dataIndex: 'count', width: '8%' }
]

export default {
  components: {
    Chart
  },
  mounted() {
    this.getSoftListEx()
    setTimeout(()=>{
      this.getDataList()
    },300)
  },
  data() {
    return {
      data: [],
      data2: [],
      entity:{},
      pagination: {
        current: 1,
        pageSize: 10,
        showTotal: (total, range) => `总数:${total} 当前:${range[0]}-${range[1]}`
      },
      pagination2: {
        current: 1,
        pageSize: 10,
        showTotal: (total, range) => `总数:${total} 当前:${range[0]}-${range[1]}`
      },
      filters: {},
      sorter: { field: 'id', order: 'asc' },
      sorter2: { field: 'id', order: 'asc' },
      loading: false,
      columns,
      columns2,
      queryParam: {},
      visible: false,

      getSubStr:(str,length=20)=>{
        return str==null? "" : str.length<20 ? str : str.substr(0, length)+"…"
      },
      softListEx:[],
      verList:[],
      eventList:[],

      softId:"",
      title:"",
      behaviorType:1
    }
  },
  methods: {
    getFormatDate(nS) {    
      let date = new Date(parseInt(nS) * 1000);
      let formatDate = (now) => {
        var year = now.getFullYear();
        var month = now.getMonth() + 1;
        var date = now.getDate();
        var hour = now.getHours();
        var minute = now.getMinutes();
        var second = now.getSeconds();
        return year + "-" + month + "-" + date + " " + hour + ":" + minute + ":" + second;
      }
      return formatDate(date)
    },
    handleTableChange(pagination, filters, sorter) {
      this.pagination = { ...pagination }
      this.filters = { ...filters }
      this.sorter = { ...sorter }
      this.getDataList()
    },
    getDataList() {
      this.getSoftStatisData()
      this.getDataRanking()
    },
    getSoftStatisData(){
      this.$http.post('/myauth/web/getSoftStatisData', { id: this.queryParam.id }).then(resJson => {
        if(resJson.success){
          this.entity = resJson.result
        }
        else{
          this.$message.error(resJson.msg)
          console.error(resJson)
        }
      })
    },
    getDataRanking(){
      this.selectedRowKeys = []
      this.loading = true
      this.$http
        .post('/myauth/web/getDataRanking', {
          pageIndex: this.pagination.current,
          pageSize: this.pagination.pageSize,
          orders:{
            column: this.sorter.order ? this.sorter.field || 'id' : null,
            asc: this.sorter.order == "ascend" ? true : this.sorter.order=="descend" ? false : null
          },
          // ...this.filters
          ...this.queryParam
        })
        .then(resJson => {
          this.loading = false
          if(resJson.success){
            let result = resJson.result
            if(result.list){
              this.data = result.records
            }
            // const pagination = { ...this.pagination }
            // pagination.total = result.total
            // this.pagination = pagination
          }
          else{
            this.$message.error(resJson.msg)
          }
        })
    },
    getUserDeviceInfoRanking(){
      this.selectedRowKeys2 = []
      this.loading = true
      this.$http
        .post('/myauth/web/getUserDeviceInfoRanking', {
          pageIndex: this.pagination2.current,
          pageSize: this.pagination2.pageSize,
          orders2:{
            column: this.sorter.order ? this.sorter.field || 'id' : null,
            asc: this.sorter.order == "ascend" ? true : this.sorter.order=="descend" ? false : null
          },
          // ...this.filters
          ...this.queryParam
        })
        .then(resJson => {
          this.loading = false
          if(resJson.success){
            let result = resJson.result
            if(result.list){
              this.data2 = result.list
            }
            // const pagination = { ...this.pagination }
            // pagination.total = result.total
            // this.pagination2 = pagination
          }
          else{
            this.$message.error(resJson.msg)
          }
        })
    },
    getSoftListEx(name=""){
      this.$http.post('/myauth/web/getSoftListEx', { name: name }).then(resJson => {
        if(resJson.success){
          this.softListEx = resJson.result
          if(resJson.result.length>0){
            // this.softId = resJson.result[0].id
            this.queryParam.id = resJson.result[0].id
          }
        }
        else{
          this.$message.error(resJson.msg)
          console.error(resJson)
        }
      })
    },
    softChange(){
      this.getDataList()
    },
    filterOption(input, option) {
      return (
        option.componentOptions.children[0].text.toLowerCase().indexOf(input.toLowerCase()) >= 0
      );
    }
  }
}
</script>
