<template>
  <a-card :bordered="false">
    <a-form-model
      ref="form"
      :model="entity"
      :rules="rules"
    >
      <a-form-model-item
        label="易支付API地址"
        prop="url"
      >
        <a-input
          v-model="entity.url"
          autocomplete="off"
          :disabled="settingFlag"
        />
      </a-form-model-item>
      <a-form-model-item
        label="商户ID"
        prop="pid"
      >
        <a-input
          v-model="entity.pid"
          autocomplete="off"
          :disabled="settingFlag"
        />
      </a-form-model-item>
      <a-form-model-item
        label="商户密匙"
        prop="ekey"
      >
        <a-input
          v-model="entity.ekey"
          autocomplete="off"
          :disabled="settingFlag"
        />
      </a-form-model-item>
      <a-form-model-item
        label="异步通知地址(后端地址)"
        prop="notifyUrl"
      >
        <a-input
          v-model="entity.notifyUrl"
          autocomplete="off"
          :disabled="settingFlag"
        />
      </a-form-model-item>
      <a-form-model-item
        label="支付成功跳转地址"
        prop="openApiKey"
      >
        <a-input
          v-model="entity.returnUrl"
          autocomplete="off"
          :disabled="settingFlag"
        />
      </a-form-model-item>

    </a-form-model>
    <a-button
      @click="settingFlagChange"
      type="primary"
    >{{flagText}}</a-button>
    <a-button
      style="margin-left:5px;"
      @click="submit"
      type="primary"
      :disabled="settingFlag"
    >提交</a-button>
  </a-card>
</template>

<script>

export default {
  mounted() {
   this.init()
  },
  data() {
    return {
      entity: {},
      rules: {
        url: [{ required: true, message: '必填' }],
        pid: [{ required: true, message: '必填' }],
        ekey: [{ required: true, message: '必填' }],
        notifyUrl: [{ required: true, message: '必填' }],
        returnUrl: [{ required: true, message: '必填' }],
      },
      layout: {
        labelCol: { span: 3 },
        wrapperCol: { span: 20 }
      },
      settingFlag:true,
      flagText:"修改epay设置信息"
    }
  },
  methods: {
    init(){
      this.$http.get('/myauth/web/getEpay').then(resJson => {
        if(resJson.success){
          this.entity = resJson.result
        }
        else{
          this.$message.error(resJson.msg)
        }
      })
    },
    settingFlagChange(){
      this.settingFlag = !this.settingFlag
      if(this.settingFlag) this.flagText = "修改epay设置信息"
      else this.flagText = "取消"
    },
    submit() {
      this.$http.post('/myauth/web/editEpay', this.entity).then(resJson => {
        if (resJson.success) {
          this.$message.success(resJson.msg)
        } else {
          this.$message.error(resJson.msg)
        }
      })
    },
  }
}
</script>
