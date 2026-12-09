<template>
  <header class="site-header">
    <a class="site-logo" href="https://www.grapecity.com.cn/developer/spreadjs" target="_blank"
      rel="noopener noreferrer" aria-label="SpreadJS 产品首页">
      <img :src="logoSrc" alt="SpreadJS">
    </a>
    <nav class="site-nav" aria-label="SpreadJS 相关站点">
      <a href="https://www.grapecity.com.cn/developer/spreadjs" target="_blank" rel="noopener noreferrer">产品首页</a>
      <a class="is-active" href="https://www.grapecity.com.cn/developer/spreadjs/demo" target="_blank"
        rel="noopener noreferrer" aria-current="page">在线 Demo</a>
      <a href="https://demo.grapecity.com.cn/spreadjs/help/docs/" target="_blank" rel="noopener noreferrer">产品文档</a>
      <a href="https://demo.grapecity.com.cn/spreadjs/help/api/" target="_blank" rel="noopener noreferrer">API 参考</a>
      <a href="https://gcdn.grapecity.com.cn/showforum-230-1.html" target="_blank" rel="noopener noreferrer">技术社区</a>
    </nav>
    <div class="site-actions">
      <a class="site-cta is-primary" href="https://www.grapecity.com.cn/applyonline" target="_blank"
        rel="noopener noreferrer">预约技术顾问</a>
      <a class="site-cta" href="https://www.grapecity.com.cn/developer/spreadjs/download" target="_blank"
        rel="noopener noreferrer">立即试用</a>
    </div>
  </header>
</template>

<script>
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'CommonHeader',
  data() {
    return {
      // 相对路径，跟随 Demo 的部署子路径；文件位于 public/spjs_logo.png
      logoSrc: './spjs_logo.png'
    }
  }
})
</script>

<style src="../assets/site-header.css"></style>
