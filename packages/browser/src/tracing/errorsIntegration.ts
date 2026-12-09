/*
 *   Copyright (c) 2024 妙码学院 @Heyi
 *   All rights reserved.
 *   妙码学院官方出品，作者 @Heyi，供学员学习使用，可用作练习，可用作美化简历，不可开源。
 */
import { Transport } from '@miaoma/monitor-sdk-core'

/**
 * 错误处理
 */
export class Errors {
    constructor(private transport: Transport) {}

    init() {
        window.onerror = (message, source /* , lineno, colno, error */) => {
            this.transport.send({
                type: message,
                message: source,
                path: window.location.pathname,
            })
        }

        window.onunhandledrejection = event => {
            this.transport.send({
                type: 'unhandledrejection',
                message: event.reason,
                path: window.location.pathname,
            })
        }
    }
}
