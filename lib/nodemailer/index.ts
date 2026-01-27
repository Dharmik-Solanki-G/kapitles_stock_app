import nodemailer from 'nodemailer';
import {WELCOME_EMAIL_TEMPLATE} from "@/lib/nodemailer/templates";

export const transports = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.NODEMAILER_EMAIL!,
        pass: process.env.NODEMAILER_PASSWORD!,
    }
})

export const sendWelcomeEmail = async ({email, name, intro}: WelcomeEmailData) => {
    const htmlTemplate = WELCOME_EMAIL_TEMPLATE
        .replace('{{name}}', name)
        .replace('{{intro}}', intro);

    const mailOptions = {
        from: `"Kapitales" <dharmiksg7@gmail.com>`,
        to: email,
        subject: `welcome to kapitales - your stock market toolkit is ready!`,
        text: 'thanks for joining Kapitales.',
        html: htmlTemplate,
    }

    await transports.sendMail(mailOptions);
}