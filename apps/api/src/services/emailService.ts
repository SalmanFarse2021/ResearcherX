import nodemailer from 'nodemailer';
import { User } from '../models/User';

const transporter = nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

export const sendReportEmail = async (userId: string, reportTitle: string, reportPath: string) => {
    try {
        const user = await User.findOne({ firebaseUid: userId });

        if (!user || !user.email) {
            console.log(`No email found for user ${userId}, skipping email.`);
            return;
        }

        const mailOptions = {
            from: `"AI Research Agent" <${process.env.EMAIL_USER}>`,
            to: user.email,
            subject: `Your Research Report: ${reportTitle}`,
            text: `Review your attached research report for "${reportTitle}".`,
            attachments: [
                {
                    filename: 'Research_Report.pdf',
                    path: reportPath
                }
            ]
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Message sent: %s', info.messageId);
    } catch (error) {
        console.error('Error sending email:', error);
        // Don't throw, just log. Email failure shouldn't fail the task hard.
    }
};
