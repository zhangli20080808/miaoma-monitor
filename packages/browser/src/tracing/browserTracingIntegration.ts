/*
 *   Copyright (c) 2024 妙码学院 @Heyi
 *   All rights reserved.
 *   妙码学院官方出品，作者 @Heyi，供学员学习使用，可用作练习，可用作美化简历，不可开源。
 */
import { captureConsoleIntegration, captureMessage } from '@miaoma/monitor-sdk-core'

export const browserTracingIntegration = () => {
    /**
     * 示例
     */
    captureMessage('browserTracingIntegration')
    return {
        name: 'browserTracingIntegration',
        setupOnce() {
            captureConsoleIntegration()
        },
    }
}
