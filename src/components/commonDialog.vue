<template>
    <el-dialog v-model='hasShow' :title="title" width="340px" align-center class="common-dialog">
        <div class="common-dialog__body">{{ detail }}</div>
        <template #footer>
            <span class="dialog-footer">
                <el-button v-if="showCancel" @click="cancelEvent">取消</el-button>
                <el-button type="primary" @click="confirmEvent">
                    确认
                </el-button>
            </span>
        </template>
    </el-dialog>
</template>

<script>
import { defineComponent, reactive, toRefs } from 'vue'

export default defineComponent({
    props:{
        title: String,
        detail: String,
        hasShow: Boolean,
        showCancel: true,
        confirmEvent:{
            type: Function
        },
        cancelEvent:{
            type:Function
        }

    },
    setup(props) {
        
        const {title,detail,hasShow,confirmEvent,cancelEvent} = toRefs(props)
        return {
           title,detail,hasShow,confirmEvent,cancelEvent
        }
    }
})
</script>

<style>
.common-dialog__body {
    padding: 4px 0 8px;
    text-align: center;
    font-size: 14px;
    line-height: 1.7;
    color: var(--text-color);
}

.common-dialog .el-dialog__footer {
    text-align: center;
}
</style>