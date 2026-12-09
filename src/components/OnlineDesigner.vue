<template>
  <div id="designer-container"></div>
  <el-dialog v-model="distributeVisible" width="560px" class="distribute-dialog" @opened="initUser()">
    <template #header>
      <div class="dialog-heading">
        <h4>选择下发人员</h4>
        <p>选择需要填报本模板的人员，并查看其填报状态</p>
      </div>
    </template>
    <el-table :data="users" class="user-table">
      <el-table-column prop="userName" label="姓名" width="150" />
      <el-table-column label="状态" width="140">
        <template #default="scope">
          <el-tag :type="scope.row.status ? 'success' : 'info'" effect="light" round size="small">
            {{ scope.row.status ? "已填报" : "未填报" }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作">
        <template #default="scope">
          <el-button v-if="scope.row.status" plain size="small" @click="openFillPage(scope.row)">查看</el-button>
          <el-button v-else type="primary" size="small" @click="openFillPage(scope.row)">下发</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-dialog>
</template>
<script>
import { defineComponent, ref, watch } from 'vue'
import { getPreivewConfig, loadTemplate, setVersion } from "../utils/common"
import baseSetting from "../config/baseSetting"
import { useRouter } from "vue-router"
import localforage from "localforage";

import Intro from "../utils/intro"

export default defineComponent({
  setup() {
    let designer, spread
    let distributeVisible = ref(false)
    let router = useRouter()

    let config = getPreivewConfig(distributeVisible, router)

    function openFillPage(user) {
      let url = `http://${window.location.host}${window.location.pathname}#/fill?template=${router.currentRoute.value.query.template}&user=${user.userName}`
      window.open(url, "_blank")
    }

    return {
      designer,
      spread,
      config,
      router,
      distributeVisible,
      openFillPage,
    }
  },
  data() {
    return {
      users: []
    }
  },
  mounted() {
    console.log(this.users)
    setVersion()
    this.initDesigner()
    this.initUser()
  },
  methods: {
    initDesigner() {
      this.designer = new GC.Spread.Sheets.Designer.Designer("designer-container")
      this.designer.setConfig(this.config)
      this.spread = this.designer.getWorkbook();
      loadTemplate(this.spread, this.router.currentRoute.value.query.template, this.designer)
      this.router.currentRoute.value.query.template === "customDesigner" ? Intro.customDesignIntro(this.designer) : Intro.designerIntro(this.designer);

      this.designer.activeRibbonTab('fill-custom');
      // 路由监听，切换文件
      watch(
        () => this.router.currentRoute.value.query.template, async (newValue) => {
          await loadTemplate(this.spread, newValue, this.designer);
          if (newValue == 'customDesigner') {
            Intro.customDesignIntro(this.designer)
          }
          this.designer.activeRibbonTab('fill-custom');
        }
      )
    },
    async initUser() {
      console.log("initUser")
      let fillInfo = {}
      // let router = useRouter()
      this.users = baseSetting.users.filter(v => {
        return !v.isAdmin
      })
      for (let i = 0; i < this.users.length; i++) {
        let u = this.users[i]
        let res = await localforage.getItem(this.router.currentRoute.value.query.template + "-" + u.userName)
        fillInfo[u.userName] = !!res
      }
      console.log(fillInfo)
      this.users = this.users.map(v => {
        return {
          ...v,
          status: !!fillInfo[v.userName]
        }
      })
    }
  }
}) 
</script>
<style>
.dialog-heading h4 {
  font-size: 16px;
  font-weight: 600;
  color: var(--ink);
}

.dialog-heading p {
  margin-top: 4px;
  font-size: 12px;
  color: var(--muted);
}

.distribute-dialog .el-dialog__body {
  padding-top: 6px;
}

.user-table {
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.distribute-icon {
  background-image: url("../assets/distribute.png");
}

.checksummary-icon {
  background-image: url("../assets/summary.png");
}

.save-template-icon {
  background-image: url("../assets/save.png");
}

.clear-local-icon {
  background-image: url("../assets/clear.png");
}

.datarepory-icon {
  background-image: url("../assets/summary.png");
}


/* dirver.js
div#driver-page-overlay{
  transition: all 0.2;
}
div#driver-highlighted-element-stage {
  transition: all 0.2;
} */
</style>