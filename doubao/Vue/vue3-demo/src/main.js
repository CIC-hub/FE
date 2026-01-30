import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

// 01核心语法

// import App01基础使用示例 from './01核心语法/App01基础使用示例.vue'
// createApp(App01基础使用示例).mount('#app')

// import App02必做练习Vue3实现商品列表展示 from './01核心语法/App02必做练习Vue3实现商品列表展示.vue'
// createApp(App02必做练习Vue3实现商品列表展示).mount('#app')

// import App03vbind绑定 from './01核心语法/App03vbind绑定.vue'
// createApp(App03vbind绑定).mount('#app')

// 02组合式API、事件处理、表单绑定
// import App01 from './02组合式API、事件处理、表单绑定/App01setup语法糖.vue'
// createApp(App01).mount('#app')

// import App02 from './02组合式API、事件处理、表单绑定/App02computed.vue'
// createApp(App02).mount('#app')

// import App04 from './02组合式API、事件处理、表单绑定/App04待办清单.vue'
// createApp(App04).mount('#app')

// import App01 from './03组件基础、生命周期/01父组件.vue'
// createApp(App01).mount('#app')

// import App02 from './03组件基础、生命周期/02单向数据流Parent.vue'
// createApp(App02).mount('#app')

// import App03 from './03组件基础、生命周期/03常用钩子.vue'
// createApp(App03).mount('#app')

// import App04 from './03组件基础、生命周期/04拆分TodoList.vue'
// createApp(App04).mount('#app')

// src/main.js
// import { createApp } from 'vue';

// import App01 from './04VueRouter4/01入门/app.vue';
// import router from './04VueRouter4/01入门/router.js'; // 导入路由
// createApp(App01)
//     .use(router)
//     .mount('#app');

// import App01 from './04VueRouter4/02商品页切换/01.vue';
// import router from './04VueRouter4//02商品页切换/router.js'; 
// const app = createApp(App01);
// app.use(router); // 挂载路由
// app.mount('#app');

// import App01 from './05pinia状态管理、axios封装/01pinia/app.vue';
// import {createPinia} from 'pinia';
// createApp(App01)
//     .use(createPinia())
//     .mount('#app');

// import App02 from './05pinia状态管理、axios封装/02jsonserver模拟数据/app.vue';
// createApp(App02)
//     .mount('#app');

// import App03 from './05pinia状态管理、axios封装/03pinia结合axios/app.vue';
// import {createPinia} from 'pinia';
// createApp(App03)
//     .use(createPinia())
//     .mount('#app');

// import App01 from './06ElementPlus/01组件使用/app.vue'

// import ElementPlus from 'element-plus';
// import 'element-plus/dist/index.css';
// // 3. 导入中文语言包（可选，默认英文）
// import zhCn from 'element-plus/es/locale/lang/zh-cn';

// const app = createApp(App01);
// // 4. 挂载Element Plus（配置中文）
// app.use(ElementPlus, {
//   locale: zhCn
// });
// app.mount('#app');

import App01 from './06ElementPlus/02重构后台管理系统页面/app.vue'
import { createPinia } from 'pinia';

import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
// 3. 导入中文语言包（可选，默认英文）
import zhCn from 'element-plus/es/locale/lang/zh-cn';

const app = createApp(App01);
app.use(createPinia());
// 4. 挂载Element Plus（配置中文）
app.use(ElementPlus, {
  locale: zhCn
});
app.mount('#app');

// import App02 from './06ElementPlus/02/app.vue'
// import router from './06ElementPlus/02/router/index' // 导入路由

// // 按需引入时，只需这两行，无需导入Element Plus和样式
// const app = createApp(App02)
// app.use(router) // 挂载路由

// app.mount('#app')