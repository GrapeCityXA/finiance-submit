<template>
    <el-aside>
        <el-menu
            active-text-color="#ffcf3f"
            background-color="transparent"
            class="el-menu-vertical-demo"
            :collapse='!isCollapse'
            :collapse-transition="false"
            text-color="rgba(255, 255, 255, 0.82)"
            :default-active="$route.query.template ? $route.query.template : initialChoose"
            @select="handleChangeType"
        >
            <div class="aside-head" :class="{ 'is-collapsed': !isCollapse }">
                <span v-show="isCollapse" class="aside-title">业务模板</span>
                <ArrowLeftBold color="white" class="switch-icon" v-if="isCollapse" @click="isCollapse = false"></ArrowLeftBold>
                <ArrowRightBold color="white" class="switch-icon" v-else @click="isCollapse = true"></ArrowRightBold>
            </div>

            <el-menu-item v-for="item in businessType" :key=item.value :index="item.value"
                :disabled="$route.path !=='/preview'"
            >
                <el-icon>
                    <component :is="item.icon"></component>
                </el-icon>
                <template #title>{{ item.label }}</template>
            </el-menu-item>

            <div class="github-box">
                <a href="https://github.com/GrapeCityXA/finiance-submit" target="_blank">
                    <img width="36" src="../assets/github.png" />
                </a>
            </div>
        </el-menu>
    </el-aside>
</template>

<script>
import { defineComponent, reactive, toRefs } from "vue"
import baseSetting from "../config/baseSetting"
import {useRouter} from "vue-router"
import {
    Money,UserFilled, Odometer, Files, DataBoard, ArrowRightBold, ArrowLeftBold
} from "@element-plus/icons-vue"
export default defineComponent({
    components: {
        Money,UserFilled,Odometer,Files, DataBoard, ArrowRightBold, ArrowLeftBold
    },

    setup() {
        const router = useRouter()
        const businessType = baseSetting.businessType
        const pageData = reactive({
            initialChoose: businessType[0].value,
            isCollapse: true,
            businessType,
        })
        const handleChangeType = (event) => {
            // 切换右侧菜单触发
            router.push({
                query:{
                    template: event
                }
            })
        }

        return ({
            ...toRefs(pageData),
            handleChangeType
        })
    }
})
</script>

<style>
.el-aside {
    background: linear-gradient(180deg, #9c1f6e 0%, #6f0f4d 100%);
}

.el-menu-vertical-demo {
    height: 100%;
    display: flex;
    flex-direction: column;
    border-right: none;
    background-color: transparent !important;
}

.aside-head {
    flex-shrink: 0;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 16px;
    box-shadow: inset 0 -1px 0 rgba(255, 255, 255, 0.12);
}

.aside-head.is-collapsed {
    justify-content: center;
    padding: 0;
}

.aside-title {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 2px;
    color: rgba(255, 255, 255, 0.62);
}

.switch-icon {
    width: 18px;
    height: 18px;
    cursor: pointer;
    opacity: 0.7;
    transition: opacity 0.2s ease;
}

.switch-icon:hover {
    opacity: 1;
}

.el-menu-vertical-demo .el-menu-item {
    height: 46px;
    line-height: 46px;
    margin: 3px 10px;
    border-radius: 8px;
    transition: background-color 0.2s ease, color 0.2s ease;
}

.el-menu-vertical-demo .el-menu-item .el-icon {
    font-size: 18px;
}

.el-menu-vertical-demo .el-menu-item:hover {
    background-color: rgba(255, 255, 255, 0.1);
    color: #fff;
}

.el-menu-vertical-demo .el-menu-item.is-active {
    background-color: rgba(255, 255, 255, 0.16);
    color: var(--accent) !important;
    font-weight: 600;
    opacity: 1;
    box-shadow: inset 3px 0 0 var(--accent);
}

.el-menu-vertical-demo .el-menu-item.is-disabled {
    background-color: transparent;
    opacity: 0.55;
    cursor: not-allowed;
}

.github-box {
    margin-top: auto;
    padding: 14px 0 18px;
    text-align: center;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.github-box img {
    opacity: 0.85;
    transition: opacity 0.2s ease;
}

.github-box img:hover {
    opacity: 1;
}
</style>
