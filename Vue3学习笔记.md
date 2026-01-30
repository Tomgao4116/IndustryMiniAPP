# Vue学习笔记

<span style="font-size:22px">
    VUE:用于Web前端的框架
    现在主要是用VUE3

    学习重点：
    1：组合式API
    2：typescript（在Java基础上加了类型检测的功能）
    3：Pinia状态存储框架

    安装：要先NodeJS，版本18以上，到官网下载
    有两个脚手架可以VUe工程：VITE和Cli

    安装配置在CMD中执行：
    注意依赖都存在node_modules文件中
    静态资源：图片视频放在public文件夹下
    源代码：放在Src目录下 .vue/.ts文件4
    最根本的页面：index.html
    package.json:存放了各个不同依赖dependence的版本，可以查看，Script部分是启动部分的脚本 里面dev对应npm run dev中的dev
    npm run build：就是表示打包压缩成一个可以在服务器上运行的包

    核心点：
    总函数：index.html:所有东西都在这里面跑
    vue3的核心作用就是在main.ts中用createApp方法创建一个实例，在实例中构建各种应用
    每个Vue文件就相当于一个组件，不同组件可以在不同文件中间嵌套使用
    每个Vue文件主要由3部分构成：
    1：脚本script (lang="ts"):
    （表示script标签部分使用typescript语言，这个标签是用来包含或引用 JavaScript 代码的容器）
    2：模版templete
    3：样式style （关键字scoped：表示让样式只对当前组件生效，不会影响其他组件。）

    VUE数据双向绑定：修改一个的值同时让其本身属性的值也发生变化

    <p>(段落内容)</p>  每个段落代表一段话，会上下分出一段间隔

    <br />:换行

    <hr>:创建一条水平分隔线+换行

    <input />:输入框
    <input v-model="userName"/> {{ userName }}的数据流向：（Vue的双向数据绑定）
    1. 用户在输入框输入 → userName 数据更新 → {{ userName }} 显示更新
    2. 程序修改 userName → 输入框内容更新 → {{ userName }} 显示更新
    数据类型：
    类型	代码	        用途	        示例
    文本	type="text"	    单行文本输入	用户名、标题
    密码	type="password"	密码输入（隐藏）登录密码
    数字	type="number"	数字输入	    年龄、数量、价格
    邮箱	type="email"	邮箱地址	    用户邮箱
    电话	type="tel"	    电话号码	    手机号
    网址	type="url"	    网址链接	    个人网站
    搜索	type="search"	搜索框	        站内搜索
    单选	type="radio"	单选按钮	    性别选择
    多选	type="checkbox"	复选框	        兴趣爱好

    <button>(输入内容)</button>：按钮,连接方法有两种不同的写法
    <button v-on:click="addSalary">提交</button>         效果：点击按钮 → 调用组件的 addSalary() 方法
    <button @click="changeUserInfo">查看个人信息</button> 效果：点击按钮 → 调用组件的 chngeUserInfo() 方法


    <div>(分区内容)</div>：表示分区分块
    <div class="userInfo" v-if="showUserInfo">
    class="userInfo":这里使用CLASS：来调用CSS来修改分区样式，调用的具体Case是CSS中的userInfo
    (CSS一般写在<style>标签里面，或者还有其他路：写在CSS外联文件，直接在标签中写CSS内联等)
    v-if="showUserInfo":这里使用if语句，以showUserInfo作为变量，判断是否显示分区中的内容
    
    <select> 和 <option> :下拉选择框，这两个要一起使用
    写法例子：
    <select name="city">
        <option>北京</option>
        <option>上海</option>
    </select>
    像：<input type="radio" value="1" v-model="userInfo.sex">男</input>：其中radio表示单选按钮
    <select v-model="userInfo.department">
        <option value="dev">开发</option>
        <option value="maintain">运维</option>
        <option value="test">测试</option>
    </select></p>
    每个option表示可以取到的不同的值：value：dev/maintain/test

    配置型api:
    export default{
        里面加属性，加方法等等
    } :
    主要是用来 把一个文件里的主要功能、类、对象或值"送出去"，让其他文件（包括自己：上面的templete部分）可以使用它。
    default里面的this关键字：this.xxxxx:表示当前 Vue 组件实例。
    (配置型API：optionsAPI)，但数据和方法会混合在一起，不容易分清
    产生了组合式API：把每个的对应属性+方法组合在一起
    简化后可以直接在script标签中加入setup：表示Script标签下写的所有内容都被包装进setup函数中

    ref使用：用于普通属性
    1：提前进行导入：import {ref} from 'vue';
    2:作为可相应式数据使用，ref(xxx)后xxx可以直接在模版中调用，但如果要调整值则要使用.value xxx.value+=/-=xxx
    3：当修改一次ref内的值之后会触发所有ref的值重新再绑定一遍
    4：对于对象（结构体）：用reactive实现
    写法：
    import {ref,reactive} from 'vue';
    let s=reactive({userName:'roy',salary:15000})
    function addSalary(){
        s.salary+=1000
    }

    Vue组件的生命周期：
    主要分4个阶段，创建，挂载，更新，销毁
    每个阶段有一前一后两个函数：
    optionAPI：
    创建：... ...
    挂载：... ...
    更新：... ...
    销毁：... ...
    componentAPI：
    创建：setup
    挂载：onBeforeMount   onMouted
    更新：onBeforeUpdate  onUpdated
    销毁：onBeforeUnmount onUnmounted

VUe3项目结构：
src/
├── api/
│   ├── index.js          # axios实例和拦截器
│   ├── auth.js           # 认证相关API
│   └── user.js           # 用户信息API
├── assets/
│   ├── images/           # 图片资源
│   └── styles/           # 样式文件
│       ├── variables.css # CSS变量
│       └── main.css      # 全局样式
├── components/
│   ├── common/           # 通用组件
│   │   ├── Captcha.vue   # 验证码组件
│   │   ├── SecureInput.vue # 安全输入框
│   │   └── PasswordStrength.vue # 密码强度指示器
│   ├── layout/           # 布局组件
│   │   ├── Header.vue    # 顶部导航
│   │   └── AuthLayout.vue # 认证页面布局
│   └── ui/              # UI组件
│       └── Loader.vue    # 加载组件
├── composables/          # 组合式函数
│   ├── useAuth.js        # 认证逻辑
│   ├── useFormValidation.js # 表单验证
│   └── useEncryption.js  # 加密相关
├── directives/           # 自定义指令
│   └── auth.js          # 权限指令
├── router/              # 路由
│   └── index.js         # 路由配置
├── stores/              # Pinia状态管理
│   ├── auth.js          # 认证store
│   └── config.js        # 配置store
├── utils/               # 工具函数
│   ├── crypto.js        # 加密工具
│   ├── validator.js     # 验证工具
│   ├── storage.js       # 存储封装
│   └── request.js       # 请求工具
├── views/               # 页面组件
│   ├── auth/            # 认证相关页面
│   │   ├── Login.vue    # 登录页
│   │   └── Register.vue # 注册页
│   ├── user/            # 用户相关页面
│   │   ├── Profile.vue  # 个人信息页
│   │   └── Settings.vue # 设置页
│   └── Home.vue         # 首页
├── plugins/             # Vue插件
│   └── element-plus.js  # Element Plus配置
├── App.vue              # 根组件
└── main.js              # 入口文件
</span>
