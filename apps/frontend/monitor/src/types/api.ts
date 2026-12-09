/*
 *   Copyright (c) 2024 妙码学院 @Heyi
 *   All rights reserved.
 *   妙码学院官方出品，作者 @Heyi，供学员学习使用，可用作练习，可用作美化简历，不可开源。
 */
/*
.##.....##..######..########.########.
.##.....##.##....##.##.......##.....##
.##.....##.##.......##.......##.....##
.##.....##..######..######...########.
.##.....##.......##.##.......##...##..
.##.....##.##....##.##.......##....##.
..#######...######..########.##.....##
*/
/**
 * 用户相关
 */
export interface CreateUserPayload {
    username: string
    password: string
}

export interface LoginPayload {
    username: string
    password: string
}

export interface LoginRes {
    data: {
        access_token: string
    }
}

export interface CurrentUserRes {
    data: {
        username: string
        email: string
    }
}

/**
 * 应用相关
 */
export type ApplicationType = 'vanilla' | 'react' | 'vue'

export interface ApplicationData {
    type: ApplicationType
    appId: string
    name: string
    bugs: number
    transactions: number
    data: {
        date: string
        resting: number
    }[]
    createdAt: Date
}

/*
....###....########..########..##.......####..######.....###....########.####..#######..##....##
...##.##...##.....##.##.....##.##........##..##....##...##.##......##.....##..##.....##.###...##
..##...##..##.....##.##.....##.##........##..##........##...##.....##.....##..##.....##.####..##
.##.....##.########..########..##........##..##.......##.....##....##.....##..##.....##.##.##.##
.#########.##........##........##........##..##.......#########....##.....##..##.....##.##..####
.##.....##.##........##........##........##..##....##.##.....##....##.....##..##.....##.##...###
.##.....##.##........##........########.####..######..##.....##....##....####..#######..##....##
*/
/**
 * 应用列表
 */
export interface ApplicationListRes {
    data: { applications: ApplicationData[] }
}

/**
 * 创建应用
 */
export interface CreateApplicationPayload {
    name: string
    type: ApplicationType
}
