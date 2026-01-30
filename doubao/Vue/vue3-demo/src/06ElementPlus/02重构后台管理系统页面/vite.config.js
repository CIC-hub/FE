// vite.config.js
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
// 导入按需引入插件
import AutoImport from 'unplugin-auto-import/vite';
import Components from 'unplugin-vue-components/vite';
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers';

export default defineConfig({
  plugins: [
    vue(),
    // 自动导入Element Plus API
    AutoImport({
      resolvers: [ElementPlusResolver()]
    }),
    // 自动注册Element Plus组件
    Components({
      resolvers: [ElementPlusResolver()]
    })
  ]
});