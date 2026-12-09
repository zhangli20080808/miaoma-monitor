/*
 *   Copyright (c) 2024 妙码学院 @Heyi
 *   All rights reserved.
 *   妙码学院官方出品，作者 @Heyi，供学员学习使用，可用作练习，可用作美化简历，不可开源。
 */
import { Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'

@Injectable()
export class AuthService {
    constructor(private readonly jwtService: JwtService) {}

    async validateUser(/* username: string, pass: string */): Promise<any> {
        // const user = await this.salesmanService.findAuth(username)
        // if (user && user.password === pass) {
        //     const { password, ...result } = user
        //     return result
        // }
        return null
    }

    async login(user: any): Promise<any> {
        const payload = { username: user.username, sub: user.userId }
        return {
            access_token: this.jwtService.sign(payload),
        }
    }

    async logout(/* user: any */): Promise<any> {
        // 将 jwt 置为失效

        return true
    }
}
