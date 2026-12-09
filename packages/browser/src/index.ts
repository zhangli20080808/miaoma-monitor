/*
 *   Copyright (c) 2024 妙码学院 @Heyi
 *   All rights reserved.
 *   妙码学院官方出品，作者 @Heyi，供学员学习使用，可用作练习，可用作美化简历，不可开源。
 */
export { browserTracingIntegration } from './tracing/browserTracingIntegration'

import { Integration, Monitoring } from '@miaoma/monitor-sdk-core'

import { BrowserTransport } from './transport'
export { Metrics } from '@miaoma/monitor-sdk-browser-utils'
export { Errors } from './tracing/errorsIntegration'

export function init(options: { dsn: string; integrations: Integration[] }) {
    const monitoring = new Monitoring({
        dsn: options.dsn,
        integrations: options.integrations,
    })

    const transport = new BrowserTransport(options.dsn)
    monitoring.init(transport)

    return monitoring
}

/**
 * 使用示例：
 *
 * import { init, Errors, Metrics } from '@miaoma/monitor-sdk-browser'
 *
 * const monitoring = init({
 *    dsn: 'http://localhost:8080/api/v1/monitoring/reactRqL9vG',
 *   integrations: [new Errors(), new Metrics()],
 * })
 */
