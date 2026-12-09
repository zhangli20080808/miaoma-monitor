/*
 *   Copyright (c) 2024 妙码学院 @Heyi
 *   All rights reserved.
 *   妙码学院官方出品，作者 @Heyi，供学员学习使用，可用作练习，可用作美化简历，不可开源。
 */
import { Transport } from '@miaoma/monitor-sdk-core'

import { onCLS, onFCP, onLCP, onTTFB } from '../metrics'

export class Metrics {
    constructor(private transport: Transport) {}

    init() {
        ;[onCLS, onLCP, onFCP, onTTFB].forEach(metricFn => {
            metricFn(metric => {
                this.transport.send({
                    type: 'webVital',
                    name: metric.name,
                    value: metric.value,
                    path: window.location.pathname,
                })
            })
        })
    }
}
