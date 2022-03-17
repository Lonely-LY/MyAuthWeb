<template>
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
      <a-button
        type="primary"
        icon="redo"
        @click="userAgencyPassCard()"
        style="margin-left:15px"
      >使用代理余额卡密</a-button>
    </div>

    <div class="table-page-search-wrapper">
      <a-form layout="inline">
        <a-row :gutter="10">
          <a-col
            :md="2"
            :sm="24"
          >
            <a-form-model-item>
              <a-input
                v-model="queryParam.money"
                placeholder="变动余额"
              />
            </a-form-model-item>
          </a-col>
          <a-col
            :md="2"
            :sm="24"
          >
            <a-form-model-item>
              <a-input
                v-model="queryParam.afterMoney"
                placeholder="变动后的余额"
              />
            </a-form-model-item>
          </a-col>
          <a-col
            :md="3"
            :sm="24"
          >
            <a-form-model-item>
              <a-input
                v-model="queryParam.data"
                placeholder="变动描述"
              />
            </a-form-model-item>
          </a-col>
          <a-col
            :md="3"
            :sm="24"
          >
            <a-form-model-item>
              <a-select
                v-model="queryParam.type"
                placeholder="变动类型"
              >
                <a-select-option key="管理员奖惩">管理员奖惩</a-select-option>
                <a-select-option key="生成卡密">生成卡密</a-select-option>
                <a-select-option key="添加授权">添加授权</a-select-option>
                <a-select-option key="使用卡密">使用卡密</a-select-option>
              </a-select>
            </a-form-model-item>
          </a-col>

          <a-col
            :md="2"
            :sm="24"
          >
            <a-form-model-item>
              <a-input-number
                v-model="queryParam.addTime"
                placeholder="变动时间戳"
                style="width:150px;"
              />
            </a-form-model-item>
          </a-col>

          <a-col
            :md="5"
            :sm="24"
          >
            <a-button
              type="primary"
              @click="getDataList"
            >查询</a-button>
            <a-button
              style="margin-left: 8px"
              @click="() => (queryParam = {})"
            >重置</a-button>
          </a-col>
        </a-row>
      </a-form>
    </div>

    <a-table
      ref="table"
      :columns="columns"
      :rowKey="row => row.id"
      :dataSource="data"
      :pagination="pagination"
      :loading="loading"
      :scroll="{x:1000}"
      @change="handleTableChange"
      :bordered="true"
      size="small"
    >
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

      <span
        slot="fromVer"
        slot-scope="text"
      >
        <span v-if="text">{{text}}</span>
        <span v-else>All</span>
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
    <a-modal
      title="使用代理余额卡密"
      width="40%"
      :visible="visible"
      :confirmLoading="confirmLoading"
      @ok="handleSubmit"
      @cancel="()=>{this.visible=false}"
    >
      <a-form-model
        ref="form"
        :model="entity"
        :rules="rules"
        v-bind="layout"
      >
        <a-form-model-item
          label="卡密"
          prop="ckey"
        >
          <a-input v-model="entity.ckey" />
        </a-form-model-item>
      </a-form-model>
    </a-modal>
  </a-card>
</template>

<script>

const columns = [
  { title: '类型', align:'center', dataIndex: 'type', width: '8%' },
  { title: '变动时间', align:'center', dataIndex: 'addTime', width: '8%', scopedSlots: { customRender: 'time' } },
  { title: '变动余额', align:'center', dataIndex: 'money', width: '8%' },
  { title: '变动后的余额', align:'center', dataIndex: 'afterMoney', width: '8%' },
  { title: '变动账号ID', align:'center', dataIndex: 'adminId', width: '8%' },
  { title: '描述信息', align:'center', dataIndex: 'data' },
]

export default {
  mounted() {
    setTimeout(()=>{
      this.getDataList()
    },300)
  },
  data() {
    return {
      data: [],
      iconType:"down",
      expansion: false,
      pagination: {
        current: 1,
        pageSize: 10,
        showTotal: (total, range) => `总数:${total} 当前:${range[0]}-${range[1]}`
      },
      filters: {},
      sorter: { field: 'Id', order: 'descend' },
      loading: false,
      columns,
      queryParam: {},
      visible: false,

      getSubStr:(str,length=20)=>{
        return str==null? "" : str.length<20 ? str : str.substr(0, length)+"…"
      },

      entity: {},
      rules: {
        ckey: [{ required: true, message: '必填' }]
      },
      layout: {
        labelCol: { span: 5 },
        wrapperCol: { span: 18 }
      },
      confirmLoading:false
    }
  },
  methods: {
    getFormatDate(nS) {    
      if(!nS)return "-"
      if(parseInt(nS)==-1)return "永久"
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
      this.selectedRowKeys = []
      this.loading = true
      this.$http
        .post('/myauth/web/getMyAlogList', {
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
            if(result.records){
              this.data = result.records
            }
            const pagination = { ...this.pagination }
            pagination.total = result.total
            this.pagination = pagination
          }
          else{
            this.$message.error(resJson.msg)
          }
        })
    },
    userAgencyPassCard(){
      this.visible = true
      this.entity = {}
    },
    handleSubmit(){
      this.$refs['form'].validate(valid => {
        if (!valid) {
          return
        }
        let url = "/myauth/web/letACard"
        this.confirmLoading = true
        if(url){
          this.$http.post(url, this.entity).then(resJson => {
            this.confirmLoading = false

            if (resJson.success) {
              this.$message.success(resJson.msg)
              this.visible = false
            } else {
              this.$message.error(resJson.msg)
            }
          })
        }
      })
    }
  }
}
</script>
