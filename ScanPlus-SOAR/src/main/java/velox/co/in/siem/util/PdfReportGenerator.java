package velox.co.in.siem.util;

import java.io.ByteArrayOutputStream;
import java.util.Base64;
import java.util.List;
import java.util.Map;

import com.lowagie.text.Document;
import com.lowagie.text.Element;
import com.lowagie.text.Image;
import com.lowagie.text.Paragraph;
import com.lowagie.text.Phrase;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import java.awt.Color;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import com.lowagie.text.Font;
import com.lowagie.text.FontFactory;

import org.springframework.stereotype.Component;

@Component
public class PdfReportGenerator {

    public byte[] generateDynamicPdf(String[] columns,
                                     List<Map<String, Object>> data,
                                     String logoBase64,
                                     String reportName) throws Exception {

        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        Document document = new Document();
        PdfWriter.getInstance(document, baos);
        document.open();

        // -----------------------------
        // 1️⃣ HEADER TABLE
        // -----------------------------
        PdfPTable headerTable = new PdfPTable(2);
        headerTable.setWidthPercentage(100);
        headerTable.setWidths(new int[] { 1, 1 });

        PdfPCell logoCell = new PdfPCell();
        logoCell.setBorder(PdfPCell.NO_BORDER);
        logoCell.setHorizontalAlignment(Element.ALIGN_LEFT);

        if (logoBase64 != null && !logoBase64.trim().isEmpty()) {
            try {
                byte[] imgBytes = Base64.getDecoder().decode(logoBase64);
                Image img = Image.getInstance(imgBytes);
                img.scaleToFit(70, 70);
                logoCell.addElement(img);
            } catch (Exception e) {
                System.out.println("⚠ Invalid logo");
            }
        }

        String timestamp = LocalDateTime.now()
                .format(DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss"));

        PdfPCell timeCell = new PdfPCell(new Phrase("Generated On: " + timestamp));
        timeCell.setBorder(PdfPCell.NO_BORDER);
        timeCell.setHorizontalAlignment(Element.ALIGN_RIGHT);

        headerTable.addCell(logoCell);
        headerTable.addCell(timeCell);
        document.add(headerTable);

        document.add(new Paragraph(" ")); // spacer
        
     // Add Title
        Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 12);
        Paragraph title = new Paragraph(reportName, titleFont);
        title.setAlignment(Element.ALIGN_CENTER);
        document.add(title);

        document.add(new Paragraph(" ")); // spacing


        // -----------------------------
        // 2️⃣ TABLE
        // -----------------------------
        PdfPTable table = new PdfPTable(columns.length);
        table.setWidthPercentage(100);

        // Smaller header font size
        Font headerFont = FontFactory.getFont(FontFactory.HELVETICA, 7, Font.BOLD);

        // Smaller row font size
        Font rowFont = FontFactory.getFont(FontFactory.HELVETICA, 8);

        // ----- Header -----
        for (String col : columns) {
            PdfPCell header = new PdfPCell(new Phrase(col.toUpperCase(), headerFont));
            header.setBackgroundColor(new Color(230, 230, 230));
            header.setHorizontalAlignment(Element.ALIGN_CENTER);
            header.setPadding(3);
            table.addCell(header);
        }

        // ----- Data -----
        for (Map<String, Object> row : data) {
            for (String col : columns) {

                Object value = row.get(col);
                String text = value == null ? "" : value.toString();

                PdfPCell cell = new PdfPCell(new Phrase(text, rowFont));
                cell.setPadding(3);
                table.addCell(cell);
            }
        }

        document.add(table);
        document.close();

        return baos.toByteArray();
    }
}
