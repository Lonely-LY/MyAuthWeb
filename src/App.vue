<template>
  <a-config-provider :locale="zhCN">
    <div id="app">
      <router-view />
    </div>
  </a-config-provider>
</template>

<script>
import zhCN from 'ant-design-vue/es/locale/zh_CN'
import moment from 'moment'
import 'moment/locale/zh-cn'
moment.locale('zh-cn')
// import axios from 'axios'

import { AppDeviceEnquire } from '@/utils/mixin'

export default {
  mixins: [AppDeviceEnquire],
  data() {
    return {
      zhCN
    }
  },
  watch:{
  },
  mounted() {
    // document.title="你想要的标题"
    let serverConfigJson = localStorage.getItem('serverConfig')
    if(serverConfigJson){
      let settings = JSON.parse(serverConfigJson)
      document.title = settings.projectName
    }
  }
}
</script>
<style>
#app {
  height: 100%;
}
</style>
