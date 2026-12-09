<template>
  <div class="toolbar toolbar--end">
    <el-button plain @click="callPreview">返回模板预览</el-button>
  </div>
  <div id="sheet-container"></div>
</template>
 
<script>
import { defineComponent } from 'vue'
import { useRouter } from 'vue-router'
import { executeSummary } from "../utils/common"
import { applySpreadFont, refreshOnFontsReady } from "../utils/font"

export default defineComponent({
  setup() {
    let router = useRouter()
    let spread = null
    //  返回模板预览
    const callPreview = () => {
      router.push({
        path: "/preview",
        query: {
          template: router.currentRoute.value.query.template
        }
      })
    }
    const host = ref(null)
    return {
      host,
      router,
      spread,
      callPreview
    }
  },
  mounted() {
    this.initWorkbook()
  },
  methods: {
    initWorkbook() {
      this.spread = new GC.Spread.Sheets.Workbook("sheet-container")
      this.host = this.spread.getHost()
      this.host.style.height = "calc(100vh - var(--app-header-h) - var(--app-stepper-h) - var(--app-toolbar-h))"
      this.$nextTick(()=>{
        this.spread.refresh()
      })
      executeSummary(this.spread, this.router)
      applySpreadFont(this.spread)
      refreshOnFontsReady(this.spread)
      // 路由监听，切换文件
      watch(
        () => this.router.currentRoute.value.query.template, (newValue) => {
          if (newValue == 'customDesigner') {
            this.spread.clearSheets()
            this.spread.addSheet(0, new GC.Spread.Sheets.Worksheet("自定义设计"))
          } else {
            executeSummary(this.spread, this.router)
          }
        }
      )
    }
  }
})
</script>
 
<style>
/* 汇总页面样式由全局 .toolbar 统一提供 */
</style>