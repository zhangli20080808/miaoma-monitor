/*
 *   Copyright (c) 2024 妙码学院 @Heyi
 *   All rights reserved.
 *   妙码学院官方出品，作者 @Heyi，供学员学习使用，可用作练习，可用作美化简历，不可开源。
 */
import { join } from 'node:path'

export default () => {
    const isProd = process.env.NODE_ENV === 'production'
    return {
        database: {
            type: 'postgres',
            // host: 'localhost',
            // host: '192.168.31.94',
            // host: '47.98.248.76',
            // host: isProd ? '172.28.49.109' : 'localhost',
            host: process.env.DB_HOST ?? 'localhost', // 本地使用 monitor-postgresql-demo 容器，映射在 5434 端口，免密
            port: Number(process.env.DB_PORT ?? 5432),
            username: 'postgres',
            // database: 'miaoma-monitor-dsn',
            database: 'miaoma_monitor',
            password: isProd ? 'zl' : 'zl',
            entities: [join(__dirname, '../', '**/**.entity{.ts,.js}')],
            synchronize: true,
        },
    }
}
