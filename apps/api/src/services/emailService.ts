import nodemailer from 'nodemailer';
import { firebaseAdmin } from '../lib/firebaseAdmin';

const transporter = nodemailer.createTransport({
    service: process.env.EMAIL_PROVIDER || 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_APP_PASSWORD,
    },
});

export const sendReportEmail = async (userId: string, reportTitle: string, reportPath: string) => {
    try {
        const user = await firebaseAdmin.auth().getUser(userId);
        const email = user.email;

        if (!email) {
            console.log(`No email found for user ${userId}, skipping email.`);
            return;
        }

        const mailOptions = {
            from: `"AI Research Agent" <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`,
            to: email,
            subject: `Your Research Report: ${reportTitle}`,
            text: `Your autonomous research on "${reportTitle}" is complete. Please find the report attached.`,
            attachments: [
                {
                    filename: 'Research_Report.pdf',
                    path: reportPath
                }
            ]
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent: %s', info.messageId);
    } catch (error) {
        console.error('Error sending email:', error);
    }
};
