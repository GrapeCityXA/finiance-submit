<template>
   <el-menu
        :default-active="$route.path"
        class="el-menu-demo"
        mode="horizontal"
        background-color="transparent"
        text-color="rgba(255, 255, 255, 0.8)"
        active-text-color="#ffcf3f"
        :ellipsis="false"
        @select="handleStepSelect"
    >
        <el-menu-item v-for="(item, index) in operateSteps" :key="item.router" :index="item.router" disabled>
            <span class="step-no">{{ index + 1 }}</span>{{ item.label }}
        </el-menu-item>
        <el-menu-item v-if="$route.path=='/fill'" disabled class="step-tip">
            <div class="step-desc">
                当前为普通用户看到的页面，仅可以做填报操作，无其他权限，<router-link class="step-link" target="_blank" to="/video">操作视频</router-link>
            </div>
        </el-menu-item>
        <el-menu-item disabled v-else class="step-tip">
            <div class="step-desc">
                当前为管理员看到的页面，可以保存模板、下发任务和查看汇总，<router-link class="step-link" target="_blank" to="/video">操作视频</router-link>
            </div>
        </el-menu-item>
    </el-menu>
</template>
<script>
import { defineComponent,reactive,toRefs} from 'vue'
import { useRouter } from "vue-router"
import baseSetting from '../config/baseSetting'

export default defineComponent({
    setup() {
        const router = useRouter()
        const {operateSteps} = baseSetting
        const pageDate = reactive({
            operateSteps,
        })
        const handleStepSelect = (event) => {
            router.push({
                path:event,
                query: {
                    template: router.currentRoute.value.query.template,
                    user: router.currentRoute.value.query.user
                }
            })
        }

        return {
            ...toRefs(pageDate),
            handleStepSelect
        }
    },
})

</script>

<style>
.el-menu-demo {
    height: 40px;
    padding-left: 8px;
    border-bottom: none;
    background-color: transparent !important;
}

.el-menu-demo .el-menu-item {
    height: 40px;
    line-height: 40px;
    padding: 0 16px;
    border-bottom: none !important;
    transition: color 0.2s ease;
}

.el-menu-demo .el-menu-item:not(.step-tip):hover {
    background-color: rgba(255, 255, 255, 0.08);
}

.el-menu-demo .el-menu-item.is-active {
    color: var(--accent) !important;
    font-weight: 600;
}

.step-no {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    margin-right: 6px;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.2);
    font-size: 11px;
    font-weight: 600;
    line-height: 1;
    vertical-align: middle;
    transition: background-color 0.2s ease, color 0.2s ease;
}

.el-menu-demo .el-menu-item.is-active .step-no {
    background-color: var(--accent);
    color: #5a0b3f;
}

.el-menu-demo .el-menu-item.is-disabled {
    opacity: 1;
    cursor: default;
    background-color: transparent;
}

.step-tip {
    flex: 1;
    min-width: 0;
    cursor: default;
}

.step-desc {
    display: flex;
    align-items: center;
    max-width: 100%;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    font-size: 13px;
    color: rgba(255, 255, 255, 0.72);
}

.step-link {
    margin-left: 4px;
    color: var(--accent) !important;
    text-decoration: none;
    border-bottom: 1px solid transparent;
    transition: border-color 0.2s ease;
}

.step-link:hover {
    border-bottom-color: var(--accent);
}
</style>
