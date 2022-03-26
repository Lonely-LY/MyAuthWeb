# MyAuthWeb

#### 介绍
My框架系列的auth管理前端部分，支持二级目录部署，绑定dist上级目录，修改dist名称即可

预览：https://www.cnblogs.com/daen/p/16019664.html

本分支的部分配置内容使用公开文件，修改public/serverConfig.json文件配置初始值，编译后此文件也会出现在根目录，修改后同样生效，注：务必与.env文件以及src/config/defautSetting.js区别使用，此分支下的部分配置限制为public/serverConfig.json生效，而.env文件中的无效，详见对应文件引用
#### 软件架构
VUE 3 + Antd vue


#### 使用前准备

1.  配置好VUE基础环境（包括脚手架与node.js）
2.  安装yarn

#### 使用说明

1.  运行 yarn 还原包
2.  运行 yarn run serve 启动项目  
3.  运行 yarn build 发行项目
4.  主页配置、启动端口、后端请求url（包括测试环境与生产环境）等均可在根目录下.env文件中配置
5.  路由从后端获取，可在src\utils\routerUtil.js中配置开发模式固定路由
6.  路由目录
      - [x] 主页 
      - [x] 数据看板
      - [x] 信息管理
        - [x] 软件管理
        - [x] 版本管理
        - [x] 用户管理
      - [x] 数据维护
        - [x] 回复管理
        - [x] 卡密管理
        - [x] 函数管理
        - [x] 事件管理
        - [x] 封禁管理
        - [x] 数据管理
        - [x] 代理卡密
      - [x] 系统设置
        - [x] 管理员管理
        - [x] 管理员日志
        - [x] 用户日志
        - [x] 菜单管理
        - [x] 角色管理
        - [x] 策略管理
        - [x] 系统设置
      - [x] 我的管理
        - [x] 我的授权
        - [x] 我的卡密
        - [x] 我的余额


#### 参与贡献

1.  Fork 本仓库
2.  新建 Feat_xxx 分支
3.  提交代码
4.  新建 Pull Request


#### 其他
支持全栈项目定制


联系邮箱：soloshine.cfh@foxmail.com

联系QQ：1454148438

