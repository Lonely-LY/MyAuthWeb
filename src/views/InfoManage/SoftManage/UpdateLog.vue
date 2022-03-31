<template>
  <div>
    <div>
      软件:{{data.softName}}
    </div>
    <pre>
      更新日志：{{JSON.stringify(data.updlogList,null,'\t')}}
    </pre>
  </div>
</template>

<script>
export default {
  created(){
    this.getUpdateLog(this.$route.query.skey)
  },
  data() {
    return {
      skey:"",
      data:{softName:"",updlogList:[]}
    }
  },
  methods: {
    getUpdateLog(skey){
      console.info("skey:",skey)
      let url = '/myauth/web/getUpdateLog?skey='+skey
      this.$http.get(url).then(resJson => {
        if (resJson.success) {
          this.data = resJson.result
          console.info(resJson.result)
        } else {
          this.$message.error(resJson.msg)
        }
      })
    }
  }
}
</script>
