/*
 *   Copyright (c) 2024 妙码学院 @Heyi
 *   All rights reserved.
 *   妙码学院官方出品，作者 @Heyi，供学员学习使用，可用作练习，可用作美化简历，不可开源。
 */
import { MailerService } from '@nest-modules/mailer'
import { Injectable } from '@nestjs/common'

@Injectable()
export class EmailService {
    constructor(private readonly mailerService: MailerService) {}

    sendEmail() {
        this.mailerService.sendMail({
            to: 'xxx@163.com',
            from: 'ccc@qq.com',
            // subject: 'Testing Nest MailerModule ✔',
            subject: 'very nice ✔',
            // html: '<b>Welcome Frost!</b>',
            template: 'welcome',
        })
    }
}
