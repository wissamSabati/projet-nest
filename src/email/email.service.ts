import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';


@Injectable()
export class EmailService {
    private transporter: nodemailer.Transporter;
    constructor() {
        this.transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        auth: {
        user: 'horace.littel51@ethereal.email',
        pass: 'GVPyG7AJDvvDAN1prU'
        }
    });
    }
     async sendSignupEmail(email : string , token : string) {
        await this.transporter.sendMail({
        from: "blogWissam", 
        to: email,
        subject: 'Welcome to our blog',
        html: `<h1>welcome to our blog</h1>
        <p>Click the link below to verify your email:</p>
        <a href="http://localhost:3000/users/verify-email?token=${token}">Verify Email</a>`,
    });
    }
    

}

