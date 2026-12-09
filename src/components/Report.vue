<template>
  <div id="designer-container"></div>
</template>
 
<script>
import { defineComponent } from 'vue'
import { useRouter } from 'vue-router'
import { getSummaryData, getReportConfig, loadReport } from "../utils/common"
import { applySpreadFont, refreshOnFontsReady } from "../utils/font"

export default defineComponent({
  setup() {
    let router = useRouter()
    let spread = null
    let designer

    const host = ref(null)
    return {
      host,
      router,
      spread,
      designer
    }
  },
  mounted() {
    this.initWorkbook()
  },
  methods: {
    async initWorkbook() {
      let config = getReportConfig(this.designer, this.router)
      this.designer = new GC.Spread.Sheets.Designer.Designer("designer-container", config)
      this.$nextTick(()=>{
        this.designer.refresh()
      })
      await loadReport(this.designer, this.router.currentRoute.value.query.template);

      this.spread = this.designer.getWorkbook();
      applySpreadFont(this.spread)
      refreshOnFontsReady(this.spread)
      let data = await getSummaryData(this.router.currentRoute.value.query.template)

      if(data && data.length){
        let dataManager = this.spread.dataManager();
        var myTable = dataManager.addTable("汇总数据", {
          data: data
        })
      }

    const reportSheet = this.spread.addSheetTab(0, 'Report1', GC.Spread.Sheets.SheetType.reportSheet);
    reportSheet.renderMode('Design');
    this.spread.setActiveSheetTab('Report1')
    this.designer.refresh();
    }
  }
})
</script>
 
<style>
/* 报表页复用全局 #designer-container 高度 */
</style>