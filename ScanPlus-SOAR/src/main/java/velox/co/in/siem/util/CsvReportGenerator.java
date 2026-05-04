package velox.co.in.siem.util;

import java.util.List;
import java.util.Map;

public class CsvReportGenerator {

    public static String generateCsv(List<String> columns,
                                     List<Map<String, Object>> data,
                                     String reportName) {

        StringBuilder sb = new StringBuilder();
        
        sb.append("Report Name: ").append(reportName).append("\n\n");

        // HEADER
        for (int i = 0; i < columns.size(); i++) {
            sb.append(columns.get(i));
            if (i < columns.size() - 1) sb.append(",");
        }
        sb.append("\n");

        // ROWS
        for (Map<String, Object> row : data) {
            for (int i = 0; i < columns.size(); i++) {
                Object value = row.get(columns.get(i));
                sb.append(value != null ? value.toString().replace(",", " ") : "");
                if (i < columns.size() - 1) sb.append(",");
            }
            sb.append("\n");
        }

        return sb.toString();
    }
}







