import { Axios } from "@/utils/plugin/axios-plugin"

let permissions = []
let inited = false

let OperatorCache = {
    info: {},
    inited() {
        return inited
    },
    init(callBack) {
        if (inited)
            callBack()
        else {
            // Axios.post('/Base_Manage/Home/GetOperatorInfo').then(resJson => {
            //     this.info = resJson.Data.UserInfo
            //     permissions = resJson.Data.Permissions
            //     inited = true
            //     callBack()
            // })
            Axios.post('/myauth/web/checkLogin').then(resJson => {
                //后端无用户权限获取接口，只有在登录时候才有
                // this.info = resJson.Data.UserInfo
                permissions = resJson
                if (resJson.success) {
                    inited = true
                    callBack()
                } else {
                    callBack()
                }
            })
        }
    },
    hasPermission(thePermission) {
        return permissions.includes(thePermission)
    },
    clear() {
        inited = false
        permissions = []
        this.info = {}
    }
}

export default OperatorCache