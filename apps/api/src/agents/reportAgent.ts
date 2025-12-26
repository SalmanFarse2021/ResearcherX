import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';

export const generatePDF = async (title: string, content: string, jobId: string) => {
    return new Promise<string>((resolve, reject) => {
        const doc = new PDFDocument();
        // Use storage folder instead of public
        const reportsDir = path.join(process.cwd(), 'storage/reports');

        if (!fs.existsSync(reportsDir)) {
            fs.mkdirSync(reportsDir, { recursive: true });
        }

        const fileName = `report-${jobId}.pdf`;
        const filePath = path.join(reportsDir, fileName);
        const writeStream = fs.createWriteStream(filePath);

        doc.pipe(writeStream);

        // Header and Title
        doc.fontSize(24).text(title, { align: 'center' });
        doc.moveDown(1.5);

        let report;
        try {
            report = typeof content === 'string' ? JSON.parse(content) : content;
        } catch (e) {
            // Fallback
            doc.fontSize(12).text(String(content));
            doc.end();
            return;
        }

        // Executive Summary
        if (report.executiveSummary) {
            doc.fontSize(16).fillColor('#2c3e50').text('Executive Summary');
            doc.moveDown(0.5);
            doc.fontSize(11).fillColor('black').text(report.executiveSummary, { align: 'justify' });
            doc.moveDown();
        }

        // Key Findings
        if (report.keyFindings?.length) {
            doc.fontSize(16).fillColor('#2c3e50').text('Key Findings');
            doc.moveDown(0.5);
            report.keyFindings.forEach((f: any) => {
                const citations = f.citations ? ` [${f.citations.join(', ')}]` : '';
                doc.fontSize(11).fillColor('black').text(`• ${f.point}${citations}`);
                doc.moveDown(0.3);
            });
            doc.moveDown();
        }

        // Analysis
        if (report.analysis) {
            doc.fontSize(16).fillColor('#2c3e50').text('Detailed Analysis');
            doc.moveDown(0.5);
            doc.fontSize(11).fillColor('black').text(report.analysis, { align: 'justify' });
            doc.moveDown();
        }

        // Conclusion
        if (report.conclusion) {
            doc.fontSize(16).fillColor('#2c3e50').text('Conclusion');
            doc.moveDown(0.5);
            doc.fontSize(11).fillColor('black').text(report.conclusion);
            doc.moveDown();
        }

        // References
        if (report.references?.length) {
            doc.addPage();
            doc.fontSize(16).fillColor('#2c3e50').text('References');
            doc.moveDown(0.5);
            report.references.forEach((ref: any) => {
                doc.fontSize(10).fillColor('blue')
                    .text(`[${ref.id}] ${ref.title}`, { link: ref.url, underline: true });
                doc.moveDown(0.2);
            });
        }

        doc.end();

        writeStream.on('finish', () => resolve(fileName));
        writeStream.on('error', reject);
    });
};
